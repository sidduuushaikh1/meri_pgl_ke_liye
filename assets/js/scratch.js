(function () {
  const CARDS = [
    {
      label: "Card #01 • Sweet Note",
      icon: "🥰",
      title: "Mera Baccha Special",
      text: "Tumhari ek smile mera poora mood set kar deti hai — aaj bhi aur hamesha bhi ❤️"
    },
    {
      label: "Card #02 • Secret Reward",
      icon: "🍫",
      title: "Chocolate / Ice Cream Treat",
      text: "Meri jaan, tumne apni favourite chocolate ya ice cream jeet li! Agli mulaqat par pakka 🍦"
    },
    {
      label: "Card #03 • Cute Dare",
      icon: "🎙️",
      title: "10-Second Voice Note",
      text: "Mera betu, abhi Saeed ko ek pyaara sa voice note bhejo jisme 'I love you' bolo 😉"
    },
    {
      label: "Card #04 • Promise",
      icon: "💍",
      title: "Forever Vaada",
      text: "Chahe jitne bhi bure din aayein, mera haath kabhi nahi chhootega meri jaan 🤍"
    },
    {
      label: "Card #05 • Hug Pass",
      icon: "🫂",
      title: "Unlimited Warm Hugs",
      text: "Jab bhi thak jao ya low feel karo, yeh pass dikhao — bina bole tight hug milega 💖"
    },
    {
      label: "Card #06 • Jackpot",
      icon: "👑",
      title: "Queen's Wish Unlocked!",
      text: "Mera baccha, aaj tumhari koi bhi ek cute wish bina kisi sawaal ke poori hogi ✨"
    }
  ];

  const grid = document.getElementById("scratchGrid");
  const countEl = document.getElementById("scratchedCount");
  const resetBtn = document.getElementById("resetScratchBtn");
  const revealAllBtn = document.getElementById("revealAllScratchBtn");
  if (!grid) return;

  let revealedSet = new Set();
  let cardControllers = [];

  function updateCounter() {
    if (countEl) {
      countEl.textContent = `${revealedSet.size} / ${CARDS.length}`;
    }
  }

  function paintFoil(canvas, ctx) {
    const w = canvas.width;
    const h = canvas.height;
    ctx.globalCompositeOperation = "source-over";

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#d99b88");
    grad.addColorStop(0.35, "#f5cfb8");
    grad.addColorStop(0.65, "#c47488");
    grad.addColorStop(1, "#e8b4a0");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle shimmer lines
    ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
    ctx.lineWidth = 1.5;
    for (let i = -h; i < w + h; i += 22) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + h, h);
      ctx.stroke();
    }

    ctx.fillStyle = "rgba(38, 12, 26, 0.85)";
    ctx.font = "700 17px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("✨ SCRATCH HERE ✨", w / 2, h / 2 - 10);

    ctx.font = "500 12px sans-serif";
    ctx.fillStyle = "rgba(38, 12, 26, 0.72)";
    ctx.fillText("Rub to reveal surprise", w / 2, h / 2 + 16);
  }

  function buildCards() {
    grid.innerHTML = "";
    revealedSet.clear();
    cardControllers = [];
    updateCounter();

    CARDS.forEach((item, idx) => {
      const wrap = document.createElement("article");
      wrap.className = "glass-card scratch-card-wrap";

      wrap.innerHTML = `
        <div class="scratch-card-title">
          <span>${item.label}</span>
          <span>💖</span>
        </div>
        <div class="scratch-box">
          <div class="scratch-secret">
            <span class="scratch-secret-icon">${item.icon}</span>
            <h3>${item.title}</h3>
            <p>${item.text}</p>
          </div>
          <canvas class="scratch-canvas" width="320" height="190"></canvas>
        </div>
        <div class="scratch-status">Scratch karo meri jaan ✨</div>
      `;

      const canvas = wrap.querySelector(".scratch-canvas");
      const statusEl = wrap.querySelector(".scratch-status");
      const ctx = canvas.getContext("2d", { willReadFrequently: true });

      let isDrawing = false;
      let isDone = false;
      let strokeTicks = 0;

      paintFoil(canvas, ctx);

      function revealCard(withConfetti) {
        if (isDone) return;
        isDone = true;
        canvas.classList.add("revealed");
        wrap.classList.add("done");
        statusEl.textContent = "Unlocked! 💌";
        revealedSet.add(idx);
        updateCounter();
        if (withConfetti && typeof window.launchConfetti === "function") {
          window.launchConfetti();
        }
      }

      function getCoords(e) {
        const rect = canvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return {
          x: ((clientX - rect.left) / rect.width) * canvas.width,
          y: ((clientY - rect.top) / rect.height) * canvas.height
        };
      }

      function checkScratchedPercent() {
        const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let transparent = 0;
        const step = 16;
        let totalSampled = 0;
        for (let i = 3; i < pixels.length; i += 4 * step) {
          totalSampled++;
          if (pixels[i] < 128) transparent++;
        }
        if (totalSampled > 0 && transparent / totalSampled > 0.42) {
          revealCard(true);
        }
      }

      function scratchAt(e) {
        if (!isDrawing || isDone) return;
        const { x, y } = getCoords(e);
        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.fill();

        strokeTicks++;
        if (strokeTicks % 10 === 0) {
          checkScratchedPercent();
        }
      }

      canvas.addEventListener("pointerdown", (e) => {
        if (isDone) return;
        isDrawing = true;
        canvas.setPointerCapture(e.pointerId);
        scratchAt(e);
      });

      canvas.addEventListener("pointermove", (e) => {
        if (!isDrawing || isDone) return;
        scratchAt(e);
      });

      const stopDraw = () => {
        if (!isDrawing) return;
        isDrawing = false;
        if (!isDone) checkScratchedPercent();
      };

      canvas.addEventListener("pointerup", stopDraw);
      canvas.addEventListener("pointercancel", stopDraw);

      cardControllers.push({ revealCard });
      grid.appendChild(wrap);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", buildCards);
  }

  if (revealAllBtn) {
    revealAllBtn.addEventListener("click", () => {
      cardControllers.forEach((ctrl) => ctrl.revealCard(false));
      if (typeof window.launchConfetti === "function") window.launchConfetti();
    });
  }

  buildCards();
})();