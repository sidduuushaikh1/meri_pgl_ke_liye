(function () {
  const BEST_KEY = "areeba_saeed_heart_game_best";
  const GOAL_SCORE = 25;

  const canvas = document.getElementById("heartGameCanvas");
  const scoreEl = document.getElementById("gameScore");
  const livesEl = document.getElementById("gameLives");
  const bestEl = document.getElementById("gameBest");
  const overlay = document.getElementById("gameOverlay");
  const overlayEmoji = document.getElementById("gameOverlayEmoji");
  const overlayTitle = document.getElementById("gameOverlayTitle");
  const overlayMsg = document.getElementById("gameOverlayMsg");
  const startBtn = document.getElementById("startGameBtn");
  const secretBox = document.getElementById("gameSecretBox");

  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = 700;
  let height = 430;
  let running = false;
  let score = 0;
  let lives = 3;
  let bestScore = parseInt(localStorage.getItem(BEST_KEY) || "0", 10) || 0;
  let secretUnlocked = false;

  const basket = { x: 350, w: 96, h: 24 };
  let items = [];
  let popups = [];
  let lastSpawn = 0;
  let keys = { left: false, right: false };

  if (bestEl) bestEl.textContent = String(bestScore);

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width || 700;
    height = rect.height || 430;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    basket.w = width < 480 ? 82 : 98;
    basket.x = Math.max(basket.w / 2, Math.min(width - basket.w / 2, basket.x));
  }

  function updateHUD() {
    if (scoreEl) scoreEl.textContent = String(score);
    if (livesEl) livesEl.textContent = lives > 0 ? "❤️".repeat(lives) : "💔";
    if (score > bestScore) {
      bestScore = score;
      try {
        localStorage.setItem(BEST_KEY, String(bestScore));
      } catch (e) {}
    }
    if (bestEl) bestEl.textContent = String(bestScore);
  }

  function spawnItem() {
    const roll = Math.random();
    let type = "heart";
    let emoji = "❤️";
    let points = 1;
    let speed = 2.4 + Math.random() * 1.6 + Math.min(score * 0.04, 2.2);

    if (roll > 0.82) {
      type = "storm";
      emoji = "⚡";
      points = 0;
      speed += 0.7;
    } else if (roll > 0.65) {
      type = "gold";
      emoji = "💛";
      points = 3;
      speed += 0.5;
    }

    items.push({
      x: 26 + Math.random() * (width - 52),
      y: -24,
      r: 20,
      type,
      emoji,
      points,
      speed
    });
  }

  function addPopup(x, y, text, color) {
    popups.push({ x, y, text, color, life: 1 });
  }

  function startGame() {
    score = 0;
    lives = 3;
    items = [];
    popups = [];
    lastSpawn = 0;
    running = true;
    basket.x = width / 2;
    updateHUD();
    if (overlay) overlay.classList.add("hidden");
  }

  function endGame(won) {
    running = false;
    updateHUD();

    if (overlay) overlay.classList.remove("hidden");
    if (won) {
      if (overlayEmoji) overlayEmoji.textContent = "👑💖";
      if (overlayTitle) overlayTitle.textContent = "You Won, Mera Baccha!";
      if (overlayMsg) {
        overlayMsg.textContent = `Score: ${score} • Neeche tumhara secret message unlock ho gaya hai meri jaan!`;
      }
      if (startBtn) startBtn.textContent = "Play Again ↺";
    } else {
      if (overlayEmoji) overlayEmoji.textContent = "🥺💌";
      if (overlayTitle) overlayTitle.textContent = "Oops! Try Again Mera Betu";
      if (overlayMsg) {
        overlayMsg.textContent = `Tumhara score ${score} tha — bas ${GOAL_SCORE} score karna hai secret note ke liye!`;
      }
      if (startBtn) startBtn.textContent = "Try Again ↺";
    }
  }

  function loop(ts) {
    if (!document.body.contains(canvas)) return;

    ctx.clearRect(0, 0, width, height);

    if (running) {
      if (keys.left) basket.x -= 7.5;
      if (keys.right) basket.x += 7.5;
      basket.x = Math.max(basket.w / 2 + 8, Math.min(width - basket.w / 2 - 8, basket.x));

      const spawnInterval = Math.max(420, 880 - score * 12);
      if (ts - lastSpawn > spawnInterval) {
        spawnItem();
        lastSpawn = ts;
      }

      const basketY = height - 42;

      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i];
        it.y += it.speed;

        // Collision with catcher
        const hitY = it.y + 12 >= basketY && it.y - 12 <= basketY + basket.h + 8;
        const hitX = it.x >= basket.x - basket.w / 2 - 12 && it.x <= basket.x + basket.w / 2 + 12;

        if (hitY && hitX) {
          if (it.type === "storm") {
            lives -= 1;
            addPopup(it.x, basketY - 12, "-1 ❤️", "#fb7185");
            items.splice(i, 1);
            updateHUD();
            if (lives <= 0) {
              endGame(false);
              break;
            }
          } else {
            score += it.points;
            addPopup(it.x, basketY - 12, `+${it.points}`, it.type === "gold" ? "#f2c98a" : "#86efac");
            items.splice(i, 1);
            updateHUD();

            if (!secretUnlocked && score >= GOAL_SCORE) {
              secretUnlocked = true;
              if (secretBox) secretBox.classList.remove("hidden");
              if (typeof window.launchConfetti === "function") window.launchConfetti();
              endGame(true);
              break;
            }
          }
          continue;
        }

        if (it.y > height + 30) {
          items.splice(i, 1);
        }
      }
    }

    // Draw falling items
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "28px sans-serif";
    items.forEach((it) => {
      ctx.fillText(it.emoji, it.x, it.y);
    });

    // Draw rose-gold catcher pill
    const by = height - 42;
    const bx = basket.x - basket.w / 2;
    const grad = ctx.createLinearGradient(bx, by, bx + basket.w, by);
    grad.addColorStop(0, "#d65a7a");
    grad.addColorStop(0.5, "#f2c98a");
    grad.addColorStop(1, "#9c385a");

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(bx, by, basket.w, basket.h, 12);
    ctx.fill();

    ctx.font = "15px sans-serif";
    ctx.fillStyle = "#1b0a14";
    ctx.fillText("💖", basket.x, by + basket.h / 2 + 1);

    // Floating score popups
    popups = popups.filter((p) => p.life > 0);
    ctx.font = "700 16px sans-serif";
    popups.forEach((p) => {
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.fillText(p.text, p.x, p.y);
      p.y -= 1.2;
      p.life -= 0.03;
    });
    ctx.globalAlpha = 1;

    requestAnimationFrame(loop);
  }

  function moveToPointer(clientX) {
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    basket.x = Math.max(basket.w / 2 + 8, Math.min(width - basket.w / 2 - 8, x));
  }

  canvas.addEventListener("pointermove", (e) => {
    if (running) moveToPointer(e.clientX);
  });
  canvas.addEventListener("pointerdown", (e) => {
    if (running) moveToPointer(e.clientX);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") keys.left = true;
    if (e.key === "ArrowRight") keys.right = true;
  });
  document.addEventListener("keyup", (e) => {
    if (e.key === "ArrowLeft") keys.left = false;
    if (e.key === "ArrowRight") keys.right = false;
  });

  if (startBtn) startBtn.addEventListener("click", startGame);
  window.addEventListener("resize", resize);

  resize();
  requestAnimationFrame(loop);
})();