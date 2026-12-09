/* ==========================================================================
   Alaa El Din Kababgy — Photorealistic PBR Three.js 3D Engine (scene.js)
   High-Poly Smooth Sculpted Kebab Skewer with Procedural PBR Textures
   (Diffuse + Bump + Roughness Maps, Charcoal Grill Marks, Sizzling Oil Sheen,
   Studio Ember Environment Reflections, ACES Filmic Tone Mapping, Rising
   Embers & Volumetric Smoke) + Interactive 3D Signature Dish Showcase
   ========================================================================== */

(function (global) {
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.innerWidth < 768;
  const lowCores = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
  const isLowEnd = isMobile || lowCores;

  /* -------------------- PROCEDURAL STUDIO-EMBER ENVIRONMENT MAP -------------------- */
  // Gives glossy meat juices, blistered tomatoes, brushed steel & brass real studio highlights!
  function createEmberStudioEnv(renderer) {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x0E0A12);

    // Overhead warm gold softbox
    const topLight = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 14),
      new THREE.MeshBasicMaterial({ color: 0xFFE6B0, side: THREE.DoubleSide })
    );
    topLight.position.set(2, 8, 3);
    topLight.rotation.x = Math.PI / 2;
    envScene.add(topLight);

    // Glowing molten charcoal pit below
    const bottomEmber = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 16),
      new THREE.MeshBasicMaterial({ color: 0xFF5511, side: THREE.DoubleSide })
    );
    bottomEmber.position.set(0, -7, 1);
    bottomEmber.rotation.x = -Math.PI / 2;
    envScene.add(bottomEmber);

    // Side warm culinary key card + subtle emerald/teal rim card
    const rightCard = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 10),
      new THREE.MeshBasicMaterial({ color: 0xFFB866, side: THREE.DoubleSide })
    );
    rightCard.position.set(8, 1, 4);
    rightCard.rotation.y = -Math.PI / 2;
    envScene.add(rightCard);

    const leftRim = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 10),
      new THREE.MeshBasicMaterial({ color: 0x2A7A68, side: THREE.DoubleSide })
    );
    leftRim.position.set(-8, 2, -2);
    leftRim.rotation.y = Math.PI / 2;
    envScene.add(leftRim);

    const envRT = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return envRT.texture;
  }

  /* -------------------- PROCEDURAL PBR TEXTURES (DIFFUSE + BUMP + ROUGHNESS) -------------------- */
  function createRadialSprite(innerColor, midColor, outerColor, size = 128) {
    const c = document.createElement('canvas');
    c.width = size; c.height = size;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, innerColor);
    g.addColorStop(0.42, midColor);
    g.addColorStop(1, outerColor);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  // Generate photorealistic Charcoal-Seared Meat PBR Texture Set (optimized 256px for silky 60fps!)
  function createGrilledMeatTextures(variant = 'lamb') {
    const sz = 256;
    const diffC = document.createElement('canvas'); diffC.width = sz; diffC.height = sz;
    const bumpC = document.createElement('canvas'); bumpC.width = sz; bumpC.height = sz;
    const roughC = document.createElement('canvas'); roughC.width = sz; roughC.height = sz;

    const dCtx = diffC.getContext('2d');
    const bCtx = bumpC.getContext('2d');
    const rCtx = roughC.getContext('2d');

    // Base roasted Maillard crust gradient
    const baseColors = variant === 'tarb'
      ? ['#B97222', '#8B4911', '#D69A3C']
      : variant === 'kofta'
        ? ['#6B2B15', '#4E1C0C', '#893C1D']
        : ['#5F2312', '#3D1308', '#83371A'];

    const grad = dCtx.createLinearGradient(0, 0, sz, sz);
    grad.addColorStop(0, baseColors[0]);
    grad.addColorStop(0.5, baseColors[1]);
    grad.addColorStop(1, baseColors[2]);
    dCtx.fillStyle = grad;
    dCtx.fillRect(0, 0, sz, sz);

    bCtx.fillStyle = '#808080';
    bCtx.fillRect(0, 0, sz, sz);

    // Juicy glossy surface base (darker = glossier in roughnessMap)
    rCtx.fillStyle = variant === 'tarb' ? '#484848' : '#646464';
    rCtx.fillRect(0, 0, sz, sz);

    // Organic meat fiber / marbled fat mottling & juicy caramelized patches
    const speckCount = 480;
    for (let i = 0; i < speckCount; i++) {
      const x = Math.random() * sz;
      const y = Math.random() * sz;
      const rx = 2 + Math.random() * (sz * 0.045);
      const ry = 1.5 + Math.random() * (sz * 0.025);
      const rot = Math.random() * Math.PI;
      const roll = Math.random();

      if (roll < 0.32) {
        // Deep seared caramelized brown-black spot
        dCtx.fillStyle = `rgba(28, 9, 4, ${0.18 + Math.random() * 0.38})`;
        bCtx.fillStyle = `rgba(40, 40, 40, 0.35)`;
        rCtx.fillStyle = `rgba(190, 190, 190, 0.35)`; // char is matte
      } else if (roll < 0.56) {
        // Golden glistening roasted fat pocket
        dCtx.fillStyle = `rgba(218, 146, 72, ${0.14 + Math.random() * 0.25})`;
        bCtx.fillStyle = `rgba(215, 215, 215, 0.38)`;
        rCtx.fillStyle = `rgba(30, 30, 30, 0.5)`; // sizzling oil gleam!
      } else if (roll < 0.72) {
        // Warm reddish-brown juicy roast highlight
        dCtx.fillStyle = `rgba(148, 56, 26, ${0.2 + Math.random() * 0.28})`;
        bCtx.fillStyle = `rgba(165, 165, 165, 0.3)`;
        rCtx.fillStyle = `rgba(55, 55, 55, 0.4)`;
      } else if (roll < 0.86) {
        // Tiny spice & black pepper / sumac grains
        dCtx.fillStyle = `rgba(20, 12, 8, 0.55)`;
        bCtx.fillStyle = `rgba(240, 240, 240, 0.45)`;
        rCtx.fillStyle = `rgba(140, 140, 140, 0.3)`;
      } else {
        // Fine chopped fresh parsley herb fleck
        dCtx.fillStyle = `rgba(46, 122, 42, ${variant === 'kofta' ? 0.58 : 0.34})`;
        bCtx.fillStyle = `rgba(195, 195, 195, 0.35)`;
        rCtx.fillStyle = `rgba(110, 110, 110, 0.25)`;
      }

      dCtx.save(); dCtx.translate(x, y); dCtx.rotate(rot);
      dCtx.beginPath(); dCtx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); dCtx.fill(); dCtx.restore();

      bCtx.save(); bCtx.translate(x, y); bCtx.rotate(rot);
      bCtx.beginPath(); bCtx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); bCtx.fill(); bCtx.restore();

      rCtx.save(); rCtx.translate(x, y); rCtx.rotate(rot);
      rCtx.beginPath(); rCtx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); rCtx.fill(); rCtx.restore();
    }

    // Crisp diagonal Charcoal Grill Sear Marks!
    const stripeCount = variant === 'tarb' ? 7 : 5;
    for (let s = 0; s < stripeCount; s++) {
      const yPos = (s + 0.45) * (sz / stripeCount);
      dCtx.save();
      dCtx.translate(sz / 2, yPos);
      dCtx.rotate(-0.22);
      const sg = dCtx.createLinearGradient(0, -14, 0, 14);
      sg.addColorStop(0, 'rgba(18, 6, 3, 0)');
      sg.addColorStop(0.5, variant === 'tarb' ? 'rgba(65, 28, 6, 0.62)' : 'rgba(18, 6, 3, 0.72)');
      sg.addColorStop(1, 'rgba(18, 6, 3, 0)');
      dCtx.fillStyle = sg;
      dCtx.fillRect(-sz, -14, sz * 2, 28);
      dCtx.restore();

      bCtx.save();
      bCtx.translate(sz / 2, yPos);
      bCtx.rotate(-0.22);
      bCtx.fillStyle = 'rgba(20, 20, 20, 0.48)';
      bCtx.fillRect(-sz, -7, sz * 2, 14);
      bCtx.restore();
    }

    // For Tarb: add delicate lacy golden caul-fat netting shimmer!
    if (variant === 'tarb') {
      dCtx.strokeStyle = 'rgba(248, 212, 128, 0.42)';
      dCtx.lineWidth = 2.2;
      for (let i = 0; i < 16; i++) {
        dCtx.beginPath();
        dCtx.moveTo(0, (i / 16) * sz);
        dCtx.bezierCurveTo(sz * 0.35, ((i + 2) / 16) * sz, sz * 0.65, ((i - 1) / 16) * sz, sz, ((i + 1) / 16) * sz);
        dCtx.stroke();
      }
    }

    const map = new THREE.CanvasTexture(diffC);
    map.encoding = THREE.sRGBEncoding;
    map.wrapS = map.wrapT = THREE.RepeatWrapping;

    const bumpMap = new THREE.CanvasTexture(bumpC);
    bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;

    const roughnessMap = new THREE.CanvasTexture(roughC);
    roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;

    return { map, bumpMap, roughnessMap };
  }

  // Blistered Roasted Tomato Texture
  function createTomatoTexture() {
    const sz = 256;
    const c = document.createElement('canvas'); c.width = sz; c.height = sz;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(sz * 0.45, sz * 0.4, 10, sz * 0.5, sz * 0.5, sz * 0.65);
    g.addColorStop(0, '#E63922');
    g.addColorStop(0.65, '#B71C12');
    g.addColorStop(1, '#7D0F08');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, sz, sz);

    // Authentic charcoal blister spots
    for (let i = 0; i < 10; i++) {
      const x = Math.random() * sz, y = Math.random() * sz, r = 8 + Math.random() * 18;
      const bg = ctx.createRadialGradient(x, y, 2, x, y, r);
      bg.addColorStop(0, 'rgba(26, 8, 4, 0.85)');
      bg.addColorStop(0.6, 'rgba(65, 16, 8, 0.4)');
      bg.addColorStop(1, 'rgba(180, 28, 18, 0)');
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  // Layered Caramelized Onion Ring Texture
  function createOnionTexture() {
    const sz = 256;
    const c = document.createElement('canvas'); c.width = sz; c.height = sz;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#F2E5C8';
    ctx.fillRect(0, 0, sz, sz);
    for (let r = 10; r < sz * 0.62; r += 16) {
      ctx.strokeStyle = r % 32 === 10 ? 'rgba(168, 92, 98, 0.52)' : 'rgba(140, 82, 34, 0.35)';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(sz / 2, sz / 2, r, 0, Math.PI * 2); ctx.stroke();
    }
    // Charred caramelized rim
    ctx.strokeStyle = 'rgba(58, 22, 8, 0.72)';
    ctx.lineWidth = 14;
    ctx.beginPath(); ctx.arc(sz / 2, sz / 2, sz * 0.47, 0, Math.PI * 2); ctx.stroke();

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  // Swirled Egyptian Tahini with Olive Oil & Paprika
  function createTahiniTexture() {
    const sz = 256;
    const c = document.createElement('canvas'); c.width = sz; c.height = sz;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#EFE1BF';
    ctx.fillRect(0, 0, sz, sz);
    ctx.strokeStyle = 'rgba(205, 178, 122, 0.65)';
    ctx.lineWidth = 8;
    for (let r = 18; r < 110; r += 22) {
      ctx.beginPath(); ctx.arc(sz / 2, sz / 2, r, 0, Math.PI * 1.7); ctx.stroke();
    }
    // Golden olive oil puddle + red paprika & green parsley center garnish
    ctx.fillStyle = 'rgba(176, 148, 36, 0.55)';
    ctx.beginPath(); ctx.arc(sz / 2, sz / 2, 34, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#C93818';
    for (let i = 0; i < 38; i++) {
      const a = Math.random() * Math.PI * 2, d = Math.random() * 55;
      ctx.beginPath(); ctx.arc(sz / 2 + Math.cos(a) * d, sz / 2 + Math.sin(a) * d, 2.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#2E7D32';
    for (let i = 0; i < 16; i++) {
      const a = Math.random() * Math.PI * 2, d = Math.random() * 32;
      ctx.beginPath(); ctx.arc(sz / 2 + Math.cos(a) * d, sz / 2 + Math.sin(a) * d, 3.2, 0, Math.PI * 2); ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  // Hammered Antique Brass Texture for Royal Platter
  function createHammeredBrassBump() {
    const sz = 256;
    const c = document.createElement('canvas'); c.width = sz; c.height = sz;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, sz, sz);
    for (let i = 0; i < 420; i++) {
      const x = Math.random() * sz, y = Math.random() * sz, r = 4 + Math.random() * 9;
      const g = ctx.createRadialGradient(x, y, 1, x, y, r);
      g.addColorStop(0, 'rgba(40,40,40,0.45)');
      g.addColorStop(1, 'rgba(165,165,165,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 3);
    return tex;
  }

  /* -------------------- HIGH-POLY SMOOTH SCULPTED 3D FOOD GEOMETRIES -------------------- */
  // Smooth organic rounded kebab meat chunk (optimal high-poly smooth shading, 4x faster!)
  function createSmoothMeatChunk(rx, ry, rz, seed = 1) {
    const segU = isLowEnd ? 18 : 24;
    const segV = isLowEnd ? 14 : 18;
    const geo = new THREE.SphereGeometry(1, segU, segV);
    const pos = geo.attributes.position;

    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      // Superellipsoid-like pillowy steak cube silhouette + smooth organic FBM undulation
      const p = 2.6;
      const superR = Math.pow(Math.pow(Math.abs(x), p) + Math.pow(Math.abs(y), p) + Math.pow(Math.abs(z), p), -1 / p);
      const blend = 0.62 * superR + 0.38;
      const fbm =
        0.075 * Math.sin(x * 3.8 + seed * 1.7) * Math.cos(y * 4.2 + seed) +
        0.045 * Math.sin(z * 6.4 - y * 5.1 + seed * 2.3) +
        0.025 * Math.cos((x + y + z) * 9.0 + seed);

      const scale = blend + fbm;
      pos.setXYZ(i, x * rx * scale, y * ry * scale, z * rz * scale);
    }
    geo.computeVertexNormals();
    return geo;
  }

  // Authentic Egyptian Kababgy Hand-Pressed Thumb-Ribbed Kofta Lathe Geometry!
  function createRibbedKoftaGeo(length = 2.6, radius = 0.31) {
    const pts = [];
    const steps = 48;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const y = (t - 0.5) * length;
      // Tapered ends + authentic 6 hand-pressed thumb ridges!
      const endTaper = Math.sin(Math.min(1, t * 5.5) * (Math.PI / 2)) * Math.sin(Math.min(1, (1 - t) * 5.5) * (Math.PI / 2));
      const rib = 1 + 0.11 * Math.sin(t * Math.PI * 12);
      const r = Math.max(0.03, radius * endTaper * rib);
      pts.push(new THREE.Vector2(r, y));
    }
    const geo = new THREE.LatheGeometry(pts, isLowEnd ? 22 : 36);
    geo.computeVertexNormals();
    return geo;
  }

  // Curved Concave Grilled Bell Pepper Wedge (realistic vegetable slice!)
  function createPepperPieceGeo(radius = 0.56, thickness = 0.13) {
    const shape = new THREE.Shape();
    shape.moveTo(-radius, -radius * 0.72);
    shape.quadraticCurveTo(0, -radius * 0.96, radius, -radius * 0.72);
    shape.quadraticCurveTo(radius * 1.05, 0, radius * 0.85, radius * 0.76);
    shape.quadraticCurveTo(0, radius * 0.96, -radius * 0.85, radius * 0.76);
    shape.quadraticCurveTo(-radius * 1.05, 0, -radius, -radius * 0.72);

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: thickness,
      bevelEnabled: true,
      bevelThickness: 0.045,
      bevelSize: 0.04,
      bevelSegments: 4,
      curveSegments: 16
    });
    geo.center();
    // Curve the pepper slice subtly like a real cupped bell pepper wall
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      pos.setZ(i, z - (x * x + y * y) * 0.32);
    }
    geo.computeVertexNormals();
    return geo;
  }

  // Shared Cached PBR Materials (built once for blazing 60fps performance)
  let sharedMats = null;
  function getPbrMaterials() {
    if (sharedMats) return sharedMats;
    const lambTex  = createGrilledMeatTextures('lamb');
    const koftaTex = createGrilledMeatTextures('kofta');
    const tarbTex  = createGrilledMeatTextures('tarb');
    const tomatoTex = createTomatoTexture();
    const onionTex  = createOnionTexture();
    const tahiniTex = createTahiniTexture();
    const brassBump = createHammeredBrassBump();

    sharedMats = {
      steel: new THREE.MeshStandardMaterial({ color: 0xE2E6EE, metalness: 0.95, roughness: 0.18 }),
      brass: new THREE.MeshStandardMaterial({ color: 0xE5B54A, metalness: 0.9, roughness: 0.24, bumpMap: brassBump, bumpScale: 0.018 }),
      brassDark: new THREE.MeshStandardMaterial({ color: 0xA8761B, metalness: 0.84, roughness: 0.3, bumpMap: brassBump, bumpScale: 0.025 }),
      wood:  new THREE.MeshStandardMaterial({ color: 0x3D1E10, roughness: 0.45, metalness: 0.08 }),
      lamb:  new THREE.MeshStandardMaterial({
        map: lambTex.map, bumpMap: lambTex.bumpMap, bumpScale: 0.045,
        roughnessMap: lambTex.roughnessMap, roughness: 0.58, metalness: 0.06,
        emissive: new THREE.Color(0x240902), emissiveIntensity: 0.25
      }),
      kofta: new THREE.MeshStandardMaterial({
        map: koftaTex.map, bumpMap: koftaTex.bumpMap, bumpScale: 0.05,
        roughnessMap: koftaTex.roughnessMap, roughness: 0.56, metalness: 0.05,
        emissive: new THREE.Color(0x210802), emissiveIntensity: 0.22
      }),
      tarb:  new THREE.MeshStandardMaterial({
        map: tarbTex.map, bumpMap: tarbTex.bumpMap, bumpScale: 0.04,
        roughnessMap: tarbTex.roughnessMap, roughness: 0.38, metalness: 0.08,
        emissive: new THREE.Color(0x2B1203), emissiveIntensity: 0.25
      }),
      tomato: new THREE.MeshStandardMaterial({
        map: tomatoTex, roughness: 0.18, metalness: 0.04
      }),
      greenPepper: new THREE.MeshStandardMaterial({ color: 0x1A6E1E, roughness: 0.22, metalness: 0.02, emissive: 0x072108, emissiveIntensity: 0.25 }),
      redPepper:   new THREE.MeshStandardMaterial({ color: 0xBA1A12, roughness: 0.22, metalness: 0.02, emissive: 0x2B0503, emissiveIntensity: 0.25 }),
      onion: new THREE.MeshStandardMaterial({ map: onionTex, roughness: 0.36, metalness: 0.02 }),
      tahini: new THREE.MeshStandardMaterial({ map: tahiniTex, roughness: 0.34, metalness: 0.02 }),
      ceramic: new THREE.MeshStandardMaterial({ color: 0x162044, roughness: 0.22, metalness: 0.2 }),
      herb: new THREE.MeshStandardMaterial({ color: 0x28742D, roughness: 0.72 })
    };
    return sharedMats;
  }

  /* -------------------- PHOTOREALISTIC ROYAL KEBAB SKEWER BUILDER -------------------- */
  function buildPhotorealKebabSkewer() {
    const m = getPbrMaterials();
    const group = new THREE.Group();

    // 1. Wide Flat Forged Steel Egyptian Kababgy Sword-Skewer
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.11, 7.6, 0.026), m.steel);
    group.add(blade);

    // Sharp beveled forged skewer tip
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.068, 0.48, 4), m.steel);
    tip.position.y = 4.04;
    tip.rotation.y = Math.PI / 4;
    group.add(tip);

    // Ornate Twisted Spiral Iron Neck + Brass Ferrule + Walnut Handle + Gold Ring Pommel
    const helixPts = [];
    for (let i = 0; i <= 28; i++) {
      const t = i / 28;
      const a = t * Math.PI * 4;
      helixPts.push(new THREE.Vector3(Math.cos(a) * 0.065, -2.85 - t * 0.45, Math.sin(a) * 0.065));
    }
    const twistGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(helixPts), 32, 0.024, 8, false);
    group.add(new THREE.Mesh(twistGeo, m.steel));

    const ferrule = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.11, 0.22, 24), m.brass);
    ferrule.position.y = -3.38;
    group.add(ferrule);

    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.145, 0.95, 24), m.wood);
    handle.position.y = -3.92;
    group.add(handle);

    const endCap = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.12, 0.16, 24), m.brass);
    endCap.position.y = -4.44;
    group.add(endCap);

    const ringPommel = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.036, 12, 28), m.brass);
    ringPommel.position.y = -4.64;
    group.add(ringPommel);

    // 2. Thread High-Poly Smooth Seared Lamb Chunks, Ribbed Kofta, Blistered Tomatoes, Peppers & Onions!
    const items = [
      { type: 'lamb',   y:  2.72, s: [0.56, 0.44, 0.52], seed: 1.1 },
      { type: 'gpep',   y:  2.14 },
      { type: 'lamb',   y:  1.54, s: [0.64, 0.48, 0.58], seed: 2.4 },
      { type: 'tomato', y:  0.88 },
      { type: 'lamb',   y:  0.22, s: [0.68, 0.51, 0.62], seed: 3.7 },
      { type: 'onion',  y: -0.44 },
      { type: 'lamb',   y: -1.04, s: [0.64, 0.48, 0.58], seed: 5.2 },
      { type: 'rpep',   y: -1.64 },
      { type: 'tomato', y: -2.06 },
      { type: 'lamb',   y: -2.56, s: [0.55, 0.42, 0.50], seed: 6.8 }
    ];

    items.forEach((it, idx) => {
      let mesh;
      if (it.type === 'lamb') {
        mesh = new THREE.Mesh(createSmoothMeatChunk(it.s[0], it.s[1], it.s[2], it.seed), m.lamb);
        mesh.rotation.set(idx * 0.24, idx * 0.85, idx * 0.14);
      } else if (it.type === 'tomato') {
        mesh = new THREE.Group();
        const body = new THREE.Mesh(new THREE.SphereGeometry(0.37, 28, 22), m.tomato);
        body.scale.set(1.06, 0.86, 1.06);
        mesh.add(body);
        const stem = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.08, 5), m.herb);
        stem.position.y = 0.31;
        mesh.add(stem);
      } else if (it.type === 'gpep' || it.type === 'rpep') {
        mesh = new THREE.Mesh(createPepperPieceGeo(0.50, 0.14), it.type === 'gpep' ? m.greenPepper : m.redPepper);
        mesh.rotation.set(Math.PI / 2 + 0.12, idx * 0.6, 0.12);
      } else if (it.type === 'onion') {
        mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.50, 0.20, 32), m.onion);
        mesh.rotation.set(0.18, 0, -0.14);
      }
      mesh.position.y = it.y;
      group.add(mesh);
    });

    // Heroic diagonal presentation tilt
    group.rotation.z = -0.32;
    return group;
  }

  /* ========================================================================
     1. HERO FULL-SCREEN 3D SCENE (Photoreal Kebab Skewer + Embers + Smoke)
     ======================================================================== */
  const heroCtrl = { scrollProgress: 0, mouseX: 0, mouseY: 0 };

  function initHeroScene() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas || typeof THREE === 'undefined') return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch (e) { return; }

    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;
    renderer.outputEncoding = THREE.sRGBEncoding;
    // Cap DPR at 1.25 to avoid 4K fragment shader bottlenecks on integrated GPUs
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    scene.environment = createEmberStudioEnv(renderer);

    const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0.15, isMobile ? 10.6 : 8.6);

    // Culinary Studio + Living Charcoal Lighting
    scene.add(new THREE.AmbientLight(0x2D223B, 0.9));

    const studioKey = new THREE.DirectionalLight(0xFFF0D4, 2.3);
    studioKey.position.set(4.8, 6.2, 6.5);
    scene.add(studioKey);

    const emberUnderLight = new THREE.PointLight(0xFF4D10, 6.0, 20, 1.5);
    emberUnderLight.position.set(0.6, -3.4, 2.5);
    scene.add(emberUnderLight);

    const emeraldRim = new THREE.PointLight(0x10B981, 1.4, 18);
    emeraldRim.position.set(-5.8, 3.0, -2.2);
    scene.add(emeraldRim);

    const pivot = new THREE.Group();
    const baseOffsetX = isMobile ? 0.55 : 2.35;
    pivot.position.set(baseOffsetX, 0.12, 0);
    scene.add(pivot);

    const skewer = buildPhotorealKebabSkewer();
    skewer.scale.setScalar(isMobile ? 0.72 : 0.90);
    pivot.add(skewer);

    // --- GLOWING FLICKERING EMBERS PARTICLE SYSTEM (lean GPU count) ---
    const emberCount = prefersReduced ? 35 : (isLowEnd ? 65 : 115);
    const emberPos = new Float32Array(emberCount * 3);
    const emberCol = new Float32Array(emberCount * 3);
    const emberSpeed = new Float32Array(emberCount);
    const emberPhase = new Float32Array(emberCount);
    const palette = [new THREE.Color(0xFFE484), new THREE.Color(0xFF7D24), new THREE.Color(0xE83A12), new THREE.Color(0xFFB338)];

    for (let i = 0; i < emberCount; i++) {
      emberPos[i * 3]     = baseOffsetX + (Math.random() - 0.5) * 6.5;
      emberPos[i * 3 + 1] = -4.6 + Math.random() * 9.6;
      emberPos[i * 3 + 2] = -2.2 + (Math.random() - 0.5) * 3.6;
      const c = palette[i % palette.length];
      emberCol[i * 3] = c.r; emberCol[i * 3 + 1] = c.g; emberCol[i * 3 + 2] = c.b;
      emberSpeed[i] = 0.009 + Math.random() * 0.022;
      emberPhase[i] = Math.random() * Math.PI * 2;
    }

    const emberGeo = new THREE.BufferGeometry();
    emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
    emberGeo.setAttribute('color', new THREE.BufferAttribute(emberCol, 3));

    const emberSprite = createRadialSprite('rgba(255,250,210,1)', 'rgba(255,112,28,0.85)', 'rgba(232,58,18,0)');
    const embers = new THREE.Points(emberGeo, new THREE.PointsMaterial({
      size: isMobile ? 0.24 : 0.27,
      map: emberSprite,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    }));
    scene.add(embers);

    // --- RISING SMOKE PLUMES (low overdraw for locked 60fps) ---
    const smokeCount = prefersReduced ? 3 : (isLowEnd ? 4 : 7);
    const smokeSprite = createRadialSprite('rgba(235,215,200,0.22)', 'rgba(130,105,95,0.10)', 'rgba(20,16,28,0)');
    const smokeParticles = [];
    for (let i = 0; i < smokeCount; i++) {
      const mat = new THREE.SpriteMaterial({ map: smokeSprite, transparent: true, opacity: 0.14 + Math.random() * 0.14, depthWrite: false });
      const sp = new THREE.Sprite(mat);
      sp.position.set(baseOffsetX + (Math.random() - 0.5) * 4.2, -3.8 + Math.random() * 8.2, -2.6 - Math.random() * 2);
      const sc = 2.4 + Math.random() * 2.8;
      sp.scale.set(sc, sc, 1);
      sp.userData = { speedY: 0.005 + Math.random() * 0.009, drift: (Math.random() - 0.5) * 0.005 };
      scene.add(sp);
      smokeParticles.push(sp);
    }

    // Glowing Fire Bed Aura behind bottom of skewer
    const fireGlowTex = createRadialSprite('rgba(255,168,52,0.52)', 'rgba(232,68,20,0.25)', 'rgba(12,10,20,0)');
    const fireGlow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: fireGlowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false
    }));
    fireGlow.position.set(baseOffsetX, -2.6, -2.1);
    fireGlow.scale.set(7.6, 6.2, 1);
    scene.add(fireGlow);

    // Mouse Parallax & Mobile Device Tilt
    window.addEventListener('pointermove', (e) => {
      heroCtrl.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      heroCtrl.mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    }, { passive: true });

    if (isMobile && window.DeviceOrientationEvent) {
      window.addEventListener('deviceorientation', (e) => {
        if (e.gamma !== null && e.beta !== null) {
          heroCtrl.mouseX = Math.max(-1, Math.min(1, e.gamma / 30));
          heroCtrl.mouseY = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
        }
      }, { passive: true });
    }

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    const clock = new THREE.Clock();
    let animRunning = true;
    document.addEventListener('visibilitychange', () => { animRunning = !document.hidden; });

    function animate() {
      requestAnimationFrame(animate);
      if (!animRunning) return;
      // Pause Hero GPU rendering automatically once scrolled deep past Hero + Story!
      if (heroCtrl.scrollProgress >= 0.98) {
        if (canvas.style.visibility !== 'hidden') canvas.style.visibility = 'hidden';
        return;
      }
      if (canvas.style.visibility === 'hidden') canvas.style.visibility = 'visible';

      const t = clock.getElapsedTime();
      const sp = heroCtrl.scrollProgress;
      const dirSign = document.documentElement.dir === 'rtl' ? -1 : 1;

      const targetX = (isMobile ? 0.55 : 2.35 * dirSign) - sp * (isMobile ? 1.1 : 4.2 * dirSign);
      const targetY = 0.12 - sp * 1.55 + Math.sin(t * 1.35) * 0.12;
      const targetZ = -sp * 2.2;

      pivot.position.x += (targetX - pivot.position.x) * 0.08;
      pivot.position.y += (targetY - pivot.position.y) * 0.08;
      pivot.position.z += (targetZ - pivot.position.z) * 0.08;

      pivot.rotation.x += (heroCtrl.mouseY * 0.24 - pivot.rotation.x) * 0.07;
      pivot.rotation.y += (heroCtrl.mouseX * 0.36 - pivot.rotation.y) * 0.07;

      if (!prefersReduced) {
        skewer.rotation.y = t * 0.62 + sp * Math.PI * 2.2;
        skewer.rotation.z = -0.32 + sp * 0.66;
        emberUnderLight.intensity = 5.4 + Math.sin(t * 9.5) * 0.8 + Math.cos(t * 15.2) * 0.45;
        fireGlow.scale.x = 7.4 + Math.sin(t * 4.2) * 0.45;
        fireGlow.scale.y = 6.1 + Math.cos(t * 5.3) * 0.35;

        const arr = emberGeo.attributes.position.array;
        for (let i = 0; i < emberCount; i++) {
          arr[i * 3 + 1] += emberSpeed[i];
          arr[i * 3] += Math.sin(t * 1.8 + emberPhase[i]) * 0.005;
          if (arr[i * 3 + 1] > 5.0) {
            arr[i * 3 + 1] = -4.6;
            arr[i * 3] = pivot.position.x + (Math.random() - 0.5) * 5.5;
          }
        }
        emberGeo.attributes.position.needsUpdate = true;

        for (const s of smokeParticles) {
          s.position.y += s.userData.speedY;
          s.position.x += s.userData.drift + Math.sin(t * 0.6 + s.position.y) * 0.003;
          if (s.position.y > 4.6) {
            s.position.y = -3.8;
            s.position.x = pivot.position.x + (Math.random() - 0.5) * 3.8;
          }
        }
      }

      canvas.style.opacity = String(Math.max(0.14, 1 - sp * 1.15).toFixed(2));
      renderer.render(scene, camera);
    }
    animate();
  }

  /* ========================================================================
     2. PHOTOREALISTIC 3D SIGNATURE DISH SHOWCASE
     ======================================================================== */
  let showcaseApi = null;

  function initShowcaseScene() {
    const wrap = document.getElementById('showcaseCanvasWrap');
    const canvas = document.getElementById('showcaseCanvas');
    if (!wrap || !canvas || typeof THREE === 'undefined') return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch (e) { return; }

    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.setSize(wrap.clientWidth, wrap.clientHeight || 340);

    const scene = new THREE.Scene();
    scene.environment = createEmberStudioEnv(renderer);

    const camera = new THREE.PerspectiveCamera(38, wrap.clientWidth / (wrap.clientHeight || 340), 0.1, 60);
    camera.position.set(0, 2.75, 6.1);
    camera.lookAt(0, 0.15, 0);

    scene.add(new THREE.AmbientLight(0x3B2D48, 1.0));
    const key = new THREE.DirectionalLight(0xFFF0D0, 2.3);
    key.position.set(4, 7, 5);
    scene.add(key);

    const accentSpot = new THREE.PointLight(0xE84A1A, 4.5, 16);
    accentSpot.position.set(-2.5, 2.2, 2.5);
    scene.add(accentSpot);

    const m = getPbrMaterials();
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // Hammered Antique Brass Royal Platter Base
    const rim = new THREE.Mesh(new THREE.TorusGeometry(2.26, 0.13, 20, 64), m.brass);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = -0.34;
    stageGroup.add(rim);

    const trayDisk = new THREE.Mesh(new THREE.CylinderGeometry(2.22, 1.92, 0.18, 48), m.brassDark);
    trayDisk.position.y = -0.44;
    stageGroup.add(trayDisk);

    // Warm toasted Baladi Flatbread bed on the tray
    const breadMat = new THREE.MeshStandardMaterial({ color: 0xC89553, roughness: 0.82 });
    const pita = new THREE.Mesh(new THREE.CylinderGeometry(1.86, 1.88, 0.06, 36), breadMat);
    pita.position.y = -0.32;
    stageGroup.add(pita);

    // Fresh parsley sprigs around the rim
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.19, 12, 10), m.herb);
      leaf.scale.set(1.4, 0.28, 0.9);
      leaf.rotation.y = a;
      leaf.position.set(Math.cos(a) * 1.62, -0.27, Math.sin(a) * 1.62);
      stageGroup.add(leaf);
    }

    const dishSlot = new THREE.Group();
    stageGroup.add(dishSlot);

    function buildSignatureFood(type) {
      while (dishSlot.children.length) dishSlot.remove(dishSlot.children[0]);

      if (type === 'kebab') {
        const sk1 = buildPhotorealKebabSkewer();
        sk1.scale.setScalar(0.55);
        sk1.rotation.set(0, 0.1, Math.PI / 2 - 0.12);
        sk1.position.set(0, 0.42, -0.35);
        dishSlot.add(sk1);

        const sk2 = buildPhotorealKebabSkewer();
        sk2.scale.setScalar(0.52);
        sk2.rotation.set(0.15, -0.25, Math.PI / 2 + 0.08);
        sk2.position.set(0.1, 0.22, 0.45);
        dishSlot.add(sk2);
      } else if (type === 'tarb') {
        // 6 Glossy Golden Crackling Tarb Rolls + Center Roasted Tomato & Lemon
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          const roll = new THREE.Mesh(createRibbedKoftaGeo(1.45, 0.31), m.tarb);
          roll.rotation.set(Math.PI / 2, 0, a + 0.35);
          roll.position.set(Math.cos(a) * 0.92, 0.04 + (i % 2) * 0.14, Math.sin(a) * 0.92);
          dishSlot.add(roll);
        }
        const tom = new THREE.Mesh(new THREE.SphereGeometry(0.35, 24, 20), m.tomato);
        tom.position.set(0, 0.1, 0);
        dishSlot.add(tom);
      } else if (type === 'kofta') {
        // 4 Hand-Ribbed Egyptian Kofta Skewers + Swirled Tahini Bowl!
        for (let i = 0; i < 4; i++) {
          const k = new THREE.Mesh(createRibbedKoftaGeo(2.55, 0.26), m.kofta);
          k.rotation.z = Math.PI / 2;
          k.position.set(-0.2, 0.0 + (i > 1 ? 0.36 : 0), (i - 1.5) * 0.56);
          dishSlot.add(k);
        }
        const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.40, 0.42, 28), m.ceramic);
        bowl.position.set(1.05, -0.08, 0.85);
        dishSlot.add(bowl);
        const dip = new THREE.Mesh(new THREE.CylinderGeometry(0.49, 0.49, 0.04, 28), m.tahini);
        dip.position.set(1.05, 0.13, 0.85);
        dishSlot.add(dip);
      } else {
        // Royal Mixed Brass Platter (Central Tahini Bowl + Seared Lamb Chunks + Kofta + Golden Tarb + Roasted Tomatoes)
        const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.44, 0.44, 28), m.ceramic);
        bowl.position.set(0, -0.07, 0);
        dishSlot.add(bowl);
        const dip = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.04, 28), m.tahini);
        dip.position.set(0, 0.15, 0);
        dishSlot.add(dip);

        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          let piece;
          if (i % 3 === 0) {
            piece = new THREE.Mesh(createSmoothMeatChunk(0.38, 0.28, 0.34, i + 1), m.lamb);
          } else if (i % 3 === 1) {
            piece = new THREE.Mesh(createRibbedKoftaGeo(1.15, 0.23), m.tarb);
            piece.rotation.set(Math.PI / 2, 0, a + 0.5);
          } else {
            piece = new THREE.Mesh(createRibbedKoftaGeo(1.25, 0.22), m.kofta);
            piece.rotation.set(Math.PI / 2, 0, a + 0.2);
          }
          piece.position.set(Math.cos(a) * 1.24, 0.02, Math.sin(a) * 1.24);
          dishSlot.add(piece);
        }
        for (let j = 0; j < 2; j++) {
          const tom = new THREE.Mesh(new THREE.SphereGeometry(0.26, 20, 16), m.tomato);
          tom.position.set(j === 0 ? 0.82 : -0.82, -0.02, j === 0 ? -0.78 : 0.78);
          dishSlot.add(tom);
        }
      }
    }

    buildSignatureFood('kebab');

    let isDragging = false, lastX = 0, velY = 0;
    wrap.addEventListener('pointerdown', (e) => { isDragging = true; lastX = e.clientX; });
    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      stageGroup.rotation.y += dx * 0.012;
      velY = dx * 0.004;
    }, { passive: true });
    window.addEventListener('pointerup', () => { isDragging = false; });

    window.addEventListener('resize', () => {
      const w = wrap.clientWidth || 320;
      const h = wrap.clientHeight || 300;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });

    // ONLY render the 3D Signature Showcase when it is actually scrolled into view!
    let showcaseVisible = false;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        showcaseVisible = entries[0].isIntersecting;
      }, { rootMargin: '120px' }).observe(wrap);
    } else {
      showcaseVisible = true;
    }

    const clock = new THREE.Clock();
    function animateShowcase() {
      requestAnimationFrame(animateShowcase);
      if (!showcaseVisible || document.hidden) return;
      const t = clock.getElapsedTime();
      if (!isDragging && !prefersReduced) {
        stageGroup.rotation.y += 0.008 + velY;
        velY *= 0.94;
        dishSlot.position.y = Math.sin(t * 1.8) * 0.05;
      }
      renderer.render(scene, camera);
    }
    animateShowcase();

    showcaseApi = {
      setDish(modelType, hexColor) {
        buildSignatureFood(modelType);
        if (hexColor) accentSpot.color.set(hexColor);
        stageGroup.rotation.y += 0.95;
      }
    };
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeroScene();
    initShowcaseScene();
  });

  global.AlaaScene = {
    setScrollProgress(p) { heroCtrl.scrollProgress = Math.max(0, Math.min(1, p)); },
    setShowcaseDish(modelType, hexColor) { if (showcaseApi) showcaseApi.setDish(modelType, hexColor); }
  };
})(window);
