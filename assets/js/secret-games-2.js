(function () {
  const WHATSAPP_NUMBER = "9226460424"; // Apna number 91 ke saath daalo (na bhi daalo toh WhatsApp contact picker khul jayega)

  // ========================================================
  // GAME 4: LOVE WORD GUESS
  // ========================================================
  (function initWordGuess() {
    const WORDS = [
      { word: "AREEBA", hint: "Duniya ki sabse pyaari ladki aur meri jaan ka naam 💖" },
      { word: "PROPOSAL", hint: "14 May 2023, 11:34 AM ko jo khaas cheez hui thi 💍" },
      { word: "FOREVER", hint: "Hum dono kab tak saath rehne wale hain? ♾️" },
      { word: "AUGUST", hint: "Mera baccha ka birthday kis mahine mein aata hai? 🎂" },
      { word: "SUKOON", hint: "Tumse baat karke mujhe jo sabse zyada milta hai 🤍" },
      { word: "PROMISE", hint: "Haath kabhi na chhodne wala hamara pakka waada 🤝" },
      { word: "SMILE", hint: "Tumhari woh cheez jo mera poora din theek kar deti hai 😊" },
      { word: "SAEED", hint: "Jo mera betu se sabse zyada pyaar karta hai ❤️" }
    ];

    const panel = document.getElementById("panel-word");
    const livesEl = document.getElementById("wordLives");
    const streakEl = document.getElementById("wordStreak");
    const countEl = document.getElementById("wordCount");
    const hintEl = document.getElementById("wordHint");
    const slotsEl = document.getElementById("wordSlots");
    const statusEl = document.getElementById("wordStatus");
    const keyboardEl = document.getElementById("wordKeyboard");
    const nextBtn = document.getElementById("wordNextBtn");

    if (!panel || !slotsEl || !keyboardEl) return;

    let currentIdx = 0;
    let streak = 0;
    let lives = 6;
    let guessed = new Set();
    let roundEnded = false;

    function updateMeta() {
      if (livesEl) livesEl.textContent = lives > 0 ? "❤️".repeat(lives) : "💔";
      if (streakEl) streakEl.textContent = String(streak);
      if (countEl) countEl.textContent = `${currentIdx + 1} / ${WORDS.length}`;
    }

    function renderSlots() {
      const target = WORDS[currentIdx].word;
      slotsEl.innerHTML = "";
      for (const ch of target) {
        const box = document.createElement("div");
        const isShown = guessed.has(ch) || roundEnded;
        box.className = `word-slot${isShown ? " revealed" : ""}`;
        box.textContent = isShown ? ch : "";
        slotsEl.appendChild(box);
      }
    }

    function renderKeyboard() {
      keyboardEl.innerHTML = "";
      const target = WORDS[currentIdx].word;
      "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach((letter) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "wk-btn";
        btn.textContent = letter;

        if (guessed.has(letter)) {
          btn.disabled = true;
          btn.classList.add(target.includes(letter) ? "right" : "wrong");
        } else if (roundEnded) {
          btn.disabled = true;
        }

        btn.addEventListener("click", () => handleGuess(letter));
        keyboardEl.appendChild(btn);
      });
    }

    function handleGuess(letter) {
      if (roundEnded || guessed.has(letter)) return;
      const target = WORDS[currentIdx].word;
      guessed.add(letter);

      if (!target.includes(letter)) {
        lives--;
      }

      const won = target.split("").every((ch) => guessed.has(ch));

      if (won) {
        roundEnded = true;
        streak++;
        if (statusEl) {
          statusEl.textContent = `Sahi jawab, meri jaan! "${target}" bilkul correct hai 🎉❤️`;
        }
        if (nextBtn) {
          nextBtn.textContent = currentIdx === WORDS.length - 1 ? "Play Again ↺" : "Next Word →";
          nextBtn.classList.remove("hidden");
        }
        if (typeof window.launchConfetti === "function") window.launchConfetti();
      } else if (lives <= 0) {
        roundEnded = true;
        streak = 0;
        if (statusEl) {
          statusEl.textContent = `Oops mera baccha! Sahi word "${target}" tha — agla try karo 💖`;
        }
        if (nextBtn) {
          nextBtn.textContent = currentIdx === WORDS.length - 1 ? "Play Again ↺" : "Next Word →";
          nextBtn.classList.remove("hidden");
        }
      }

      updateMeta();
      renderSlots();
      renderKeyboard();
    }

    function loadWord(index) {
      currentIdx = index % WORDS.length;
      lives = 6;
      guessed = new Set();
      roundEnded = false;
      if (hintEl) hintEl.textContent = `💡 Hint: ${WORDS[currentIdx].hint}`;
      if (statusEl) statusEl.textContent = "";
      if (nextBtn) nextBtn.classList.add("hidden");
      updateMeta();
      renderSlots();
      renderKeyboard();
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        loadWord((currentIdx + 1) % WORDS.length);
      });
    }

    document.addEventListener("keydown", (e) => {
      if (!document.body.contains(panel) || panel.classList.contains("hidden")) return;
      if (roundEnded) {
        if (e.key === "Enter") loadWord((currentIdx + 1) % WORDS.length);
        return;
      }
      if (/^[a-zA-Z]$/.test(e.key)) {
        handleGuess(e.key.toUpperCase());
      }
    });

    loadWord(0);
  })();

  // ========================================================
  // GAME 5: FLAPPY HEART
  // ========================================================
  (function initFlappyHeart() {
    const BEST_KEY = "areeba_saeed_flappy_best";
    const GOAL_SCORE = 15;

    const panel = document.getElementById("panel-flappy");
    const canvas = document.getElementById("flappyCanvas");
    const scoreEl = document.getElementById("flappyScore");
    const bestEl = document.getElementById("flappyBest");
    const overlay = document.getElementById("flappyOverlay");
    const titleEl = document.getElementById("flappyTitle");
    const msgEl = document.getElementById("flappyMsg");
    const startBtn = document.getElementById("flappyStartBtn");
    const secretBox = document.getElementById("flappySecretBox");

    if (!panel || !canvas) return;
    const ctx = canvas.getContext("2d");

    let width = 600;
    let height = 380;
    let running = false;
    let rafId = null;
    let score = 0;
    let best = parseInt(localStorage.getItem(BEST_KEY) || "0", 10) || 0;
    let secretShown = false;

    const bird = { x: 110, y: 180, vy: 0, r: 16 };
    let pipes = [];
    let frameCount = 0;

    if (bestEl) bestEl.textContent = String(best);

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height || 380;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bird.x = Math.min(120, width * 0.25);
    }

    function updateHUD() {
      if (scoreEl) scoreEl.textContent = String(score);
      if (score > best) {
        best = score;
        try {
          localStorage.setItem(BEST_KEY, String(best));
        } catch (e) {}
      }
      if (bestEl) bestEl.textContent = String(best);
    }

    function spawnPipe() {
      const gap = height < 350 ? 128 : 142;
      const minTop = 44;
      const maxTop = Math.max(minTop + 20, height - gap - 56);
      const topH = minTop + Math.random() * (maxTop - minTop);
      pipes.push({
        x: width + 20,
        w: 52,
        topH,
        gap,
        passed: false
      });
    }

    function flap() {
      if (!running) return;
      bird.vy = -6.8;
    }

    function drawStaticScene() {
      ctx.clearRect(0, 0, width, height);

      // Soft decorative stars
      ctx.fillStyle = "rgba(246, 211, 196, 0.25)";
      for (let i = 0; i < 18; i++) {
        const sx = ((i * 97) % Math.max(1, width));
        const sy = ((i * 53) % Math.max(1, height));
        ctx.beginPath();
        ctx.arc(sx, sy, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw rose-gold pillars
      pipes.forEach((p) => {
        const grad = ctx.createLinearGradient(p.x, 0, p.x + p.w, 0);
        grad.addColorStop(0, "#9c385a");
        grad.addColorStop(0.5, "#e8b4a0");
        grad.addColorStop(1, "#7c2344");
        ctx.fillStyle = grad;

        // Top pipe
        ctx.beginPath();
        ctx.roundRect(p.x, -4, p.w, p.topH + 4, [0, 0, 10, 10]);
        ctx.fill();

        // Bottom pipe
        const bottomY = p.topH + p.gap;
        ctx.beginPath();
        ctx.roundRect(p.x, bottomY, p.w, height - bottomY + 4, [10, 10, 0, 0]);
        ctx.fill();
      });

      // Draw glowing heart
      ctx.save();
      ctx.translate(bird.x, bird.y);
      ctx.rotate(Math.max(-0.45, Math.min(0.65, bird.vy * 0.06)));
      ctx.font = "30px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.shadowColor = "rgba(232, 180, 160, 0.85)";
      ctx.shadowBlur = 14;
      ctx.fillText("💖", 0, 0);
      ctx.restore();
    }

    function gameOver() {
      running = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      updateHUD();
      if (overlay) overlay.classList.remove("hidden");
      if (titleEl) {
        titleEl.textContent =
          score >= GOAL_SCORE
            ? `Awesome, Meri Jaan! Score: ${score} 🏆`
            : `Nice Try, Mera Betu! Score: ${score} 💖`;
      }
      if (msgEl) {
        msgEl.textContent =
          score >= GOAL_SCORE
            ? "Neeche tumhara bonus love note unlock ho gaya hai mera baccha ✨"
            : `Bas ${GOAL_SCORE} score cross karo bonus love note unlock karne ke liye!`;
      }
      if (startBtn) startBtn.textContent = "Fly Again ↺";
    }

    function tick() {
      if (!running || !document.body.contains(canvas)) {
        running = false;
        return;
      }

      frameCount++;
      bird.vy += 0.36;
      bird.y += bird.vy;

      if (frameCount % 105 === 0) {
        spawnPipe();
      }

      const speed = Math.min(3.6, 2.35 + score * 0.04);

      for (let i = pipes.length - 1; i >= 0; i--) {
        const p = pipes[i];
        p.x -= speed;

        if (!p.passed && p.x + p.w < bird.x) {
          p.passed = true;
          score++;
          updateHUD();
          if (!secretShown && score >= GOAL_SCORE) {
            secretShown = true;
            if (secretBox) secretBox.classList.remove("hidden");
            if (typeof window.launchConfetti === "function") window.launchConfetti();
          }
        }

        // Collision check (generous hitbox)
        const hitX = bird.x + 11 > p.x && bird.x - 11 < p.x + p.w;
        const hitY = bird.y - 11 < p.topH || bird.y + 11 > p.topH + p.gap;
        if (hitX && hitY) {
          drawStaticScene();
          gameOver();
          return;
        }

        if (p.x + p.w < -20) {
          pipes.splice(i, 1);
        }
      }

      if (bird.y - 12 < 0 || bird.y + 12 > height) {
        drawStaticScene();
        gameOver();
        return;
      }

      drawStaticScene();
      rafId = requestAnimationFrame(tick);
    }

    function startGame() {
      resize();
      score = 0;
      frameCount = 0;
      pipes = [];
      bird.y = height * 0.46;
      bird.vy = -5.2;
      running = true;
      updateHUD();
      if (overlay) overlay.classList.add("hidden");
      spawnPipe();
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(tick);
    }

    function stopGame() {
      running = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (overlay) overlay.classList.remove("hidden");
    }

    canvas.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      if (running) flap();
    });

    document.addEventListener("keydown", (e) => {
      if (!document.body.contains(panel) || panel.classList.contains("hidden")) return;
      if (e.code === "Space" || e.key === "ArrowUp") {
        e.preventDefault();
        if (running) {
          flap();
        } else {
          startGame();
        }
      }
    });

    if (startBtn) startBtn.addEventListener("click", startGame);
    window.addEventListener("resize", () => {
      if (!panel.classList.contains("hidden")) {
        resize();
        if (!running) drawStaticScene();
      }
    });

    window.addEventListener("secretGameOpened", (e) => {
      if (e.detail && e.detail.gameId === "flappy") {
        setTimeout(() => {
          resize();
          drawStaticScene();
        }, 40);
      }
    });

    window.addEventListener("secretGameClosed", stopGame);
  })();

  // ========================================================
  // GAME 6: THIS OR THAT (COUPLE VIBE)
  // ========================================================
  (function initThisOrThat() {
    const ROUNDS = [
      { topic: "Evening Vibe", a: { emoji: "🌧️", label: "Barish + Garam Chai" }, b: { emoji: "🍦", label: "Late Night Ice Cream" } },
      { topic: "Weekend Plan", a: { emoji: "🚗", label: "Music & Long Drive" }, b: { emoji: "🎬", label: "Cozy Movie Night" } },
      { topic: "Dream Trip", a: { emoji: "🏔️", label: "Thande Pahad & Snow" }, b: { emoji: "🌅", label: "Sunset Beach Walk" } },
      { topic: "Talk Style", a: { emoji: "📞", label: "Ghanto Video/Voice Call" }, b: { emoji: "💬", label: "Non-Stop Cute Chats" } },
      { topic: "Food Craving", a: { emoji: "🍕", label: "Cheesy Pizza Date" }, b: { emoji: "🥟", label: "Spicy Street Food & Momos" } },
      { topic: "Love Language", a: { emoji: "🫂", label: "Tight Warm Hugs" }, b: { emoji: "💌", label: "Handwritten Love Notes" } },
      { topic: "Surprise Type", a: { emoji: "🎁", label: "Planned Grand Surprise" }, b: { emoji: "🌹", label: "Random Sudden Flowers" } },
      { topic: "Morning / Night", a: { emoji: "☀️", label: "Good Morning Texts" }, b: { emoji: "🌙", label: "2 AM Deep Talks" } },
      { topic: "Photo Style", a: { emoji: "📸", label: "Cute Candid Shots" }, b: { emoji: "🤳", label: "Silly Funny Selfies" } },
      { topic: "Sweet Treat", a: { emoji: "🍫", label: "Dark Chocolate" }, b: { emoji: "🧇", label: "Hot Brownie / Waffle" } }
    ];

    const playArea = document.getElementById("totPlayArea");
    const progressEl = document.getElementById("totProgress");
    const optABtn = document.getElementById("totOptA");
    const emojiA = document.getElementById("totEmojiA");
    const labelA = document.getElementById("totLabelA");
    const optBBtn = document.getElementById("totOptB");
    const emojiB = document.getElementById("totEmojiB");
    const labelB = document.getElementById("totLabelB");
    const resultBox = document.getElementById("totResultBox");
    const summaryList = document.getElementById("totSummaryList");
    const waBtn = document.getElementById("totWhatsAppBtn");
    const restartBtn = document.getElementById("totRestartBtn");

    if (!playArea || !optABtn || !optBBtn) return;

    let roundIdx = 0;
    let answers = [];

    function renderRound() {
      const r = ROUNDS[roundIdx];
      if (progressEl) progressEl.textContent = `Round ${roundIdx + 1} / ${ROUNDS.length} • ${r.topic}`;
      if (emojiA) emojiA.textContent = r.a.emoji;
      if (labelA) labelA.textContent = r.a.label;
      if (emojiB) emojiB.textContent = r.b.emoji;
      if (labelB) labelB.textContent = r.b.label;
    }

    function showSummary() {
      playArea.classList.add("hidden");
      if (resultBox) resultBox.classList.remove("hidden");

      if (summaryList) {
        summaryList.innerHTML = "";
        answers.forEach((ans) => {
          const row = document.createElement("div");
          row.className = "tot-summary-item";
          row.innerHTML = `<span>${ans.topic}</span><strong>${ans.choice}</strong>`;
          summaryList.appendChild(row);
        });
      }

      if (typeof window.launchConfetti === "function") window.launchConfetti();
    }

    function pickOption(side) {
      const r = ROUNDS[roundIdx];
      const chosen = side === "a" ? r.a : r.b;
      answers.push({ topic: r.topic, choice: `${chosen.emoji} ${chosen.label}` });
      roundIdx++;

      if (roundIdx >= ROUNDS.length) {
        showSummary();
      } else {
        renderRound();
      }
    }

    function restart() {
      roundIdx = 0;
      answers = [];
      if (resultBox) resultBox.classList.add("hidden");
      playArea.classList.remove("hidden");
      renderRound();
    }

    optABtn.addEventListener("click", () => pickOption("a"));
    optBBtn.addEventListener("click", () => pickOption("b"));
    if (restartBtn) restartBtn.addEventListener("click", restart);

    if (waBtn) {
      waBtn.addEventListener("click", () => {
        const lines = answers.map((a, i) => `${i + 1}. ${a.topic}: ${a.choice}`).join("\n");
        const msg = `Hey Saeed ❤️ Mera 'This or That' Vibe Result dekho:\n\n${lines}\n\nAb is hisaab se agli date plan karo! 😉✨`;
        const cleanNum = WHATSAPP_NUMBER && !WHATSAPP_NUMBER.includes("X") ? WHATSAPP_NUMBER : "";
        const url = cleanNum
          ? `https://wa.me/${cleanNum}?text=${encodeURIComponent(msg)}`
          : `https://wa.me/?text=${encodeURIComponent(msg)}`;
        window.open(url, "_blank");
      });
    }

    restart();
  })();
})();