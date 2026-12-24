(function () {
  const SPECIAL_STARS = [
    { rx: 0.14, ry: 0.28, title: "05 May 2023 • 5:50 PM", text: "Woh pehla sitara jab hamari dosti shuru hui — meri life ka sabse lucky din, mera baccha ❤️" },
    { rx: 0.27, ry: 0.56, title: "14 May 2023 • 11:34 AM", text: "Is din dil ki baat boli aur tum meri duniya ban gayi — best decision ever, meri jaan 💍" },
    { rx: 0.36, ry: 0.24, title: "Tumhari Smile ✨", text: "Mera betu, chaand bhi thoda jealous hota hoga jab tum itna pyaara muskurati ho 😊" },
    { rx: 0.48, ry: 0.46, title: "Mera Sukoon", text: "Din bhar ki saari thakaan sirf tumse 5 minute baat karke gayab ho jaati hai 🤍" },
    { rx: 0.58, ry: 0.22, title: "07 August 2009 🎂", text: "Jis din meri favourite insaan is duniya mein aayi — hamesha khush raho meri jaan!" },
    { rx: 0.70, ry: 0.38, title: "Late Night Baatein", text: "Raat ko jab sab so jaate hain, hamari chhoti-chhoti baatein sabse pyaari lagti hain 🌙" },
    { rx: 0.83, ry: 0.27, title: "Mera Baccha's Gussa", text: "Tum gussa hoti ho toh aur bhi zyada cute lagti ho — par manane mein mujhe maza aata hai 😉" },
    { rx: 0.19, ry: 0.76, title: "Team Us ❤️", text: "Chahe jitni bhi problems aayein, hum dono hamesha ek dusre ke saath khade rahenge." },
    { rx: 0.41, ry: 0.74, title: "Meri Har Dua", text: "Mera betu, Allah tumhe duniya ki saari khushiyan aur kamyabi de — yahi roz dua hai 🤲" },
    { rx: 0.62, ry: 0.68, title: "Future Trips ✈️", text: "Abhi humein saath mein bahut saare sunsets, barish aur lambi drives dekhni hain." },
    { rx: 0.78, ry: 0.66, title: "Always Chosen", text: "Har roz, har haal mein, bina soche main phir se sirf tumhe hi choose karunga meri jaan 💖" },
    { rx: 0.89, ry: 0.50, title: "Forever & Always ♾️", text: "Aasmaan ke sitare ginna mushkil hai, bilkul waise hi jaise mera pyaar tumhare liye ❤️" }
  ];

  const canvas = document.getElementById("nightSkyCanvas");
  const foundPill = document.getElementById("starsFoundPill");
  const wishBtn = document.getElementById("makeWishBtn");
  const randomBtn = document.getElementById("randomStarBtn");
  const noteTag = document.getElementById("starNoteTag");
  const noteTitle = document.getElementById("starNoteTitle");
  const noteText = document.getElementById("starNoteText");

  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = 800;
  let height = 430;
  const foundSet = new Set();
  let activeStarIdx = -1;

  // Background twinkling stars
  const bgStars = Array.from({ length: 130 }, () => ({
    rx: Math.random(),
    ry: Math.random(),
    r: Math.random() * 1.6 + 0.4,
    phase: Math.random() * Math.PI * 2,
    speed: Math.random() * 0.025 + 0.01
  }));

  let shootingStars = [];

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width || 800;
    height = rect.height || 430;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnShootingStar() {
    shootingStars.push({
      x: Math.random() * width * 0.65 + width * 0.05,
      y: Math.random() * height * 0.32 + 20,
      vx: 7 + Math.random() * 4,
      vy: 2.8 + Math.random() * 2,
      life: 1
    });
  }

  function selectStar(idx) {
    activeStarIdx = idx;
    foundSet.add(idx);
    const star = SPECIAL_STARS[idx];

    if (foundPill) foundPill.textContent = `Stars Found: ${foundSet.size} / ${SPECIAL_STARS.length}`;
    if (noteTag) noteTag.textContent = `✨ Star #${idx + 1} Discovered`;
    if (noteTitle) noteTitle.textContent = star.title;
    if (noteText) noteText.textContent = star.text;

    if (foundSet.size === SPECIAL_STARS.length && typeof window.launchConfetti === "function") {
      window.launchConfetti();
    }
  }

  function handlePointer(e) {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    let closestIdx = -1;
    let minDist = 28;

    SPECIAL_STARS.forEach((s, idx) => {
      const sx = s.rx * width;
      const sy = s.ry * height;
      const d = Math.hypot(x - sx, y - sy);
      if (d < minDist) {
        minDist = d;
        closestIdx = idx;
      }
    });

    if (closestIdx !== -1) {
      selectStar(closestIdx);
    }
  }

  function draw(t) {
    // Stop loop cleanly if user navigated to another page via SPA switcher
    if (!document.body.contains(canvas)) return;

    ctx.clearRect(0, 0, width, height);

    // Subtle constellation lines between discovered stars
    ctx.strokeStyle = "rgba(232, 180, 160, 0.16)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i < SPECIAL_STARS.length - 1; i++) {
      const a = SPECIAL_STARS[i];
      const b = SPECIAL_STARS[i + 1];
      ctx.moveTo(a.rx * width, a.ry * height);
      ctx.lineTo(b.rx * width, b.ry * height);
    }
    ctx.stroke();

    // Background stars
    bgStars.forEach((s) => {
      s.phase += s.speed;
      const alpha = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));
      ctx.fillStyle = `rgba(255, 240, 245, ${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.rx * width, s.ry * height, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Special interactive stars
    SPECIAL_STARS.forEach((s, idx) => {
      const sx = s.rx * width;
      const sy = s.ry * height;
      const isFound = foundSet.has(idx);
      const isActive = idx === activeStarIdx;
      const pulse = 1 + 0.22 * Math.sin(t * 0.004 + idx);

      const glowR = (isActive ? 22 : 15) * pulse;
      const grad = ctx.createRadialGradient(sx, sy, 1, sx, sy, glowR);
      if (isActive) {
        grad.addColorStop(0, "rgba(255, 255, 255, 1)");
        grad.addColorStop(0.35, "rgba(242, 201, 138, 0.9)");
        grad.addColorStop(1, "rgba(214, 90, 122, 0)");
      } else if (isFound) {
        grad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
        grad.addColorStop(0.4, "rgba(232, 180, 160, 0.7)");
        grad.addColorStop(1, "rgba(232, 180, 160, 0)");
      } else {
        grad.addColorStop(0, "rgba(255, 244, 214, 1)");
        grad.addColorStop(0.4, "rgba(242, 201, 138, 0.65)");
        grad.addColorStop(1, "rgba(242, 201, 138, 0)");
      }

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(sx, sy, glowR, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(sx, sy, isActive ? 4.2 : 3.2, 0, Math.PI * 2);
      ctx.fill();
    });

    // Shooting stars
    shootingStars = shootingStars.filter((st) => st.life > 0);
    shootingStars.forEach((st) => {
      ctx.save();
      const grad = ctx.createLinearGradient(st.x, st.y, st.x - st.vx * 11, st.y - st.vy * 11);
      grad.addColorStop(0, `rgba(255, 245, 220, ${st.life})`);
      grad.addColorStop(1, "rgba(232, 180, 160, 0)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(st.x, st.y);
      ctx.lineTo(st.x - st.vx * 11, st.y - st.vy * 11);
      ctx.stroke();
      ctx.restore();

      st.x += st.vx;
      st.y += st.vy;
      st.life -= 0.022;
    });

    requestAnimationFrame(draw);
  }

  canvas.addEventListener("click", handlePointer);
  window.addEventListener("resize", resize);

  if (wishBtn) {
    wishBtn.addEventListener("click", () => {
      spawnShootingStar();
      setTimeout(spawnShootingStar, 260);
      if (noteTag) noteTag.textContent = "🌠 Shooting Star Spotted!";
      if (noteTitle) noteTitle.textContent = "Aankhein Band Karo, Mera Betu ✨";
      if (noteText) {
        noteText.textContent =
          "Apni dil ki sabse pyaari wish maang lo meri jaan — dua hai ki tumhari har wish poori ho ❤️";
      }
    });
  }

  if (randomBtn) {
    randomBtn.addEventListener("click", () => {
      const idx = Math.floor(Math.random() * SPECIAL_STARS.length);
      selectStar(idx);
    });
  }

  resize();
  requestAnimationFrame(draw);
})();