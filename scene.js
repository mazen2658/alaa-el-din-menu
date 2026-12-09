/* ==========================================================================
   Alaa El Din Kababgy — Cinematic Three.js 3D Engine (scene.js)
   1. Hero Full-Screen 3D Rotating Kebab Skewer + Flickering Fire/Embers + Smoke
   2. Interactive 3D Signature Dish Showcase (Switches 3D dish per selection)
   Performance-aware: scales particles & DPR for mobile & prefers-reduced-motion
   ========================================================================== */

(function (global) {
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMobile = window.innerWidth < 768;
  const lowCores = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
  const isLowEnd = isMobile || lowCores || (window.devicePixelRatio > 2.5 && isMobile);

  // Utility: create soft radial glow texture for fire embers & rising smoke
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

  // Organic displaced geometry helper so grilled meat looks realistically seared
  function createMeatChunkGeo(rx, ry, rz, detail = 2, wobble = 0.14) {
    const geo = new THREE.IcosahedronGeometry(1, detail);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const n = 1 + wobble * (Math.sin(x * 5.2 + y * 3.7) * Math.cos(z * 4.4));
      pos.setXYZ(i, x * rx * n, y * ry * n, z * rz * n);
    }
    geo.computeVertexNormals();
    return geo;
  }

  // Build reusable procedural Royal Kebab Skewer 3D Group
  function buildKebabSkewerGroup() {
    const group = new THREE.Group();

    const steelMat = new THREE.MeshStandardMaterial({ color: 0xD8DCE6, metalness: 0.92, roughness: 0.22 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xE4B24B, metalness: 0.88, roughness: 0.24 });
    const lambMat  = new THREE.MeshStandardMaterial({ color: 0x5B2312, roughness: 0.68, metalness: 0.08, emissive: 0x1D0702, emissiveIntensity: 0.35 });
    const charMat  = new THREE.MeshStandardMaterial({ color: 0x7A2E14, roughness: 0.62, metalness: 0.06, emissive: 0x260A03, emissiveIntensity: 0.4 });
    const tomatoMat = new THREE.MeshStandardMaterial({ color: 0xC92A1E, roughness: 0.34, metalness: 0.05 });
    const pepperMat = new THREE.MeshStandardMaterial({ color: 0x2F7D32, roughness: 0.42, metalness: 0.04 });
    const onionMat  = new THREE.MeshStandardMaterial({ color: 0xE9D8B4, roughness: 0.52, metalness: 0.02 });

    // Broad forged iron skewer blade
    const rod = new THREE.Mesh(new THREE.BoxGeometry(0.085, 7.6, 0.03), steelMat);
    group.add(rod);

    // Ornate Oriental Brass Handle & Finial Pommel at bottom
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.25, 16), brassMat);
    collar.position.y = -3.05;
    group.add(collar);

    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 1.05, 16), brassMat);
    handle.position.y = -3.62;
    group.add(handle);

    const pommel = new THREE.Mesh(new THREE.SphereGeometry(0.21, 18, 18), brassMat);
    pommel.position.y = -4.22;
    group.add(pommel);

    // Sharp forged tip at top
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.45, 4), steelMat);
    tip.position.y = 4.0;
    group.add(tip);

    // Thread grilled Lamb Kebab cubes, charred Tomatoes, Peppers & Onions along skewer
    const layout = [
      { type: 'meat',   y:  2.55, s: [0.58, 0.46, 0.54] },
      { type: 'pepper', y:  1.95 },
      { type: 'meat',   y:  1.35, s: [0.64, 0.50, 0.58] },
      { type: 'tomato', y:  0.70 },
      { type: 'meat',   y:  0.02, s: [0.68, 0.52, 0.62] },
      { type: 'onion',  y: -0.62 },
      { type: 'meat',   y: -1.22, s: [0.64, 0.49, 0.58] },
      { type: 'tomato', y: -1.84 },
      { type: 'meat',   y: -2.42, s: [0.56, 0.44, 0.52] }
    ];

    layout.forEach((item, idx) => {
      let mesh;
      if (item.type === 'meat') {
        const geo = createMeatChunkGeo(item.s[0], item.s[1], item.s[2], isLowEnd ? 1 : 2, 0.16);
        mesh = new THREE.Mesh(geo, idx % 2 === 0 ? lambMat : charMat);
        mesh.rotation.set(idx * 0.4, idx * 1.1, idx * 0.25);
      } else if (item.type === 'tomato') {
        mesh = new THREE.Mesh(new THREE.SphereGeometry(0.36, 16, 14), tomatoMat);
        mesh.scale.set(1.05, 0.85, 1.05);
      } else if (item.type === 'pepper') {
        mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.48, 0.22, 12), pepperMat);
        mesh.rotation.set(0.25, idx, 0.15);
      } else {
        mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.18, 16), onionMat);
        mesh.rotation.set(-0.2, 0, 0.18);
      }
      mesh.position.y = item.y;
      group.add(mesh);
    });

    // Slight heroic diagonal tilt
    group.rotation.z = -0.34;
    return group;
  }

  /* ========================================================================
     1. HERO FULL-SCREEN 3D SCENE (Kebab Skewer + Fire/Embers + Rising Smoke)
     ======================================================================== */
  const heroCtrl = {
    scrollProgress: 0,
    mouseX: 0,
    mouseY: 0,
    ready: false
  };

  function initHeroScene() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas || typeof THREE === 'undefined') return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !isLowEnd, powerPreference: 'high-performance' });
    } catch (e) {
      return; // Graceful fallback if WebGL is unavailable
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0.2, isMobile ? 10.6 : 8.8);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isLowEnd ? 1.25 : 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    // Cinematic Royal Oriental Lighting
    const ambient = new THREE.AmbientLight(0x2E2448, 1.3);
    scene.add(ambient);

    const goldKey = new THREE.DirectionalLight(0xFFE3A3, 2.2);
    goldKey.position.set(4.5, 6, 6);
    scene.add(goldKey);

    const emberLight = new THREE.PointLight(0xFF4D12, 5.2, 18, 1.6);
    emberLight.position.set(0.8, -3.2, 2.2);
    scene.add(emberLight);

    const rimTeal = new THREE.PointLight(0x29C4C8, 1.6, 16);
    rimTeal.position.set(-5.5, 3.2, -2);
    scene.add(rimTeal);

    // Master Skewer Pivot (positioned to balance typography on desktop & center-right on mobile)
    const pivot = new THREE.Group();
    const baseOffsetX = isMobile ? 0.55 : 2.35;
    pivot.position.set(baseOffsetX, 0.1, 0);
    scene.add(pivot);

    const skewer = buildKebabSkewerGroup();
    skewer.scale.setScalar(isMobile ? 0.72 : 0.88);
    pivot.add(skewer);

    // --- FLICKERING FIRE & GLOWING EMBERS PARTICLE SYSTEM ---
    const emberCount = prefersReduced ? 45 : (isLowEnd ? 95 : 260);
    const emberPos = new Float32Array(emberCount * 3);
    const emberCol = new Float32Array(emberCount * 3);
    const emberSpeed = new Float32Array(emberCount);
    const emberPhase = new Float32Array(emberCount);

    const palette = [
      new THREE.Color(0xFFDD77),
      new THREE.Color(0xFF7B24),
      new THREE.Color(0xE83A12),
      new THREE.Color(0xFFB338)
    ];

    for (let i = 0; i < emberCount; i++) {
      emberPos[i * 3]     = baseOffsetX + (Math.random() - 0.5) * 6.5;
      emberPos[i * 3 + 1] = -4.5 + Math.random() * 9.5;
      emberPos[i * 3 + 2] = -2.2 + (Math.random() - 0.5) * 3.6;
      const c = palette[i % palette.length];
      emberCol[i * 3] = c.r; emberCol[i * 3 + 1] = c.g; emberCol[i * 3 + 2] = c.b;
      emberSpeed[i] = 0.008 + Math.random() * 0.022;
      emberPhase[i] = Math.random() * Math.PI * 2;
    }

    const emberGeo = new THREE.BufferGeometry();
    emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
    emberGeo.setAttribute('color', new THREE.BufferAttribute(emberCol, 3));

    const emberSprite = createRadialSprite('rgba(255,248,200,1)', 'rgba(255,112,28,0.85)', 'rgba(232,58,18,0)');
    const emberMat = new THREE.PointsMaterial({
      size: isMobile ? 0.24 : 0.28,
      map: emberSprite,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const embers = new THREE.Points(emberGeo, emberMat);
    scene.add(embers);

    // --- RISING VOLUMETRIC-STYLE SMOKE PLUMES ---
    const smokeCount = prefersReduced ? 6 : (isLowEnd ? 12 : 24);
    const smokeSprite = createRadialSprite('rgba(220,200,185,0.22)', 'rgba(130,105,95,0.10)', 'rgba(20,16,28,0)');
    const smokeParticles = [];
    for (let i = 0; i < smokeCount; i++) {
      const mat = new THREE.SpriteMaterial({
        map: smokeSprite,
        transparent: true,
        opacity: 0.14 + Math.random() * 0.14,
        depthWrite: false
      });
      const sp = new THREE.Sprite(mat);
      sp.position.set(
        baseOffsetX + (Math.random() - 0.5) * 4.2,
        -3.8 + Math.random() * 8.2,
        -2.6 - Math.random() * 2
      );
      const sc = 2.4 + Math.random() * 2.8;
      sp.scale.set(sc, sc, 1);
      sp.userData = { speedY: 0.005 + Math.random() * 0.009, drift: (Math.random() - 0.5) * 0.005, baseOp: mat.opacity };
      scene.add(sp);
      smokeParticles.push(sp);
    }

    // Glowing Fire Bed Aura behind bottom of skewer
    const fireGlowTex = createRadialSprite('rgba(255,168,52,0.55)', 'rgba(232,68,20,0.26)', 'rgba(12,10,20,0)');
    const fireGlow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: fireGlowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false
    }));
    fireGlow.position.set(baseOffsetX, -2.5, -2.1);
    fireGlow.scale.set(7.5, 6.2, 1);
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

    // Resize Handler
    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Animation Loop (60fps, paused cleanly when tab hidden)
    const clock = new THREE.Clock();
    let animRunning = true;
    document.addEventListener('visibilitychange', () => { animRunning = !document.hidden; });

    function animate() {
      requestAnimationFrame(animate);
      if (!animRunning) return;

      const t = clock.getElapsedTime();
      const sp = heroCtrl.scrollProgress; // 0 (Hero) -> 1 (past Menu)

      // Smoothly transition skewer across sections as user scrolls!
      const dirSign = document.documentElement.dir === 'rtl' ? -1 : 1;
      const targetX = (isMobile ? 0.55 : 2.35 * dirSign) - sp * (isMobile ? 1.1 : 4.2 * dirSign);
      const targetY = 0.1 - sp * 1.6 + Math.sin(t * 1.4) * 0.12;
      const targetZ = -sp * 2.2;

      pivot.position.x += (targetX - pivot.position.x) * 0.08;
      pivot.position.y += (targetY - pivot.position.y) * 0.08;
      pivot.position.z += (targetZ - pivot.position.z) * 0.08;

      // Subtle parallax tilt + continuous hero rotation
      const parallaxX = heroCtrl.mouseY * 0.24;
      const parallaxY = heroCtrl.mouseX * 0.36;
      pivot.rotation.x += (parallaxX - pivot.rotation.x) * 0.07;
      pivot.rotation.y += (parallaxY - pivot.rotation.y) * 0.07;

      if (!prefersReduced) {
        skewer.rotation.y = t * 0.62 + sp * Math.PI * 2.2;
        skewer.rotation.z = -0.34 + sp * 0.68;
      }

      // Fade hero 3D softly once deep in page so lower sections stay crisp
      const fadeAlpha = Math.max(0.14, 1 - sp * 1.15);
      canvas.style.opacity = String(fadeAlpha.toFixed(2));

      // Flicker fire light & glow
      if (!prefersReduced) {
        emberLight.intensity = 4.8 + Math.sin(t * 9.5) * 0.75 + Math.cos(t * 15.2) * 0.45;
        fireGlow.scale.x = 7.4 + Math.sin(t * 4.2) * 0.45;
        fireGlow.scale.y = 6.1 + Math.cos(t * 5.3) * 0.35;

        // Rise & swirl embers
        const arr = emberGeo.attributes.position.array;
        for (let i = 0; i < emberCount; i++) {
          arr[i * 3 + 1] += emberSpeed[i];
          arr[i * 3] += Math.sin(t * 1.8 + emberPhase[i]) * 0.005;
          if (arr[i * 3 + 1] > 5.0) {
            arr[i * 3 + 1] = -4.5;
            arr[i * 3] = pivot.position.x + (Math.random() - 0.5) * 5.5;
          }
        }
        emberGeo.attributes.position.needsUpdate = true;

        // Drift rising smoke
        for (const s of smokeParticles) {
          s.position.y += s.userData.speedY;
          s.position.x += s.userData.drift + Math.sin(t * 0.6 + s.position.y) * 0.003;
          if (s.position.y > 4.6) {
            s.position.y = -3.8;
            s.position.x = pivot.position.x + (Math.random() - 0.5) * 3.8;
          }
        }
      }

      renderer.render(scene, camera);
    }

    heroCtrl.ready = true;
    animate();
  }

  /* ========================================================================
     2. SIGNATURE DISH 3D SHOWCASE (Interactive Rotating Platter / Skewer)
     ======================================================================== */
  let showcaseApi = null;

  function initShowcaseScene() {
    const wrap = document.getElementById('showcaseCanvasWrap');
    const canvas = document.getElementById('showcaseCanvas');
    if (!wrap || !canvas || typeof THREE === 'undefined') return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !isLowEnd });
    } catch (e) { return; }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, wrap.clientWidth / (wrap.clientHeight || 340), 0.1, 60);
    camera.position.set(0, 2.7, 6.2);
    camera.lookAt(0, 0.2, 0);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isLowEnd ? 1.25 : 2));
    renderer.setSize(wrap.clientWidth, wrap.clientHeight || 340);

    scene.add(new THREE.AmbientLight(0x3B2D52, 1.4));
    const keyLight = new THREE.DirectionalLight(0xFFE7B3, 2.4);
    keyLight.position.set(4, 7, 5);
    scene.add(keyLight);

    const accentSpot = new THREE.PointLight(0xE84A1A, 4.2, 14);
    accentSpot.position.set(-2.5, 2.2, 2.5);
    scene.add(accentSpot);

    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // Ornate Hammered Brass Royal Platter Base (shared across all 4 signature models)
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xD9A438, metalness: 0.86, roughness: 0.28 });
    const innerBrass = new THREE.MeshStandardMaterial({ color: 0x9C6B16, metalness: 0.78, roughness: 0.36 });

    const plateRim = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.14, 16, 48), brassMat);
    plateRim.rotation.x = Math.PI / 2;
    plateRim.position.y = -0.35;
    stageGroup.add(plateRim);

    const plateDisk = new THREE.Mesh(new THREE.CylinderGeometry(2.22, 1.95, 0.16, 40), innerBrass);
    plateDisk.position.y = -0.44;
    stageGroup.add(plateDisk);

    // Parsley bed accent
    const herbMat = new THREE.MeshStandardMaterial({ color: 0x266B2A, roughness: 0.85 });
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const leaf = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), herbMat);
      leaf.scale.set(1.2, 0.35, 1.2);
      leaf.position.set(Math.cos(a) * 1.45, -0.3, Math.sin(a) * 1.45);
      stageGroup.add(leaf);
    }

    // Dynamic Food Container swapped cleanly when user switches Signature Dish
    const dishSlot = new THREE.Group();
    stageGroup.add(dishSlot);

    function buildSignatureFood(type) {
      while (dishSlot.children.length) dishSlot.remove(dishSlot.children[0]);

      const lambMat  = new THREE.MeshStandardMaterial({ color: 0x622411, roughness: 0.65, emissive: 0x220802, emissiveIntensity: 0.35 });
      const tarbMat  = new THREE.MeshStandardMaterial({ color: 0xC98426, roughness: 0.42, metalness: 0.12, emissive: 0x2B1402, emissiveIntensity: 0.35 });
      const koftaMat = new THREE.MeshStandardMaterial({ color: 0x702B16, roughness: 0.68, emissive: 0x1E0702, emissiveIntensity: 0.3 });
      const tahiniMat = new THREE.MeshStandardMaterial({ color: 0xF3E6C8, roughness: 0.38 });
      const bowlMat   = new THREE.MeshStandardMaterial({ color: 0x1D284E, roughness: 0.3, metalness: 0.3 });

      if (type === 'kebab') {
        const sk = buildKebabSkewerGroup();
        sk.scale.setScalar(0.56);
        sk.rotation.set(0, 0, Math.PI / 2 - 0.18);
        sk.position.set(0, 0.58, 0);
        dishSlot.add(sk);
      } else if (type === 'tarb') {
        // 6 Golden Crackling Tarb Rolls arranged radially + center lime
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          const roll = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.95, 8, 16), tarbMat);
          roll.rotation.set(Math.PI / 2, 0, a + 0.3);
          roll.position.set(Math.cos(a) * 0.95, 0.06 + (i % 2) * 0.12, Math.sin(a) * 0.95);
          dishSlot.add(roll);
        }
        const lime = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 14), new THREE.MeshStandardMaterial({ color: 0x84CC16, roughness: 0.45 }));
        lime.position.set(0, 0.1, 0);
        dishSlot.add(lime);
      } else if (type === 'kofta') {
        // 4 Broad-Skewer Ribbed Kofta Cylinders + Tahini Dip Bowl
        for (let i = 0; i < 4; i++) {
          const k = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 2.5, 16), koftaMat);
          k.rotation.z = Math.PI / 2;
          k.position.set(-0.15, 0.02 + (i > 1 ? 0.34 : 0), (i - 1.5) * 0.58);
          dishSlot.add(k);
        }
        const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.38, 0.42, 20), bowlMat);
        bowl.position.set(1.1, -0.08, 0.85);
        dishSlot.add(bowl);
        const dip = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.06, 20), tahiniMat);
        dip.position.set(1.1, 0.13, 0.85);
        dishSlot.add(dip);
      } else {
        // Royal Mixed Brass Platter (Kebabs + Kofta + Tarb + Central Tahini Bowl)
        const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.44, 0.45, 22), bowlMat);
        bowl.position.set(0, -0.08, 0);
        dishSlot.add(bowl);
        const dip = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.05, 22), tahiniMat);
        dip.position.set(0, 0.14, 0);
        dishSlot.add(dip);

        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          let m;
          if (i % 2 === 0) {
            m = new THREE.Mesh(createMeatChunkGeo(0.36, 0.28, 0.34, 1, 0.15), lambMat);
          } else {
            m = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.65, 6, 12), tarbMat);
            m.rotation.set(Math.PI / 2, 0, a);
          }
          m.position.set(Math.cos(a) * 1.25, 0.02, Math.sin(a) * 1.25);
          dishSlot.add(m);
        }
      }
    }

    buildSignatureFood('kebab');

    // Interactive Drag-to-Rotate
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

    const clock = new THREE.Clock();
    function animateShowcase() {
      requestAnimationFrame(animateShowcase);
      const t = clock.getElapsedTime();
      if (!isDragging && !prefersReduced) {
        stageGroup.rotation.y += 0.008 + velY;
        velY *= 0.94;
        dishSlot.position.y = Math.sin(t * 1.8) * 0.06;
      }
      renderer.render(scene, camera);
    }
    animateShowcase();

    showcaseApi = {
      setDish(modelType, hexColor) {
        buildSignatureFood(modelType);
        if (hexColor) accentSpot.color.set(hexColor);
        stageGroup.rotation.y += 0.9; // lively spin transition
      }
    };
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeroScene();
    initShowcaseScene();
  });

  global.AlaaScene = {
    setScrollProgress(p) { heroCtrl.scrollProgress = Math.max(0, Math.min(1, p)); },
    setShowcaseDish(modelType, hexColor) {
      if (showcaseApi) showcaseApi.setDish(modelType, hexColor);
    }
  };
})(window);
