(function () {
  const root = document.getElementById("towerVaultRoot");
  const stage = document.getElementById("buildingStage");
  const canvas = document.getElementById("buildingCanvas");
  if (!root || !stage || !canvas || typeof THREE === "undefined") return;

  if (typeof window.__cleanupBuildingVault === "function") {
    window.__cleanupBuildingVault();
  }

  // ========================================================
  // 1. TOWER & PHOTO CONFIG (WITH NEON GLOW ASSIGNMENTS)
  // ========================================================
  const FLOOR_HEIGHT = 4.6;
  const TOTAL_FLOORS = 3;
  const FLATS_PER_FLOOR = 2;
  const GLOW_PALETTE = ["pink", "blue", "purple", "gold"];
  const GLOW_HEX = {
    pink: 0xff2e88,
    blue: 0x00e5ff,
    purple: 0xc084fc,
    gold: 0xf5b942
  };
  const FLAT_PASSWORDS = {
    "flat-101": "merijaan",
    "flat-102": "areeba",
    "flat-201": "saeed",
    "flat-202": "14may",
    "flat-301": "forever",
    "flat-302": "junnuuu"
  };

  const FLAT_PHOTOS = {
    "flat-101": [
      { src: "assets/images/1.jpg", title: "Meri Jaan ✨", date: "Flat 101", glow: "pink" },
      { src: "assets/images/2.jpg", title: "Midnight Blue", date: "Flat 101", glow: "blue" },
      { src: "assets/images/3.jpg", title: "Royal Purple", date: "Flat 101", glow: "purple" },
      { src: "assets/images/4.jpg", title: "Golden Hour", date: "Flat 101", glow: "gold" }
    ],
    "flat-102": [
      { src: "assets/images/5.jpg", title: "Sweet Smile", date: "Flat 102", glow: "gold" },
      { src: "assets/images/6.jpg", title: "Neon Nights", date: "Flat 102", glow: "blue" }
    ]
  };

  const FLATS = [];
  const FLOOR_LABELS = {
    1: "Floor 1 • Ground Wing",
    2: "Floor 2 • Sky Lounge",
    3: "Floor 3 • Penthouse"
  };

  for (let f = 1; f <= TOTAL_FLOORS; f++) {
    for (let slot = 0; slot < FLATS_PER_FLOOR; slot++) {
      const num = `${f}0${slot + 1}`;
      const id = `flat-${num}`;
      const defaultGlow = GLOW_PALETTE[(f + slot) % GLOW_PALETTE.length];
      FLATS.push({
        id,
        num,
        floor: f,
        x: slot === 0 ? -2.4 : 1.5,
        glow: defaultGlow,
        color: GLOW_HEX[defaultGlow],
        name: `Suite ${num}`,
        photos:
          FLAT_PHOTOS[id] ||
          [1, 2, 3, 4].map((n) => ({
            src: `assets/images/${n}.jpg`,
            title: `Memory #${n}`,
            date: `Flat ${num}`,
            glow: GLOW_PALETTE[(n - 1) % GLOW_PALETTE.length]
          }))
      });
    }
  }

  // ========================================================
  // 2. DOM REFERENCES
  // ========================================================
  const statusPill = document.getElementById("towerStatusPill");
  const floorRail = document.getElementById("floorHudRail");
  const flatDoorsRow = document.getElementById("flatDoorsRow");
  const flatDockHint = document.getElementById("flatDockHint");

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

  let currentFloor = 1;
  let pendingFlat = null;
  let activeFlat = null;
  let activePhotos = [];
  let currentLbIndex = 0;
  let activeGlowMode = "mix";
  let pulseEnabled = true;

  // ========================================================
  // 3. THREE.JS 3D TOWER SCENE
  // ========================================================
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x06030f, 0.026);

  const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 140);
  camera.position.set(0.9, 3.0, 14.5);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  scene.add(new THREE.AmbientLight(0xe0d4ff, 0.8));
  const dirLight = new THREE.DirectionalLight(0xffffff, 0.85);
  dirLight.position.set(7, 24, 14);
  scene.add(dirLight);

  const buildingGroup = new THREE.Group();
  scene.add(buildingGroup);

  const slabMat = new THREE.MeshStandardMaterial({ color: 0x171229, roughness: 0.35, metalness: 0.65 });
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x110b21, roughness: 0.52, metalness: 0.42 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.14,
    roughness: 0.08,
    metalness: 0.25
  });

  const clickableDoors = [];
  const doorRigMap = new Map();

  for (let f = 1; f <= TOTAL_FLOORS; f++) {
    const y = (f - 1) * FLOOR_HEIGHT;
    const accent = GLOW_HEX[GLOW_PALETTE[(f - 1) % GLOW_PALETTE.length]];

    const slab = new THREE.Mesh(new THREE.BoxGeometry(9.5, 0.38, 4.7), slabMat);
    slab.position.set(-0.4, y - 0.19, 0.15);
    buildingGroup.add(slab);

    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(9.58, 0.09, 0.12),
      new THREE.MeshBasicMaterial({ color: accent })
    );
    trim.position.set(-0.4, y - 0.06, 2.52);
    buildingGroup.add(trim);

    const backWall = new THREE.Mesh(new THREE.BoxGeometry(9.3, FLOOR_HEIGHT, 0.32), wallMat);
    backWall.position.set(-0.4, y + FLOOR_HEIGHT / 2, -2.0);
    buildingGroup.add(backWall);

    const railGlass = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.86, 0.06), glassMat);
    railGlass.position.set(-0.55, y + 0.44, 2.38);
    buildingGroup.add(railGlass);
  }

  FLATS.forEach((flat) => {
    const y = (flat.floor - 1) * FLOOR_HEIGHT;
    const group = new THREE.Group();
    group.position.set(flat.x, y, -1.82);

    const pivot = new THREE.Group();
    pivot.position.set(-0.86, 0, 0.06);

    const panel = new THREE.Mesh(
      new THREE.BoxGeometry(1.72, 2.92, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x1e1433, roughness: 0.3, metalness: 0.7 })
    );
    panel.position.set(0.86, 1.46, 0);
    panel.userData.flatId = flat.id;
    pivot.add(panel);

    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.07, 0.16),
      new THREE.MeshBasicMaterial({ color: flat.color })
    );
    strip.position.set(0.86, 1.52, 0.02);
    strip.userData.flatId = flat.id;
    pivot.add(strip);

    group.add(pivot);
    buildingGroup.add(group);
    clickableDoors.push(panel, strip);
    doorRigMap.set(flat.id, { pivot, targetAngle: 0 });
  });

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

  function renderFlatPhotos(flat) {
    if (!photoGrid) return;
    activeFlat = flat;
    activePhotos = Array.isArray(flat.photos) ? flat.photos : [];
    photoGrid.innerHTML = "";

    if (roomHeading) roomHeading.textContent = `Flat ${flat.num} • ${flat.name}`;
    if (roomSubInfo) {
      roomSubInfo.textContent = `🟢 Unlocked • ${activePhotos.length} Neon Photos`;
    }

    activePhotos.forEach((photo, idx) => {
      const card = document.createElement("article");
      card.className = "glow-photo-card";
      card.setAttribute("data-glow", resolveCardGlow(photo, idx));
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.innerHTML = `
        <div class="glow-photo-inner">
          <div class="glow-photo-frame">
            <img src="${photo.src}" alt="${photo.title}" loading="lazy" />
          </div>
          <div class="glow-photo-caption">
            <h3>${photo.title}</h3>
            <span>${photo.date}</span>
          </div>
        </div>
      `;

      const img = card.querySelector("img");
      if (img) {
        img.addEventListener("error", () => card.remove());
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
  // 5. MODAL, LOCK & LIGHTBOX
  // ========================================================
  function openFlatModal(flat) {
    pendingFlat = flat;
    if (modalBadge) modalBadge.textContent = `FLAT ${flat.num} • ${flat.glow.toUpperCase()} VAULT`;
    if (modalTitle) modalTitle.textContent = `Unlock ${flat.name}`;
    if (modalDesc) modalDesc.textContent = "Password daalo aur glowing memories room kholo 🔐";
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
    if (lbDate) lbDate.textContent = item.date;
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
    if (statusPill) statusPill.textContent = FLOOR_LABELS[currentFloor] || `Floor ${currentFloor}`;
    floorRail?.querySelectorAll(".floor-btn").forEach((btn) => {
      const f = Number(btn.getAttribute("data-floor"));
      btn.classList.toggle("active", f === currentFloor);
    });
    if (flatDockHint) {
      flatDockHint.textContent = `Floor ${currentFloor} • Tap a Flat Door to unlock glowing photos`;
    }
    if (flatDoorsRow) {
      flatDoorsRow.innerHTML = "";
      FLATS.filter((fl) => fl.floor === currentFloor).forEach((flat) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "flat-door-chip";
        btn.style.borderColor = `#${flat.color.toString(16).padStart(6, "0")}`;
        btn.innerHTML = `
          <div class="flat-chip-left">
            <strong>Flat ${flat.num} • ${flat.name}</strong>
            <small>${flat.photos.length} photos • ${flat.glow.toUpperCase()} Glow</small>
          </div>
          <span class="flat-chip-lock">🔐</span>
        `;
        btn.addEventListener("click", () => openFlatModal(flat));
        flatDoorsRow.appendChild(btn);
      });
    }
  }

  // ========================================================
  // 6. EVENTS & LOOP
  // ========================================================
  const onFloorRailClick = (e) => {
    const btn = e.target.closest?.(".floor-btn");
    if (!btn) return;
    currentFloor = Number(btn.getAttribute("data-floor")) || 1;
    updateFloorUI();
  };

  const onUnlockSubmit = (e) => {
    e.preventDefault();
    if (!pendingFlat || !passInput) return;
    const expected = (FLAT_PASSWORDS[pendingFlat.id] || "merijaan").toLowerCase();
    const entered = passInput.value.trim().toLowerCase();
    if (entered === expected) {
      const rig = doorRigMap.get(pendingFlat.id);
      if (rig) rig.targetAngle = -Math.PI * 0.56;
      const targetFlat = pendingFlat;
      closeFlatModal();
      renderFlatPhotos(targetFlat);
    } else {
      if (passMsg) passMsg.textContent = "Galat password mera baccha 🔒";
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

  floorRail?.addEventListener("click", onFloorRailClick);
  passCloseBtn?.addEventListener("click", closeFlatModal);
  unlockForm?.addEventListener("submit", onUnlockSubmit);
  passEyeBtn?.addEventListener("click", onEyeClick);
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

  function animate() {
    const dt = Math.min(clock.getDelta(), 0.05);
    doorRigMap.forEach((rig) => {
      rig.pivot.rotation.y += (rig.targetAngle - rig.pivot.rotation.y) * Math.min(1, dt * 7);
    });
    const targetY = (currentFloor - 1) * FLOOR_HEIGHT + 2.1;
    camera.position.y += (targetY + 0.8 - camera.position.y) * Math.min(1, dt * 4);
    camera.lookAt(0, targetY, -0.5);
    renderer.render(scene, camera);
    rafId = requestAnimationFrame(animate);
  }

  updateFloorUI();
  animate();

  window.__cleanupBuildingVault = () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener("resize", resize);
    document.removeEventListener("keydown", onKeyDown);
    floorRail?.removeEventListener("click", onFloorRailClick);
    passCloseBtn?.removeEventListener("click", closeFlatModal);
    unlockForm?.removeEventListener("submit", onUnlockSubmit);
    passEyeBtn?.removeEventListener("click", onEyeClick);
    pulseBtn?.removeEventListener("click", onPulseClick);
    exitFlatBtn?.removeEventListener("click", exitFlatRoom);
    canvas.removeEventListener("click", onCanvasClick);
    glowHandlers.forEach(({ btn, handler }) => btn.removeEventListener("click", handler));
    renderer.dispose();
  };
})();