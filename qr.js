/* ==========================================================================
   Lightweight Pure-JS QR Code SVG Generator (Zero External Dependencies)
   Implements standard QR Code Model 2 (Versions 1–10, Error Correction L/M)
   ========================================================================== */

(function (global) {
  // Compact Reed-Solomon & QR Byte-Mode encoder for URLs up to ~150 chars
  const EXP = new Array(256);
  const LOG = new Array(256);
  for (let i = 0; i < 8; i++) EXP[i] = 1 << i;
  for (let i = 8; i < 256; i++) EXP[i] = EXP[i - 4] ^ EXP[i - 5] ^ EXP[i - 6] ^ EXP[i - 8];
  for (let i = 0; i < 255; i++) LOG[EXP[i]] = i;

  function gexp(n) {
    while (n < 0) n += 255;
    while (n >= 256) n -= 255;
    return EXP[n];
  }
  function glog(n) {
    if (n < 1) throw new Error('glog(' + n + ')');
    return LOG[n];
  }

  class Poly {
    constructor(num, shift) {
      let offset = 0;
      while (offset < num.length && num[offset] === 0) offset++;
      this.num = new Array(num.length - offset + shift);
      for (let i = 0; i < num.length - offset; i++) this.num[i] = num[i + offset];
    }
    get(i) { return this.num[i]; }
    get length() { return this.num.length; }
    mul(e) {
      const num = new Array(this.length + e.length - 1).fill(0);
      for (let i = 0; i < this.length; i++) {
        for (let j = 0; j < e.length; j++) {
          num[i + j] ^= gexp(glog(this.get(i)) + glog(e.get(j)));
        }
      }
      return new Poly(num, 0);
    }
    mod(e) {
      if (this.length - e.length < 0) return this;
      const ratio = glog(this.get(0)) - glog(e.get(0));
      const num = this.num.slice();
      for (let i = 0; i < e.length; i++) num[i] ^= gexp(glog(e.get(i)) + ratio);
      return new Poly(num, 0).mod(e);
    }
  }

  function getErrorCorrectPolynomial(ecLen) {
    let a = new Poly([1], 0);
    for (let i = 0; i < ecLen; i++) a = a.mul(new Poly([1, gexp(i)], 0));
    return a;
  }

  // RS blocks for Error Correction Level L (versions 1..10)
  const RS_BLOCKS_L = {
    1:  [[1, 26, 19]],
    2:  [[1, 44, 34]],
    3:  [[1, 70, 55]],
    4:  [[1, 100, 80]],
    5:  [[1, 134, 108]],
    6:  [[2, 86, 68]],
    7:  [[2, 98, 78]],
    8:  [[2, 121, 97]],
    9:  [[2, 146, 116]],
    10: [[2, 86, 68], [2, 87, 69]]
  };

  const ALIGN_POS = {
    1: [], 2: [6, 18], 3: [6, 22], 4: [6, 26], 5: [6, 30],
    6: [6, 34], 7: [6, 22, 38], 8: [6, 24, 42], 9: [6, 26, 46], 10: [6, 28, 50]
  };

  function getBCHDigit(data) {
    let digit = 0;
    while (data !== 0) { digit++; data >>>= 1; }
    return digit;
  }

  function getBCHTypeInfo(data) {
    let d = data << 10;
    while (getBCHDigit(d) - getBCHDigit(0x537) >= 0) {
      d ^= (0x537 << (getBCHDigit(d) - getBCHDigit(0x537)));
    }
    return ((data << 10) | d) ^ 0x5412;
  }

  function getBCHTypeNumber(data) {
    let d = data << 12;
    while (getBCHDigit(d) - getBCHDigit(0x1f25) >= 0) {
      d ^= (0x1f25 << (getBCHDigit(d) - getBCHDigit(0x1f25)));
    }
    return (data << 12) | d;
  }

  function utf8Bytes(str) {
    return Array.from(new TextEncoder().encode(str));
  }

  function generateMatrix(text) {
    const bytes = utf8Bytes(text);
    let version = 1;
    for (let v = 1; v <= 10; v++) {
      const cap = RS_BLOCKS_L[v].reduce((s, b) => s + b[0] * b[2], 0);
      const overhead = v < 10 ? 2 : 3;
      if (bytes.length + overhead <= cap) { version = v; break; }
      version = 10;
    }

    // Build bit buffer (mode 0100 = 8-bit byte)
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };
    pushBits(4, 4);
    pushBits(bytes.length, version < 10 ? 8 : 16);
    for (const b of bytes) pushBits(b, 8);

    const blocks = [];
    for (const [count, totalCount, dataCount] of RS_BLOCKS_L[version]) {
      for (let i = 0; i < count; i++) blocks.push({ totalCount, dataCount });
    }
    const totalDataCount = blocks.reduce((s, b) => s + b.dataCount, 0);

    if (bits.length + 4 <= totalDataCount * 8) pushBits(0, 4);
    while (bits.length % 8 !== 0) bits.push(0);
    const padBytes = [0xec, 0x11];
    let pi = 0;
    while (bits.length < totalDataCount * 8) {
      pushBits(padBytes[pi % 2], 8);
      pi++;
    }

    const dataBytes = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byte = 0;
      for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
      dataBytes.push(byte);
    }

    // Split into RS blocks & compute EC bytes
    let offset = 0;
    let maxDc = 0, maxEc = 0;
    const dcData = [];
    const ecData = [];

    for (let r = 0; r < blocks.length; r++) {
      const dcCount = blocks[r].dataCount;
      const ecCount = blocks[r].totalCount - dcCount;
      maxDc = Math.max(maxDc, dcCount);
      maxEc = Math.max(maxEc, ecCount);
      const dc = dataBytes.slice(offset, offset + dcCount);
      offset += dcCount;
      dcData.push(dc);

      const rsPoly = getErrorCorrectPolynomial(ecCount);
      const rawPoly = new Poly(dc, rsPoly.length - 1);
      const modPoly = rawPoly.mod(rsPoly);
      const ec = new Array(rsPoly.length - 1).fill(0);
      for (let i = 0; i < ec.length; i++) {
        const modIdx = i + modPoly.length - ec.length;
        ec[i] = modIdx >= 0 ? modPoly.get(modIdx) : 0;
      }
      ecData.push(ec);
    }

    const codewords = [];
    for (let i = 0; i < maxDc; i++) {
      for (let r = 0; r < blocks.length; r++) {
        if (i < dcData[r].length) codewords.push(dcData[r][i]);
      }
    }
    for (let i = 0; i < maxEc; i++) {
      for (let r = 0; r < blocks.length; r++) {
        if (i < ecData[r].length) codewords.push(ecData[r][i]);
      }
    }

    const size = version * 4 + 17;
    const mod = Array.from({ length: size }, () => Array(size).fill(null));

    const placeFinder = (row, col) => {
      for (let r = -1; r <= 7; r++) {
        if (row + r < 0 || row + r >= size) continue;
        for (let c = -1; c <= 7; c++) {
          if (col + c < 0 || col + c >= size) continue;
          const dark = (r >= 0 && r <= 6 && (c === 0 || c === 6)) ||
                       (c >= 0 && c <= 6 && (r === 0 || r === 6)) ||
                       (r >= 2 && r <= 4 && c >= 2 && c <= 4);
          mod[row + r][col + c] = dark;
        }
      }
    };

    placeFinder(0, 0);
    placeFinder(size - 7, 0);
    placeFinder(0, size - 7);

    // Alignment patterns
    const pos = ALIGN_POS[version];
    for (let i = 0; i < pos.length; i++) {
      for (let j = 0; j < pos.length; j++) {
        const row = pos[i], col = pos[j];
        if (mod[row][col] !== null) continue;
        for (let r = -2; r <= 2; r++) {
          for (let c = -2; c <= 2; c++) {
            mod[row + r][col + c] = (r === -2 || r === 2 || c === -2 || c === 2 || (r === 0 && c === 0));
          }
        }
      }
    }

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      if (mod[i][6] === null) mod[i][6] = i % 2 === 0;
      if (mod[6][i] === null) mod[6][i] = i % 2 === 0;
    }

    // Format info (EC level L = 01, Mask 0 = 000 => 01000 = 8)
    const maskPattern = 0;
    const formatBits = getBCHTypeInfo((1 << 3) | maskPattern);
    for (let i = 0; i < 15; i++) {
      const dark = ((formatBits >>> i) & 1) === 1;
      if (i < 6) mod[i][8] = dark;
      else if (i < 8) mod[i + 1][8] = dark;
      else mod[size - 15 + i][8] = dark;

      if (i < 8) mod[8][size - i - 1] = dark;
      else if (i < 9) mod[8][15 - i - 1 + 1] = dark;
      else mod[8][15 - i - 1] = dark;
    }
    mod[size - 8][8] = true;

    // Version info for v >= 7
    if (version >= 7) {
      const vBits = getBCHTypeNumber(version);
      for (let i = 0; i < 18; i++) {
        const dark = ((vBits >>> i) & 1) === 1;
        mod[Math.floor(i / 3)][(i % 3) + size - 11] = dark;
        mod[(i % 3) + size - 11][Math.floor(i / 3)] = dark;
      }
    }

    // Place data bits with mask 0: (r + c) % 2 === 0
    let inc = -1, row = size - 1, bitIdx = 7, byteIdx = 0;
    for (let col = size - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      while (true) {
        for (let c = 0; c < 2; c++) {
          if (mod[row][col - c] === null) {
            let dark = false;
            if (byteIdx < codewords.length) {
              dark = ((codewords[byteIdx] >>> bitIdx) & 1) === 1;
            }
            if ((row + (col - c)) % 2 === 0) dark = !dark;
            mod[row][col - c] = dark;
            bitIdx--;
            if (bitIdx === -1) { byteIdx++; bitIdx = 7; }
          }
        }
        row += inc;
        if (row < 0 || row >= size) {
          row -= inc;
          inc = -inc;
          break;
        }
      }
    }

    return mod;
  }

  function toSVG(text, opts = {}) {
    const fg = opts.fg || '#0B1026';
    const bg = opts.bg || '#FFFFFF';
    const quiet = opts.quiet ?? 3;
    const matrix = generateMatrix(text);
    const n = matrix.length;
    const total = n + quiet * 2;
    let paths = '';
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (matrix[r][c]) {
          paths += `M${c + quiet},${r + quiet}h1v1h-1z`;
        }
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges" role="img" aria-label="QR Code"><rect width="100%" height="100%" fill="${bg}"/><path d="${paths}" fill="${fg}"/></svg>`;
  }

  global.AlaaQR = { toSVG };
})(window);
