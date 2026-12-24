(function () {
  const WHEEL_MODES = {
    dates: {
      label: "🌹 Next Date Idea",
      items: [
        { short: "Coffee Date", full: "Cozy Coffee Date ☕", note: "Phone silent par aur sirf hum dono ki baatein!" },
        { short: "Sunset Walk", full: "Evening Sunset Walk 🌅", note: "Haath pakad kar bina jaldi ke lambi walk." },
        { short: "Ice Cream", full: "Late Night Ice Cream 🍦", note: "Favourite flavour aur sweet photos!" },
        { short: "Movie Night", full: "Movie Marathon 🎬", note: "Snacks + tumhari pasand ki romantic ya comedy movie." },
        { short: "Long Drive", full: "Music & Long Drive 🚗", note: "Hamari playlist full volume par aur khula raasta!" },
        { short: "Street Food", full: "Street Food Hunt 🥟", note: "Pani puri, momos, chai — sab saath try karenge!" },
        { short: "Photo Date", full: "Cute Photo Session 📸", note: "Matching outfits aur bahut saari candid memories." },
        { short: "Chai & Talk", full: "Tapri Chai Date 🫖", note: "Simple garam chai aur ghanto tak non-stop gup-shup." }
      ]
    },
    dares: {
      label: "😜 Cute Couple Dare",
      items: [
        { short: "Voice Note", full: "Send a 30s Sweet Voice Note 🎙️", note: "Abhi ke abhi pyaara sa voice note bhejo!" },
        { short: "3 Compliments", full: "Give 3 Genuine Compliments ✨", note: "Bina soche ek dusre ki 3 sabse pyaari baatein batao." },
        { short: "Cute Selfie", full: "Send a Funny/Cute Selfie 🤳", note: "No filter, no retakes — seedha send karo!" },
        { short: "Sing a Line", full: "Sing 2 Lines of a Song 🎶", note: "Hamari playlist ka koi bhi romantic song gao!" },
        { short: "Old Memory", full: "Share a Favourite Memory 💭", note: "Hamara koi aisa pal batao jo kabhi nahi bhoologe." },
        { short: "Nicknames", full: "Use Only Cute Nicknames 💖", note: "Agle 1 ghante tak asli naam nahi lena hai!" },
        { short: "100% Honesty", full: "Ask 1 Truth Question 🤫", note: "Ek dil ki baat poochho aur poori sachai se jawab do." },
        { short: "Future Plan", full: "Describe Our Dream Trip ✈️", note: "1 minute mein batao hum saath kahan aur kaise jayenge." }
      ]
    },
    food: {
      label: "🍕 Food Decision",
      items: [
        { short: "Pizza", full: "Cheesy Pizza Treat 🍕", note: "Extra cheese ke saath!" },
        { short: "Momos", full: "Steamed / Tandoori Momos 🥟", note: "Spicy chutney zaroori hai!" },
        { short: "Biryani", full: "Royal Biryani Feast 🍛", note: "Best comfort food ever!" },
        { short: "Burger", full: "Crispy Burger & Fries 🍔", note: "Cold coffee ke saath perfect combo." },
        { short: "Dessert", full: "Brownie / Waffle & Ice Cream 🧇", note: "Meetha toh banta hai Junnuuu!" },
        { short: "Chaat", full: "Pani Puri & Chaat Party 🌶️", note: "Dekhte hain kaun zyada teekha khata hai 😉" },
        { short: "Chinese", full: "Noodles & Manchurian 🍜", note: "Evening cravings ka best ilaaj!" },
        { short: "Cafe Snacks", full: "Sandwich & Cold Coffee 🥪", note: "Chill cafe vibe aur lambi baatein." }
      ]
    }
  };

  const SLICE_COLORS = [
    "#7c2344",
    "#3a1328",
    "#9c385a",
    "#4d1934",
    "#b84a6b",
    "#311022",
    "#8f2d52",
    "#5b1e3d"
  ];

  const canvas = document.getElementById("loveWheelCanvas");
  const spinBtn = document.getElementById("spinBtn");
  const spinMainBtn = document.getElementById("spinMainBtn");
  const modeBtns = document.querySelectorAll(".wheel-modes .filter-btn");
  const resultLabel = document.getElementById("wheelResultLabel");
  const resultText = document.getElementById("wheelResultText");
  const resultSub = document.getElementById("wheelResultSub");

  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let currentMode = "dates";
  let rotation = 0;
  let spinning = false;

  function drawWheel() {
    const items = WHEEL_MODES[currentMode].items;
    const count = items.length;
    const arc = (Math.PI * 2) / count;
    const size = canvas.width;
    const cx = size / 2;
    const cy = size / 2;
    const radius = size / 2 - 6;

    ctx.clearRect(0, 0, size, size);

    items.forEach((item, i) => {
      const startAngle = rotation + i * arc;
      const endAngle = startAngle + arc;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, startAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = SLICE_COLORS[i % SLICE_COLORS.length];
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "rgba(246, 211, 196, 0.35)";
      ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(startAngle + arc / 2);
      ctx.textAlign = "right";
      ctx.fillStyle = "#fff5f7";
      ctx.font = "600 13px sans-serif";
      ctx.fillText(item.short, radius - 18, 5);
      ctx.restore();
    });
  }

  function spinWheel() {
    if (spinning) return;
    spinning = true;
    if (spinBtn) spinBtn.disabled = true;
    if (spinMainBtn) spinMainBtn.disabled = true;

    const startRotation = rotation;
    const extraSpins = Math.PI * 2 * (5 + Math.floor(Math.random() * 3));
    const randomOffset = Math.random() * Math.PI * 2;
    const targetRotation = startRotation + extraSpins + randomOffset;
    const duration = 3800;
    const startTime = performance.now();

    function animate(now) {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Smooth ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3);
      rotation = startRotation + (targetRotation - startRotation) * eased;
      drawWheel();

      if (t < 1) {
        requestAnimationFrame(animate);
      } else {
        rotation = rotation % (Math.PI * 2);
        spinning = false;
        if (spinBtn) spinBtn.disabled = false;
        if (spinMainBtn) spinMainBtn.disabled = false;

        // Top pointer is at -PI/2 (270 deg)
        const items = WHEEL_MODES[currentMode].items;
        const arc = (Math.PI * 2) / items.length;
        const pointerAngle = (Math.PI * 1.5 - rotation + Math.PI * 4) % (Math.PI * 2);
        const winnerIndex = Math.floor(pointerAngle / arc) % items.length;
        const winner = items[winnerIndex];

        if (resultLabel) resultLabel.textContent = WHEEL_MODES[currentMode].label;
        if (resultText) resultText.textContent = winner.full;
        if (resultSub) resultSub.textContent = winner.note;

        if (typeof window.launchConfetti === "function") {
          window.launchConfetti();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (spinning) return;
      currentMode = btn.getAttribute("data-mode") || "dates";
      modeBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      drawWheel();

      if (resultLabel) resultLabel.textContent = WHEEL_MODES[currentMode].label;
      if (resultText) resultText.textContent = "SPIN dabao aur dekho kya aata hai! 🎯";
      if (resultSub) resultSub.textContent = "Jo bhi aayega, dono ko follow karna padega ❤️";
    });
  });

  if (spinBtn) spinBtn.addEventListener("click", spinWheel);
  if (spinMainBtn) spinMainBtn.addEventListener("click", spinWheel);

  drawWheel();
})();