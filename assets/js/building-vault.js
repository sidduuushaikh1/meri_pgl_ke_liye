(function () {
  const root = document.getElementById("towerVaultRoot");
  const stage = document.getElementById("buildingStage");
  const canvas = document.getElementById("buildingCanvas");
  if (!root || !stage || !canvas || typeof THREE === "undefined") return;

  if (typeof window.__cleanupBuildingVault === "function") {
    window.__cleanupBuildingVault();
  }

  // ========================================================
  // 1. 5-FLOOR TOWER CONFIG, PASSWORDS & PHOTO MAPPING
  // ========================================================
  const FLOOR_HEIGHT = 4.6;
  const TOTAL_FLOORS = 5;
  const ACTIVE_FLAT_FLOORS = 3;
  const FLATS_PER_FLOOR = 2;
  const GLOW_PALETTE = ["pink", "blue", "purple", "gold"];
  const GLOW_HEX = {
    pink: 0xff2e88,
    blue: 0x00e5ff,
    purple: 0xc084fc,
    gold: 0xf5b942
  };

  const FLOOR_PASSWORDS = {
    1: "merijaan",
    2: "saeed",
    3: "forever"
  };

  const CUSTOM_PHOTO_META = {
    "flat-101": {
      "1.jpg": { title: "14 May Ki Shuruat ✨", date: "14 May 2023", glow: "pink" },
      "2.jpg": { title: "Pehli Nazar 💖", date: "14 May 2023", glow: "gold" },
      "3.jpg": { title: "Meri Jaan Ki Hansi 🌸", date: "May 2023", glow: "blue" },
      "4.jpg": { title: "Late Night Vibes 🌙", date: "June 2023", glow: "purple" },
      "5.jpg": { title: "Pure Sukoon 🤍", date: "July 2023", glow: "pink" },
      "6.jpg": { title: "Fav Frame #06", date: "Aug 2023", glow: "gold" },
      "7.jpg": { title: "Chhoti Si Baatein", date: "Sep 2023", glow: "blue" },
      "8.jpg": { title: "Golden Glow ✨", date: "Oct 2023", glow: "gold" },
      "9.jpg": { title: "Tumhara Saath", date: "Nov 2023", glow: "purple" },
      "10.jpg": { title: "Chapter 1 Complete ❤️", date: "Dec 2023", glow: "pink" }
    },
    "flat-102": {
      "11.jpg": { title: "New Year Us 🎆", date: "01 Jan 2024", glow: "blue" },
      "12.jpg": { title: "Soft Morning", date: "Feb 2024", glow: "gold" },
      "13.jpg": { title: "Neon Evening", date: "Mar 2024", glow: "purple" },
      "14.jpg": { title: "One Year Close 🌷", date: "Apr 2024", glow: "pink" },
      "15.jpg": { title: "First Anniversary 💖", date: "14 May 2024", glow: "gold" },
      "16.jpg": { title: "Rainy Day Call 🌧️", date: "Jul 2024", glow: "blue" },
      "17.jpg": { title: "Mera Baccha", date: "Sep 2024", glow: "purple" },
      "18.jpg": { title: "Always Yours", date: "Dec 2024", glow: "pink" }
    },
    "flat-201": {
      "19.jpg": { title: "Sky Lounge Frame", date: "Jan 2025", glow: "purple" },
      "20.jpg": { title: "Sunset Promise 🌅", date: "Feb 2025", glow: "gold" },
      "21.jpg": { title: "Blue Hour", date: "Mar 2025", glow: "blue" },
      "22.jpg": { title: "Two Years Strong 💍", date: "14 May 2025", glow: "pink" },
      "23.jpg": { title: "Coffee & Talks", date: "Aug 2025", glow: "gold" },
      "24.jpg": { title: "Starlit Note", date: "Oct 2025", glow: "purple" },
      "25.jpg": { title: "Winter Warmth", date: "Dec 2025", glow: "blue" }
    },
    "flat-202": {
      "26.jpg": { title: "2026 Entry ✨", date: "Jan 2026", glow: "gold" },
      "27.jpg": { title: "Heartbeats", date: "Feb 2026", glow: "pink" },
      "28.jpg": { title: "Cyber Glow", date: "Mar 2026", glow: "blue" },
      "29.jpg": { title: "Violet Dreams", date: "Apr 2026", glow: "purple" },
      "30.jpg": { title: "3rd Anniversary 💖", date: "14 May 2026", glow: "gold" },
      "31.jpg": { title: "Best Memory", date: "Jul 2026", glow: "pink" },
      "32.jpg": { title: "Quiet Moments", date: "Sep 2026", glow: "blue" },
      "33.jpg": { title: "Still Choosing You", date: "Nov 2026", glow: "purple" }
    },
    "flat-301": {
      "34.jpg": { title: "Penthouse View 🏙️", date: "Dreams", glow: "purple" },
      "35.jpg": { title: "Golden Horizon", date: "Future Plan", glow: "gold" },
      "36.jpg": { title: "Home Together 🏡", date: "Forever", glow: "pink" },
      "37.jpg": { title: "Ocean Breeze", date: "Travel Goal", glow: "blue" },
      "38.jpg": { title: "Unbreakable Bond", date: "Always", glow: "gold" }
    },
    "flat-302": {
      "39.jpg": { title: "Crown Frame 👑", date: "Areeba & Saeed", glow: "gold" },
      "40.jpg": { title: "Midnight Promise", date: "14 May • Forever", glow: "pink" },
      "41.jpg": { title: "Neon Infinity", date: "Vault #41", glow: "blue" },
      "42.jpg": { title: "End Credits ❤️", date: "Written In Stars", glow: "purple" }
    }
  };

  const FLAT_FILE_MAP = {
    "flat-101": { folder: "assets/images/flat-101/", files: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg", "7.jpg", "8.jpg", "9.jpg", "10.jpg"] },
    "flat-102": { folder: "assets/images/flat-102/", files: ["11.jpg", "12.jpg", "13.jpg", "14.jpg", "15.jpg", "16.jpg", "17.jpg", "18.jpg"] },
    "flat-201": { folder: "assets/images/flat-201/", files: ["19.jpg", "20.jpg", "21.jpg", "22.jpg", "23.jpg", "24.jpg", "25.jpg"] },
    "flat-202": { folder: "assets/images/flat-202/", files: ["26.jpg", "27.jpg", "28.jpg", "29.jpg", "30.jpg", "31.jpg", "32.jpg", "33.jpg"] },
    "flat-301": { folder: "assets/images/flat-301/", files: ["34.jpg", "35.jpg", "36.jpg", "37.jpg", "38.jpg"] },
    "flat-302": { folder: "assets/images/flat-302/", files: ["39.jpg", "40.jpg", "41.jpg", "42.jpg"] }
  };

  const sessionUploadedPhotos = new Map();
  const createdObjectUrls = [];

  function getAllFlatPhotos(flat) {
    const cfg = FLAT_FILE_MAP[flat.id];
    const metaMap = CUSTOM_PHOTO_META[flat.id] || {};
    const base = (cfg?.files || []).map((fileName, idx) => {
      const cleanName = fileName.replace(/\.[^.]+$/, "");
      const meta = metaMap[fileName] || {};
      return {
        src: `${cfg.folder}${fileName}`,
        title: meta.title || `Memory #${cleanName}`,
        date: meta.date || `Floor ${flat.floor}`,
        glow: meta.glow || GLOW_PALETTE[idx % GLOW_PALETTE.length]
      };
    });
    const uploaded = sessionUploadedPhotos.get(flat.id) || [];
    return [...base, ...uploaded];
  }

  const FLATS = [];
  const FLOOR_LABELS = {
    1: "Floor 1",
    2: "Floor 2",
    3: "Floor 3",
    4: "Floor 4",
    5: "Floor 5 🎾"
  };

  for (let f = 1; f <= ACTIVE_FLAT_FLOORS; f++) {
    for (let slot = 0; slot < FLATS_PER_FLOOR; slot++) {
      const num = `${f}0${slot + 1}`;
      const id = `flat-${num}`;
      const defaultGlow = GLOW_PALETTE[(f + slot) % GLOW_PALETTE.length];
      FLATS.push({
        id,
        num,
        floor: f,
        slot,
        x: slot === 0 ? -2.9 : 2.1,
        glow: defaultGlow,
        color: GLOW_HEX[defaultGlow]
      });
    }
  }

  // ========================================================
  // 2. DOM REFERENCES & UP/DOWN FLOOR ARROW RAIL
  // ========================================================
  const statusPill = document.getElementById("towerStatusPill");
  const floorRail = document.getElementById("floorHudRail");
  const flatDoorsRow = document.getElementById("flatDoorsRow");
  const flatDockHint = document.getElementById("flatDockHint");

  let upBtn = document.getElementById("floorUpBtn");
  let downBtn = document.getElementById("floorDownBtn");

  function ensureArrowRail() {
    if (!floorRail) return;
    if (!upBtn) {
      upBtn = document.createElement("button");
      upBtn.type = "button";
      upBtn.id = "floorUpBtn";
      upBtn.className = "floor-arrow-btn";
      upBtn.setAttribute("aria-label", "Floor Up");
      upBtn.textContent = "▲";
    }
    if (!downBtn) {
      downBtn = document.createElement("button");
      downBtn.type = "button";
      downBtn.id = "floorDownBtn";
      downBtn.className = "floor-arrow-btn";
      downBtn.setAttribute("aria-label", "Floor Down");
      downBtn.textContent = "▼";
    }
    floorRail.querySelectorAll(".floor-rail-label, .floor-btn").forEach((el) => el.remove());
    if (!floorRail.contains(upBtn)) floorRail.appendChild(upBtn);
    if (!floorRail.contains(downBtn)) floorRail.appendChild(downBtn);
  }
  ensureArrowRail();

  const passModal = document.getElementById("flatPassModal");
  const passCard = document.getElementById("flatPassCard");
  const passCloseBtn = document.getElementById("flatPassCloseBtn");
  const modalBadge = document.getElementById("modalFlatBadge");
  const modalTitle = document.getElementById("modalFlatTitle");
  const modalDesc = document.getElementById("modalFlatDesc");
  const unlockForm = document.getElementById("flatUnlockForm");
  const passInput = document.getElementById("flatPassInput");
  const passEyeBtn = document.getElementById("flatPassEyeBtn");
  const passMsg = document.getElementById("flatPassMsg");

  const roomOverlay = document.getElementById("flatRoomOverlay");
  const roomHeading = document.getElementById("roomHeading");
  const roomSubInfo = document.getElementById("roomSubInfo");
  const roomControls = roomOverlay?.querySelector(".room-head-controls");
  const photoGrid = document.getElementById("darkPhotoGrid");
  const glowModeBtns = document.querySelectorAll("[data-glow-mode]");
  const pulseBtn = document.getElementById("roomPulseBtn");
  const exitFlatBtn = document.getElementById("exitFlatBtn");

  const lightbox = document.getElementById("darkLightbox");
  const lbImg = document.getElementById("lbImg");
  const lbTitle = document.getElementById("lbTitle");
  const lbDate = document.getElementById("lbDate");
  const lbPrevBtn = document.getElementById("lbPrevBtn");
  const lbNextBtn = document.getElementById("lbNextBtn");
  const lbCloseBtn = document.getElementById("lbCloseBtn");

  let uploadInput = document.getElementById("flatUploadInput");
  if (roomControls && exitFlatBtn && !uploadInput) {
    const uploadLabel = document.createElement("label");
    uploadLabel.className = "glow-mode-btn";
    uploadLabel.style.cursor = "pointer";
    uploadLabel.textContent = "➕ Add Photos";
    uploadInput = document.createElement("input");
    uploadInput.type = "file";
    uploadInput.id = "flatUploadInput";
    uploadInput.accept = "image/*";
    uploadInput.multiple = true;
    uploadInput.hidden = true;
    uploadLabel.appendChild(uploadInput);
    roomControls.insertBefore(uploadLabel, exitFlatBtn);
  }

  let currentFloor = 1;
  let pendingFlat = null;
  let activeFlat = null;
  let activePhotos = [];
  let currentLbIndex = 0;
  let activeGlowMode = "mix";
  let pulseEnabled = true;
  let celebrateTimer = 0;

  // ========================================================
  // 3. THREE.JS 5-FLOOR TOWER + MIX NEON DECORATION (NO ROTATION)
  // ========================================================
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x06030f, 0.015);

  const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 220);
  camera.position.set(2.4, 4.2, 26.2);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x05030b, 0);

  scene.add(new THREE.AmbientLight(0xd8c8ff, 1.0));
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.05);
  keyLight.position.set(14, 34, 20);
  scene.add(keyLight);

  const neonLightLeft = new THREE.PointLight(0x00e5ff, 1.8, 44);
  neonLightLeft.position.set(-9, 9, 11);
  scene.add(neonLightLeft);

  const neonLightRight = new THREE.PointLight(0xff2e88, 1.7, 44);
  neonLightRight.position.set(11, 16, 10);
  scene.add(neonLightRight);

  const neonLightMid = new THREE.PointLight(0xc084fc, 1.5, 42);
  neonLightMid.position.set(0, 12, 12);
  scene.add(neonLightMid);

  const neonLightRoof = new THREE.PointLight(0xf5b942, 1.5, 36);
  neonLightRoof.position.set(0, 26, 8);
  scene.add(neonLightRoof);

  const buildingGroup = new THREE.Group();
  buildingGroup.rotation.set(0, 0, 0);
  scene.add(buildingGroup);

  const slabMat = new THREE.MeshStandardMaterial({ color: 0x1c1436, roughness: 0.35, metalness: 0.62 });
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x120b24, roughness: 0.55, metalness: 0.35 });
  const pillarMat = new THREE.MeshStandardMaterial({ color: 0x2b1d4f, roughness: 0.28, metalness: 0.72 });
  const stepMat = new THREE.MeshStandardMaterial({ color: 0x3b2d63, roughness: 0.38, metalness: 0.58 });
  const railMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
  const glassMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.14 });

  const towerHeight = TOTAL_FLOORS * FLOOR_HEIGHT;
  const neonStrips = [];

  const cornerColors = [0x00e5ff, 0xff2e88, 0xc084fc, 0xf5b942];
  let cIdx = 0;
  [-6.2, 5.4].forEach((px) => {
    [-2.4, 3.1].forEach((pz) => {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.48, towerHeight + 0.6, 0.48), pillarMat);
      col.position.set(px, towerHeight / 2 - 0.2, pz);
      buildingGroup.add(col);

      const stripMat = new THREE.MeshBasicMaterial({
        color: cornerColors[cIdx % cornerColors.length],
        transparent: true,
        opacity: 0.92
      });
      const vStrip = new THREE.Mesh(new THREE.BoxGeometry(0.09, towerHeight + 0.5, 0.09), stripMat);
      vStrip.position.set(px + (px < 0 ? -0.25 : 0.25), towerHeight / 2 - 0.2, pz + (pz > 0 ? 0.25 : -0.25));
      buildingGroup.add(vStrip);
      neonStrips.push({ mat: stripMat, phase: cIdx * 1.1 });
      cIdx += 1;
    });
  });

  const SPIRAL_CENTER_X = 7.45;
  const SPIRAL_CENTER_Z = 0.55;
  const SPIRAL_RADIUS = 1.15;
  const SPIRAL_ENTRY_ANGLE = Math.PI;

  const spiralPole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.26, towerHeight + 0.9, 18),
    pillarMat
  );
  spiralPole.position.set(SPIRAL_CENTER_X, towerHeight / 2, SPIRAL_CENTER_Z);
  buildingGroup.add(spiralPole);

  for (let f = 1; f <= TOTAL_FLOORS; f++) {
    const y = (f - 1) * FLOOR_HEIGHT;
    const accentA = GLOW_HEX[GLOW_PALETTE[(f - 1) % GLOW_PALETTE.length]];
    const accentB = GLOW_HEX[GLOW_PALETTE[(f + 1) % GLOW_PALETTE.length]];

    const slab = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.42, 5.9), slabMat);
    slab.position.set(-0.4, y - 0.21, 0.35);
    buildingGroup.add(slab);

    const frontLeftMat = new THREE.MeshBasicMaterial({ color: accentA, transparent: true, opacity: 0.95 });
    const frontLeft = new THREE.Mesh(new THREE.BoxGeometry(6.14, 0.1, 0.14), frontLeftMat);
    frontLeft.position.set(-3.47, y - 0.04, 3.32);
    buildingGroup.add(frontLeft);
    neonStrips.push({ mat: frontLeftMat, phase: f * 0.8 });

    const frontRightMat = new THREE.MeshBasicMaterial({ color: accentB, transparent: true, opacity: 0.95 });
    const frontRight = new THREE.Mesh(new THREE.BoxGeometry(6.14, 0.1, 0.14), frontRightMat);
    frontRight.position.set(2.67, y - 0.04, 3.32);
    buildingGroup.add(frontRight);
    neonStrips.push({ mat: frontRightMat, phase: f * 0.8 + 1.5 });

    const leftEdgeMat = new THREE.MeshBasicMaterial({ color: accentB, transparent: true, opacity: 0.88 });
    const leftEdge = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.09, 5.96), leftEdgeMat);
    leftEdge.position.set(-6.52, y - 0.04, 0.35);
    buildingGroup.add(leftEdge);
    neonStrips.push({ mat: leftEdgeMat, phase: f * 0.6 + 0.5 });

    const rightEdgeMat = new THREE.MeshBasicMaterial({ color: accentA, transparent: true, opacity: 0.88 });
    const rightEdge = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.09, 5.96), rightEdgeMat);
    rightEdge.position.set(5.72, y - 0.04, 0.35);
    buildingGroup.add(rightEdge);
    neonStrips.push({ mat: rightEdgeMat, phase: f * 0.6 + 2.0 });

    if (f <= ACTIVE_FLAT_FLOORS) {
      const backWall = new THREE.Mesh(new THREE.BoxGeometry(11.6, FLOOR_HEIGHT, 0.34), wallMat);
      backWall.position.set(-0.4, y + FLOOR_HEIGHT / 2, -2.35);
      buildingGroup.add(backWall);

      const ceilBarMat = new THREE.MeshBasicMaterial({ color: accentB, transparent: true, opacity: 0.7 });
      const ceilBar = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.06, 0.08), ceilBarMat);
      ceilBar.position.set(-0.4, y + FLOOR_HEIGHT - 0.55, -2.14);
      buildingGroup.add(ceilBar);
      neonStrips.push({ mat: ceilBarMat, phase: f * 1.2 });
    }

    const railGlass = new THREE.Mesh(new THREE.BoxGeometry(11.2, 0.85, 0.07), glassMat);
    railGlass.position.set(-0.4, y + 0.45, 3.2);
    buildingGroup.add(railGlass);

    const bridge = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.2, 1.3), slabMat);
    bridge.position.set(5.95, y, SPIRAL_CENTER_Z);
    buildingGroup.add(bridge);

    if (f < TOTAL_FLOORS) {
      const stepsPerFloor = 18;
      for (let s = 0; s < stepsPerFloor; s++) {
        const frac = (s + 0.5) / stepsPerFloor;
        const angle = SPIRAL_ENTRY_ANGLE + frac * Math.PI * 2;
        const stepY = y + frac * FLOOR_HEIGHT;

        const stepPivot = new THREE.Group();
        stepPivot.position.set(SPIRAL_CENTER_X, stepY, SPIRAL_CENTER_Z);
        stepPivot.rotation.y = -angle;

        const tread = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.14, 0.52), stepMat);
        tread.position.set(0.82, 0, 0);
        stepPivot.add(tread);

        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.82, 6), railMat);
        post.position.set(1.52, 0.42, 0);
        stepPivot.add(post);

        const knobMat = new THREE.MeshBasicMaterial({
          color: GLOW_HEX[GLOW_PALETTE[s % GLOW_PALETTE.length]]
        });
        const knob = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), knobMat);
        knob.position.set(1.52, 0.85, 0);
        stepPivot.add(knob);

        buildingGroup.add(stepPivot);
      }
    }
  }

  const roofY = TOTAL_FLOORS * FLOOR_HEIGHT;
  const tennisGroup = new THREE.Group();
  tennisGroup.position.set(-0.4, roofY, 0.35);

  const courtSurface = new THREE.Mesh(
    new THREE.BoxGeometry(11.4, 0.16, 5.2),
    new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.65, metalness: 0.1 })
  );
  courtSurface.position.y = 0.08;
  tennisGroup.add(courtSurface);

  const lineMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const outerLine = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.04, 4.4), lineMat);
  outerLine.position.y = 0.17;
  tennisGroup.add(outerLine);

  const courtInner = new THREE.Mesh(
    new THREE.BoxGeometry(10.3, 0.05, 4.1),
    new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.7 })
  );
  courtInner.position.y = 0.18;
  tennisGroup.add(courtInner);

  const centerLine = new THREE.Mesh(new THREE.BoxGeometry(10.3, 0.05, 0.08), lineMat);
  centerLine.position.y = 0.19;
  tennisGroup.add(centerLine);

  const netMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.95, 4.5),
    new THREE.MeshBasicMaterial({ color: 0xe2e8f0, wireframe: true })
  );
  netMesh.position.y = 0.62;
  tennisGroup.add(netMesh);

  [-2.35, 2.35].forEach((nz) => {
    const post = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 1.15, 10),
      new THREE.MeshStandardMaterial({ color: 0xf5b942, metalness: 0.7, roughness: 0.3 })
    );
    post.position.set(0, 0.65, nz);
    tennisGroup.add(post);
  });

  [
    [-5.5, -2.35, 0x00e5ff],
    [5.5, -2.35, 0xff2e88],
    [-5.5, 2.35, 0xc084fc],
    [5.5, 2.35, 0xf5b942]
  ].forEach(([fx, fz, hex], idx) => {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 2.2, 8), pillarMat);
    pole.position.set(fx, 1.1, fz);
    tennisGroup.add(pole);

    const bulbMat = new THREE.MeshBasicMaterial({ color: hex, transparent: true, opacity: 0.95 });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), bulbMat);
    bulb.position.set(fx, 2.25, fz);
    tennisGroup.add(bulb);
    neonStrips.push({ mat: bulbMat, phase: idx * 1.4 });
  });

  buildingGroup.add(tennisGroup);

  const clickableDoors = [];
  const doorRigMap = new Map();

  FLATS.forEach((flat) => {
    const y = (flat.floor - 1) * FLOOR_HEIGHT;
    const group = new THREE.Group();
    group.position.set(flat.x, y, -2.05);

    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(2.05, 3.12, 0.16),
      new THREE.MeshBasicMaterial({ color: flat.color, wireframe: true })
    );
    frame.position.set(0, 1.56, 0);
    group.add(frame);

    const pivot = new THREE.Group();
    pivot.position.set(-0.92, 0, 0.06);

    const panel = new THREE.Mesh(
      new THREE.BoxGeometry(1.84, 2.94, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x241740, roughness: 0.28, metalness: 0.68 })
    );
    panel.position.set(0.92, 1.47, 0);
    panel.userData.flatId = flat.id;
    pivot.add(panel);

    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(1.48, 0.08, 0.18),
      new THREE.MeshBasicMaterial({ color: flat.color })
    );
    strip.position.set(0.92, 1.55, 0.02);
    strip.userData.flatId = flat.id;
    pivot.add(strip);

    group.add(pivot);
    buildingGroup.add(group);
    clickableDoors.push(panel, strip);
    doorRigMap.set(flat.id, { pivot, targetAngle: 0 });
  });

  // Realistic Articulated 3D Character
  const characterGroup = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xd99b72, roughness: 0.52, metalness: 0.05 });
  const jacketMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.25 });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0xff2e88, roughness: 0.35, metalness: 0.2 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.65 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 });

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.88, 16), jacketMat);
  torso.position.y = 1.05;
  characterGroup.add(torso);

  const sash = new THREE.Mesh(new THREE.CylinderGeometry(0.305, 0.305, 0.14, 16), accentMat);
  sash.position.y = 1.38;
  characterGroup.add(sash);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.18, 12), skinMat);
  neck.position.y = 1.55;
  characterGroup.add(neck);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 20, 20), skinMat);
  head.position.y = 1.82;
  characterGroup.add(head);

  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.295, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.58),
    new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.7 })
  );
  hair.position.set(0, 1.86, -0.02);
  characterGroup.add(hair);

  const leftLegPivot = new THREE.Group();
  leftLegPivot.position.set(-0.14, 0.62, 0);
  const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.62, 0.18), pantsMat);
  leftLeg.position.y = -0.31;
  const leftShoe = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.11, 0.28), shoeMat);
  leftShoe.position.set(0, -0.58, 0.05);
  leftLegPivot.add(leftLeg, leftShoe);
  characterGroup.add(leftLegPivot);

  const rightLegPivot = new THREE.Group();
  rightLegPivot.position.set(0.14, 0.62, 0);
  const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.62, 0.18), pantsMat);
  rightLeg.position.y = -0.31;
  const rightShoe = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.11, 0.28), shoeMat);
  rightShoe.position.set(0, -0.58, 0.05);
  rightLegPivot.add(rightLeg, rightShoe);
  characterGroup.add(rightLegPivot);

  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.37, 1.42, 0);
  const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.56, 0.14), jacketMat);
  leftArm.position.y = -0.26;
  const leftHand = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), skinMat);
  leftHand.position.y = -0.56;
  leftArmPivot.add(leftArm, leftHand);
  characterGroup.add(leftArmPivot);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.37, 1.42, 0);
  const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.56, 0.14), jacketMat);
  rightArm.position.y = -0.26;
  const rightHand = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), skinMat);
  rightHand.position.y = -0.56;
  rightArmPivot.add(rightArm, rightHand);
  characterGroup.add(rightArmPivot);

  characterGroup.position.set(4.5, 0.22, 2.5);
  buildingGroup.add(characterGroup);

  // ========================================================
  // 4. NEON GLOW PHOTO RENDERING
  // ========================================================
  function resolveCardGlow(photo, index) {
    if (activeGlowMode !== "mix") return activeGlowMode;
    return photo.glow || GLOW_PALETTE[index % GLOW_PALETTE.length];
  }

  function applyGlowModes() {
    if (!photoGrid) return;
    photoGrid.querySelectorAll(".glow-photo-card").forEach((card, idx) => {
      const item = activePhotos[idx];
      card.setAttribute("data-glow", resolveCardGlow(item || {}, idx));
    });
  }

  function renderPhotoCards(flat) {
    if (!photoGrid) return;
    activeFlat = flat;
    activePhotos = getAllFlatPhotos(flat);
    photoGrid.innerHTML = "";

    const cfg = FLAT_FILE_MAP[flat.id];
    const folderText = cfg ? cfg.folder : `assets/images/${flat.id}/`;
    let brokenCount = 0;

    if (roomHeading) roomHeading.textContent = `Door ${flat.slot + 1}`;
    if (roomSubInfo) roomSubInfo.textContent = `🟢 Unlocked (${folderText})`;

    activePhotos.forEach((photo, idx) => {
      const card = document.createElement("article");
      card.className = "glow-photo-card";
      card.setAttribute("data-glow", resolveCardGlow(photo, idx));
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.innerHTML = `
        <div class="glow-photo-inner">
          <div class="glow-photo-frame">
            <img src="${photo.src}" alt="${photo.title}" />
          </div>
          <div class="glow-photo-caption">
            <h3>${photo.title}</h3>
            <span>${photo.date}</span>
          </div>
        </div>
      `;

      const img = card.querySelector("img");
      const frame = card.querySelector(".glow-photo-frame");
      if (img && frame) {
        img.addEventListener("error", () => {
          brokenCount += 1;
          frame.innerHTML = `<div style="padding:16px;color:#fda4af;font-size:0.8rem;text-align:center;display:flex;align-items:center;justify-content:center;height:100%;">Missing:<br>${photo.src}</div>`;
          if (roomSubInfo) roomSubInfo.textContent = `⚠️ ${brokenCount}/${activePhotos.length} missing`;
        });
      }

      card.addEventListener("click", () => openLightbox(idx));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(idx);
        }
      });

      photoGrid.appendChild(card);
    });

    if (roomOverlay) {
      roomOverlay.classList.remove("hidden");
      roomOverlay.scrollTop = 0;
    }
  }

  // ========================================================
  // 5. FLOOR-WISE MODAL, LOCK & LIGHTBOX
  // ========================================================
  function openFlatModal(flat) {
    pendingFlat = flat;
    if (modalBadge) modalBadge.textContent = `FLOOR ${flat.floor}`;
    if (modalTitle) modalTitle.textContent = `Floor ${flat.floor} Lock`;
    if (modalDesc) modalDesc.textContent = "Password daalo 🔐";
    if (passMsg) passMsg.textContent = "";
    if (passInput) {
      passInput.value = "";
      passInput.type = "password";
    }
    if (passEyeBtn) passEyeBtn.textContent = "👁️";
    if (passModal) {
      passModal.classList.remove("hidden");
      passModal.setAttribute("aria-hidden", "false");
      passInput?.focus();
    }
  }

  function closeFlatModal() {
    pendingFlat = null;
    if (passModal) {
      passModal.classList.add("hidden");
      passModal.setAttribute("aria-hidden", "true");
    }
  }

  function exitFlatRoom() {
    closeLightbox();
    if (roomOverlay) roomOverlay.classList.add("hidden");
    if (photoGrid) photoGrid.innerHTML = "";
    if (activeFlat) {
      const rig = doorRigMap.get(activeFlat.id);
      if (rig) rig.targetAngle = 0;
    }
    activeFlat = null;
    activePhotos = [];
  }

  function openLightbox(idx) {
    if (!activePhotos.length || !lightbox) return;
    currentLbIndex = (idx + activePhotos.length) % activePhotos.length;
    const item = activePhotos[currentLbIndex];
    if (lbImg) lbImg.src = item.src;
    if (lbTitle) lbTitle.textContent = item.title;
    if (lbDate) lbDate.textContent = `${item.date} (${currentLbIndex + 1}/${activePhotos.length})`;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    if (lbImg) lbImg.src = "";
  }

  function updateFloorUI() {
    ensureArrowRail();
    if (statusPill) statusPill.textContent = FLOOR_LABELS[currentFloor] || `Floor ${currentFloor}`;
    if (upBtn) upBtn.disabled = currentFloor >= TOTAL_FLOORS;
    if (downBtn) downBtn.disabled = currentFloor <= 1;

    if (flatDoorsRow) {
      flatDoorsRow.innerHTML = "";
      if (flatDockHint) flatDockHint.textContent = FLOOR_LABELS[currentFloor];
      if (currentFloor > ACTIVE_FLAT_FLOORS) return;

      FLATS.filter((fl) => fl.floor === currentFloor).forEach((flat) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "flat-door-chip";
        btn.style.borderColor = `#${flat.color.toString(16).padStart(6, "0")}`;
        btn.innerHTML = `
          <div class="flat-chip-left">
            <strong>Door ${flat.slot + 1}</strong>
          </div>
          <span class="flat-chip-lock">🔐</span>
        `;
        btn.addEventListener("click", () => openFlatModal(flat));
        flatDoorsRow.appendChild(btn);
      });
    }
  }

  function setTowerFloor(floorNum) {
    const clamped = Math.max(1, Math.min(TOTAL_FLOORS, Number(floorNum) || 1));
    if (clamped === currentFloor) return;
    currentFloor = clamped;
    updateFloorUI();
  }

  function stepTowerFloor(delta) {
    setTowerFloor(currentFloor + delta);
  }

  window.setTowerFloor = setTowerFloor;
  window.stepTowerFloor = stepTowerFloor;

  // ========================================================
  // 6. EVENTS & FIXED-BUILDING ANIMATION LOOP
  // ========================================================
  function lerpAngleShortest(current, target, factor) {
    let diff = ((target - current + Math.PI) % (Math.PI * 2)) - Math.PI;
    if (diff < -Math.PI) diff += Math.PI * 2;
    return current + diff * factor;
  }

  const onUpClick = () => stepTowerFloor(1);
  const onDownClick = () => stepTowerFloor(-1);

  const onWheel = (e) => {
    if (!roomOverlay?.classList.contains("hidden")) return;
    if (Math.abs(e.deltaY) < 25) return;
    stepTowerFloor(e.deltaY > 0 ? 1 : -1);
  };

  const onUnlockSubmit = (e) => {
    e.preventDefault();
    if (!pendingFlat || !passInput) return;
    const expected = (FLOOR_PASSWORDS[pendingFlat.floor] || "merijaan").toLowerCase();
    const entered = passInput.value.trim().toLowerCase();
    if (entered === expected) {
      const rig = doorRigMap.get(pendingFlat.id);
      if (rig) rig.targetAngle = -Math.PI * 0.56;
      celebrateTimer = 2.0;
      const targetFlat = pendingFlat;
      closeFlatModal();
      renderPhotoCards(targetFlat);
    } else {
      if (passMsg) passMsg.textContent = "Galat password 🔒";
      passCard?.classList.remove("door-shake");
      void passCard?.offsetWidth;
      passCard?.classList.add("door-shake");
      passInput.value = "";
      passInput.focus();
    }
  };

  const onEyeClick = () => {
    if (!passInput) return;
    const isPass = passInput.type === "password";
    passInput.type = isPass ? "text" : "password";
    if (passEyeBtn) passEyeBtn.textContent = isPass ? "🙈" : "👁️";
  };

  const onUploadChange = (e) => {
    if (!activeFlat) return;
    const files = [...(e.target.files || [])];
    if (!files.length) return;
    const existing = sessionUploadedPhotos.get(activeFlat.id) || [];
    const added = files.map((file, i) => {
      const url = URL.createObjectURL(file);
      createdObjectUrls.push(url);
      return {
        src: url,
        title: file.name.replace(/\.[^.]+$/, ""),
        date: `Floor ${activeFlat.floor}`,
        glow: GLOW_PALETTE[(existing.length + i) % GLOW_PALETTE.length]
      };
    });
    sessionUploadedPhotos.set(activeFlat.id, [...existing, ...added]);
    renderPhotoCards(activeFlat);
    updateFloorUI();
    uploadInput.value = "";
  };

  const onPulseClick = () => {
    pulseEnabled = !pulseEnabled;
    photoGrid?.classList.toggle("pulse-off", !pulseEnabled);
    if (pulseBtn) {
      pulseBtn.classList.toggle("active", pulseEnabled);
      pulseBtn.textContent = pulseEnabled ? "💫 Pulse: ON" : "💫 Pulse: OFF";
    }
  };

  const glowHandlers = [];
  glowModeBtns.forEach((btn) => {
    const handler = () => {
      activeGlowMode = btn.getAttribute("data-glow-mode") || "mix";
      glowModeBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      applyGlowModes();
    };
    btn.addEventListener("click", handler);
    glowHandlers.push({ btn, handler });
  });

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const onCanvasClick = (e) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(clickableDoors, false);
    if (hits.length > 0) {
      const flat = FLATS.find((f) => f.id === hits[0].object.userData.flatId);
      if (flat) openFlatModal(flat);
    }
  };

  const onKeyDown = (e) => {
    if (!lightbox?.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(currentLbIndex - 1);
    if (e.key === "ArrowRight") openLightbox(currentLbIndex + 1);
  };

  upBtn?.addEventListener("click", onUpClick);
  downBtn?.addEventListener("click", onDownClick);
  stage.addEventListener("wheel", onWheel, { passive: true });
  passCloseBtn?.addEventListener("click", closeFlatModal);
  unlockForm?.addEventListener("submit", onUnlockSubmit);
  passEyeBtn?.addEventListener("click", onEyeClick);
  uploadInput?.addEventListener("change", onUploadChange);
  pulseBtn?.addEventListener("click", onPulseClick);
  exitFlatBtn?.addEventListener("click", exitFlatRoom);
  canvas.addEventListener("click", onCanvasClick);
  lbPrevBtn?.addEventListener("click", () => openLightbox(currentLbIndex - 1));
  lbNextBtn?.addEventListener("click", () => openLightbox(currentLbIndex + 1));
  lbCloseBtn?.addEventListener("click", closeLightbox);
  document.addEventListener("keydown", onKeyDown);

  function resize() {
    const w = stage.clientWidth || window.innerWidth;
    const h = stage.clientHeight || 560;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  resize();
  window.addEventListener("resize", resize);

  const clock = new THREE.Clock();
  let rafId = 0;
  let charX = 4.5;
  let charY = 0.22;
  let charZ = 2.5;
  let walkPhase = 0;
  const walkSpeed = 3.8;

  function buildWaypoints(fromFloor, toFloor) {
    if (fromFloor === toFloor) {
      return [{ x: 4.5, y: (toFloor - 1) * FLOOR_HEIGHT + 0.22, z: 2.5 }];
    }
    const pts = [];
    const entryX = SPIRAL_CENTER_X + Math.cos(SPIRAL_ENTRY_ANGLE) * SPIRAL_RADIUS;
    const entryZ = SPIRAL_CENTER_Z + Math.sin(SPIRAL_ENTRY_ANGLE) * SPIRAL_RADIUS;
    const fromY = (fromFloor - 1) * FLOOR_HEIGHT + 0.22;
    const toY = (toFloor - 1) * FLOOR_HEIGHT + 0.22;

    pts.push({ x: 5.5, y: fromY, z: SPIRAL_CENTER_Z });
    pts.push({ x: entryX, y: fromY, z: entryZ });

    const dir = toFloor > fromFloor ? 1 : -1;
    const floorSpan = Math.abs(toFloor - fromFloor);
    const totalSamples = floorSpan * 18;
    for (let i = 1; i <= totalSamples; i++) {
      const frac = i / totalSamples;
      const y = THREE.MathUtils.lerp(fromY, toY, frac);
      const angle = SPIRAL_ENTRY_ANGLE + dir * frac * floorSpan * Math.PI * 2;
      pts.push({
        x: SPIRAL_CENTER_X + Math.cos(angle) * SPIRAL_RADIUS,
        y,
        z: SPIRAL_CENTER_Z + Math.sin(angle) * SPIRAL_RADIUS
      });
    }

    pts.push({ x: 5.5, y: toY, z: SPIRAL_CENTER_Z });
    pts.push({ x: 4.5, y: toY, z: 2.5 });
    return pts;
  }

  let activeWaypoints = [];
  let trackedFloor = 1;

  function animate() {
    rafId = requestAnimationFrame(animate);
    try {
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      buildingGroup.rotation.set(0, 0, 0);

      for (let i = 0; i < neonStrips.length; i++) {
        const s = neonStrips[i];
        s.mat.opacity = 0.68 + 0.3 * (0.5 + 0.5 * Math.sin(elapsed * 2.2 + s.phase));
      }
      neonLightLeft.intensity = 1.5 + Math.sin(elapsed * 1.4) * 0.35;
      neonLightRight.intensity = 1.45 + Math.sin(elapsed * 1.6 + 1.5) * 0.35;
      neonLightMid.intensity = 1.25 + Math.sin(elapsed * 1.2 + 3.0) * 0.3;

      doorRigMap.forEach((rig) => {
        rig.pivot.rotation.y += (rig.targetAngle - rig.pivot.rotation.y) * Math.min(1, dt * 7);
      });

      const targetCamY = (currentFloor - 1) * FLOOR_HEIGHT + 3.2;
      camera.position.y += (targetCamY - camera.position.y) * Math.min(1, dt * 3.5);
      camera.lookAt(0.5, (currentFloor - 1) * FLOOR_HEIGHT + 2.0, 0.2);

      if (currentFloor !== trackedFloor) {
        activeWaypoints = buildWaypoints(trackedFloor, currentFloor);
        trackedFloor = currentFloor;
      }

      let moving = false;
      let desiredYaw = 0;

      if (activeWaypoints.length > 0) {
        const wp = activeWaypoints[0];
        const dx = wp.x - charX;
        const dy = wp.y - charY;
        const dz = wp.z - charZ;
        const dist = Math.hypot(dx, dy, dz);

        if (dist < 0.1) {
          charX = wp.x;
          charY = wp.y;
          charZ = wp.z;
          activeWaypoints.shift();
        } else {
          moving = true;
          const stepDist = Math.min(dist, walkSpeed * dt);
          charX += (dx / dist) * stepDist;
          charY += (dy / dist) * stepDist;
          charZ += (dz / dist) * stepDist;
          desiredYaw = Math.atan2(dx, dz);
        }
      }

      characterGroup.position.set(charX, charY + (moving ? Math.abs(Math.sin(walkPhase)) * 0.04 : 0), charZ);

      if (celebrateTimer > 0) {
        celebrateTimer = Math.max(0, celebrateTimer - dt);
        characterGroup.rotation.y = lerpAngleShortest(characterGroup.rotation.y, 0, Math.min(1, dt * 8));
        rightArmPivot.rotation.z = -1.15 + Math.sin(walkPhase * 1.4) * 0.18;
        rightArmPivot.rotation.x = 0;
        leftArmPivot.rotation.z = 0.25;
        leftArmPivot.rotation.x = 0;
        leftLegPivot.rotation.x = 0;
        rightLegPivot.rotation.x = 0;
      } else if (moving) {
        walkPhase += dt * 10;
        characterGroup.rotation.y = lerpAngleShortest(characterGroup.rotation.y, desiredYaw, Math.min(1, dt * 10));
        const stride = Math.sin(walkPhase) * 0.55;
        leftLegPivot.rotation.x = stride;
        rightLegPivot.rotation.x = -stride;
        leftArmPivot.rotation.x = -stride * 0.7;
        rightArmPivot.rotation.x = stride * 0.7;
        leftArmPivot.rotation.z = 0.1;
        rightArmPivot.rotation.z = -0.1;
      } else {
        characterGroup.rotation.y = lerpAngleShortest(characterGroup.rotation.y, 0, Math.min(1, dt * 6));
        leftLegPivot.rotation.x = 0;
        rightLegPivot.rotation.x = 0;
        leftArmPivot.rotation.x = 0;
        rightArmPivot.rotation.x = 0;
        rightArmPivot.rotation.z = -0.08;
        leftArmPivot.rotation.z = 0.08;
      }

      renderer.render(scene, camera);
    } catch (_) {}
  }

  updateFloorUI();
  animate();

  window.__cleanupBuildingVault = () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener("resize", resize);
    document.removeEventListener("keydown", onKeyDown);
    upBtn?.removeEventListener("click", onUpClick);
    downBtn?.removeEventListener("click", onDownClick);
    stage.removeEventListener("wheel", onWheel);
    passCloseBtn?.removeEventListener("click", closeFlatModal);
    unlockForm?.removeEventListener("submit", onUnlockSubmit);
    passEyeBtn?.removeEventListener("click", onEyeClick);
    uploadInput?.removeEventListener("change", onUploadChange);
    pulseBtn?.removeEventListener("click", onPulseClick);
    exitFlatBtn?.removeEventListener("click", exitFlatRoom);
    canvas.removeEventListener("click", onCanvasClick);
    glowHandlers.forEach(({ btn, handler }) => btn.removeEventListener("click", handler));
    createdObjectUrls.forEach((u) => URL.revokeObjectURL(u));
    renderer.dispose();
  };
})();