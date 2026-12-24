(function () {
  const ROOM_PIN = "1405"; // 14 May
  const ROOM_UNLOCK_KEY = "areeba_secret_room_open";

  const doorCard = document.getElementById("secretDoorCard");
  const lobby = document.getElementById("arcadeLobby");
  const stageShell = document.getElementById("gameStageShell");
  if (!doorCard || !lobby || !stageShell) return;

  // ========================================================
  // 1. SECRET DOOR PIN LOCK & LOBBY NAVIGATION
  // ========================================================
  const pinDots = document.querySelectorAll("#pinDots .pin-dot");
  const pinError = document.getElementById("pinError");
  const pinKeys = document.querySelectorAll("#pinKeypad .pin-key");
  const lockRoomBtn = document.getElementById("lockRoomBtn");
  const backToLobbyBtn = document.getElementById("backToLobbyBtn");
  const gamePanels = document.querySelectorAll(".game-panel");

  let enteredPin = "";

  function updatePinDots() {
    pinDots.forEach((dot, i) => {
      dot.classList.toggle("filled", i < enteredPin.length);
    });
  }

  function showLobby() {
    doorCard.classList.add("hidden");
    stageShell.classList.add("hidden");
    lobby.classList.remove("hidden");
    gamePanels.forEach((p) => p.classList.add("hidden"));
    window.dispatchEvent(new CustomEvent("secretGameClosed"));
  }

  function openGame(gameId) {
    lobby.classList.add("hidden");
    stageShell.classList.remove("hidden");
    gamePanels.forEach((p) => p.classList.add("hidden"));
    const target = document.getElementById(`panel-${gameId}`);
    if (target) target.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.dispatchEvent(new CustomEvent("secretGameOpened", { detail: { gameId } }));
  }

  function handlePinKey(key) {
    if (pinError) pinError.textContent = "";
    if (key === "clear") {
      enteredPin = "";
      updatePinDots();
      return;
    }
    if (key === "back") {
      enteredPin = enteredPin.slice(0, -1);
      updatePinDots();
      return;
    }
    if (enteredPin.length >= 4) return;
    enteredPin += key;
    updatePinDots();

    if (enteredPin.length === 4) {
      if (enteredPin === ROOM_PIN) {
        sessionStorage.setItem(ROOM_UNLOCK_KEY, "true");
        if (typeof window.launchConfetti === "function") window.launchConfetti();
        setTimeout(showLobby, 260);
      } else {
        if (pinError) pinError.textContent = "Galat code mera baccha! Hint dekho: 14 May 😉";
        doorCard.classList.remove("door-shake");
        void doorCard.offsetWidth;
        doorCard.classList.add("door-shake");
        setTimeout(() => {
          enteredPin = "";
          updatePinDots();
        }, 420);
      }
    }
  }

  pinKeys.forEach((btn) => {
    btn.addEventListener("click", () => handlePinKey(btn.getAttribute("data-key")));
  });

  // Keyboard number support while door is visible
  const onDoorKey = (e) => {
    if (!document.body.contains(doorCard) || doorCard.classList.contains("hidden")) return;
    if (/^[0-9]$/.test(e.key)) handlePinKey(e.key);
    if (e.key === "Backspace") handlePinKey("back");
  };
  document.addEventListener("keydown", onDoorKey);

  document.querySelectorAll("[data-open-game]").forEach((card) => {
    card.addEventListener("click", () => openGame(card.getAttribute("data-open-game")));
  });

  if (backToLobbyBtn) backToLobbyBtn.addEventListener("click", showLobby);
  if (lockRoomBtn) {
    lockRoomBtn.addEventListener("click", () => {
      sessionStorage.removeItem(ROOM_UNLOCK_KEY);
      enteredPin = "";
      updatePinDots();
      lobby.classList.add("hidden");
      stageShell.classList.add("hidden");
      doorCard.classList.remove("hidden");
    });
  }

  if (sessionStorage.getItem(ROOM_UNLOCK_KEY) === "true") {
    showLobby();
  }

  // ========================================================
  // 2. GAME 1: LOVE MEMORY MATCH
  // ========================================================
  (function initMemoryMatch() {
    const ICONS = ["💍", "🌹", "☕", "🌙", "💌", "👑"];
    const grid = document.getElementById("memGrid");
    const movesEl = document.getElementById("memMoves");
    const pairsEl = document.getElementById("memPairs");
    const timeEl = document.getElementById("memTime");
    const winBox = document.getElementById("memWinBox");
    const restartBtn = document.getElementById("memRestartBtn");
    if (!grid) return;

    let firstCard = null;
    let secondCard = null;
    let lockBoard = false;
    let moves = 0;
    let matchedPairs = 0;
    let seconds = 0;
    let timerId = null;

    function stopTimer() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function startTimer() {
      if (timerId) return;
      timerId = setInterval(() => {
        seconds++;
        if (timeEl) timeEl.textContent = `${seconds}s`;
      }, 1000);
    }

    function setupGame() {
      stopTimer();
      firstCard = null;
      secondCard = null;
      lockBoard = false;
      moves = 0;
      matchedPairs = 0;
      seconds = 0;
      if (movesEl) movesEl.textContent = "0";
      if (pairsEl) pairsEl.textContent = "0 / 6";
      if (timeEl) timeEl.textContent = "0s";
      if (winBox) winBox.classList.add("hidden");

      const deck = ICONS.concat(ICONS).sort(() => Math.random() - 0.5);
      grid.innerHTML = "";

      deck.forEach((emoji) => {
        const card = document.createElement("div");
        card.className = "mem-card";
        card.dataset.emoji = emoji;
        card.innerHTML = `
          <div class="mem-inner">
            <div class="mem-face mem-front">💖</div>
            <div class="mem-face mem-back">${emoji}</div>
          </div>
        `;

        card.addEventListener("click", () => {
          if (lockBoard || card.classList.contains("flipped") || card.classList.contains("matched")) return;
          startTimer();
          card.classList.add("flipped");

          if (!firstCard) {
            firstCard = card;
            return;
          }

          secondCard = card;
          moves++;
          if (movesEl) movesEl.textContent = String(moves);

          if (firstCard.dataset.emoji === secondCard.dataset.emoji) {
            firstCard.classList.add("matched");
            secondCard.classList.add("matched");
            matchedPairs++;
            if (pairsEl) pairsEl.textContent = `${matchedPairs} / 6`;
            firstCard = null;
            secondCard = null;

            if (matchedPairs === ICONS.length) {
              stopTimer();
              if (winBox) winBox.classList.remove("hidden");
              if (typeof window.launchConfetti === "function") window.launchConfetti();
            }
          } else {
            lockBoard = true;
            setTimeout(() => {
              firstCard.classList.remove("flipped");
              secondCard.classList.remove("flipped");
              firstCard = null;
              secondCard = null;
              lockBoard = false;
            }, 680);
          }
        });

        grid.appendChild(card);
      });
    }

    if (restartBtn) restartBtn.addEventListener("click", setupGame);
    window.addEventListener("secretGameClosed", stopTimer);
    setupGame();
  })();

  // ========================================================
  // 3. GAME 2: TIC-TAC-TOE (❤️ vs 👑)
  // ========================================================
  (function initTicTacToe() {
    const WINS = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];

    const boardEl = document.getElementById("tttBoard");
    const statusEl = document.getElementById("tttStatus");
    const scoreXEl = document.getElementById("tttScoreX");
    const scoreDEl = document.getElementById("tttScoreD");
    const scoreOEl = document.getElementById("tttScoreO");
    const restartBtn = document.getElementById("tttRestartBtn");
    const modeBtns = document.querySelectorAll("[data-ttt-mode]");
    if (!boardEl) return;

    let mode = "ai";
    let cells = Array(9).fill("");
    let turn = "X";
    let gameOver = false;
    let scores = { X: 0, D: 0, O: 0 };

    function checkWin(arr, mark) {
      return WINS.find((line) => line.every((idx) => arr[idx] === mark)) || null;
    }

    function updateScores() {
      if (scoreXEl) scoreXEl.textContent = String(scores.X);
      if (scoreDEl) scoreDEl.textContent = String(scores.D);
      if (scoreOEl) scoreOEl.textContent = String(scores.O);
    }

    function renderBoard(winLine) {
      boardEl.innerHTML = "";
      cells.forEach((val, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ttt-cell";
        if (winLine && winLine.includes(idx)) btn.classList.add("win-cell");
        btn.textContent = val === "X" ? "❤️" : val === "O" ? "👑" : "";
        btn.disabled = gameOver || val !== "";
        btn.addEventListener("click", () => makeMove(idx));
        boardEl.appendChild(btn);
      });
    }

    function pickAIMove() {
      // 1) Try to win, 2) Block player, 3) Center, 4) Random available
      for (const mark of ["O", "X"]) {
        for (const [a, b, c] of WINS) {
          const line = [cells[a], cells[b], cells[c]];
          if (line.filter((v) => v === mark).length === 2 && line.includes("")) {
            return [a, b, c][line.indexOf("")];
          }
        }
      }
      if (cells[4] === "") return 4;
      const empty = cells.map((v, i) => (v === "" ? i : -1)).filter((i) => i !== -1);
      return empty[Math.floor(Math.random() * empty.length)];
    }

    function finishCheck() {
      const winX = checkWin(cells, "X");
      if (winX) {
        gameOver = true;
        scores.X++;
        updateScores();
        renderBoard(winX);
        if (statusEl) statusEl.textContent = "Jeet gayi meri jaan! Areeba hamesha boss hai ❤️👑";
        if (typeof window.launchConfetti === "function") window.launchConfetti();
        return true;
      }

      const winO = checkWin(cells, "O");
      if (winO) {
        gameOver = true;
        scores.O++;
        updateScores();
        renderBoard(winO);
        if (statusEl) statusEl.textContent = "Haha! Saeed jeet gaya mera betu — rematch chahiye? 😉👑";
        return true;
      }

      if (!cells.includes("")) {
        gameOver = true;
        scores.D++;
        updateScores();
        renderBoard(null);
        if (statusEl) statusEl.textContent = "Tie ho gaya mera baccha — hum dono barabar smart hain 💖";
        return true;
      }
      return false;
    }

    function makeMove(idx) {
      if (gameOver || cells[idx] !== "") return;
      cells[idx] = turn;
      renderBoard(null);
      if (finishCheck()) return;

      if (mode === "ai" && turn === "X") {
        turn = "O";
        if (statusEl) statusEl.textContent = "Saeed soch raha hai... 👑";
        setTimeout(() => {
          if (gameOver) return;
          const aiIdx = pickAIMove();
          if (aiIdx !== undefined) cells[aiIdx] = "O";
          renderBoard(null);
          if (!finishCheck()) {
            turn = "X";
            if (statusEl) statusEl.textContent = "Tumhari turn hai meri jaan ❤️";
          }
        }, 420);
      } else {
        turn = turn === "X" ? "O" : "X";
        if (statusEl) {
          statusEl.textContent = turn === "X" ? "Areeba ki turn ❤️" : "Saeed ki turn 👑";
        }
      }
    }

    function resetRound() {
      cells = Array(9).fill("");
      turn = "X";
      gameOver = false;
      if (statusEl) statusEl.textContent = "Mera baccha, tumhari turn hai ❤️";
      renderBoard(null);
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        mode = btn.getAttribute("data-ttt-mode") || "ai";
        modeBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        scores = { X: 0, D: 0, O: 0 };
        updateScores();
        resetRound();
      });
    });

    if (restartBtn) restartBtn.addEventListener("click", resetRound);
    resetRound();
  })();

  // ========================================================
  // 4. GAME 3: TRUTH OR DARE (COUPLE EDITION)
  // ========================================================
  (function initTruthOrDare() {
    const PROMPTS = [
      // Sweet
      { type: "truth", cat: "sweet", text: "Hamari kaunsi chhoti si memory hai jo tumhe aaj bhi akele mein smile karwa deti hai?" },
      { type: "truth", cat: "sweet", text: "Saeed ki kaunsi aadat hai jo tumhe sabse zyada pyaari lagti hai?" },
      { type: "truth", cat: "sweet", text: "14 May ko proposal ke waqt tumhare dil mein pehla khayal kya aaya tha?" },
      { type: "dare", cat: "sweet", text: "Mera baccha, bina ruke Saeed ke baare mein 3 cute compliments bolo! 💖" },
      { type: "dare", cat: "sweet", text: "Abhi ke abhi ek pyaari si smile selfie click karke bhejo 📸" },
      // Funny
      { type: "truth", cat: "funny", text: "Sach batao mera betu — hamare beech zyada jaldi gussa kaun hota hai? 😂" },
      { type: "truth", cat: "funny", text: "Agar hum dono kisi horror movie mein hon, toh pehle kaun darega?" },
      { type: "truth", cat: "funny", text: "Saeed ki koi ek aisi aadat batao jo tumhe thodi funny lagti hai 😜" },
      { type: "dare", cat: "funny", text: "Agle 2 minute tak har sentence ke end mein 'ji huzoor' bolna padega 😂" },
      { type: "dare", cat: "funny", text: "Apni sabse funny face wali photo ya voice note bhejo — no excuses!" },
      // Romantic
      { type: "truth", cat: "romantic", text: "Meri jaan, hamari dream date kaisi honi chahiye — poora scene describe karo 🌙" },
      { type: "truth", cat: "romantic", text: "Hamara kaunsa song sun kar tumhe sabse zyada meri yaad aati hai? 🎶" },
      { type: "truth", cat: "romantic", text: "Future mein hum dono ko saath mein sabse pehle kaunsi jagah ghoomne jaana chahiye?" },
      { type: "dare", cat: "romantic", text: "Hamari playlist ke kisi bhi romantic gaane ki 2 lines gaa kar sunao 🎙️❤️" },
      { type: "dare", cat: "romantic", text: "Apne haath se ek chhota sa 'I love you' note ya cute voice note abhi bhejo 💌" }
    ];

    const catBtns = document.querySelectorAll("#todCats .filter-btn");
    const badgeEl = document.getElementById("todBadge");
    const promptEl = document.getElementById("todPrompt");
    const truthBtn = document.getElementById("todTruthBtn");
    const dareBtn = document.getElementById("todDareBtn");
    const randomBtn = document.getElementById("todRandomBtn");
    if (!promptEl) return;

    let currentCat = "all";
    let lastText = "";

    function pickPrompt(wantedType) {
      let pool = PROMPTS.filter((p) => {
        const catOk = currentCat === "all" || p.cat === currentCat;
        const typeOk = !wantedType || p.type === wantedType;
        return catOk && typeOk;
      });
      if (!pool.length) pool = PROMPTS;
      let chosen = pool[Math.floor(Math.random() * pool.length)];
      if (pool.length > 1 && chosen.text === lastText) {
        chosen = pool[(pool.indexOf(chosen) + 1) % pool.length];
      }
      lastText = chosen.text;

      const label = chosen.type === "truth" ? "🤫 TRUTH" : "😜 DARE";
      if (badgeEl) badgeEl.textContent = `${label} • ${chosen.cat.toUpperCase()}`;
      promptEl.textContent = chosen.text;
    }

    catBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        currentCat = btn.getAttribute("data-tod-cat") || "all";
        catBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });

    if (truthBtn) truthBtn.addEventListener("click", () => pickPrompt("truth"));
    if (dareBtn) dareBtn.addEventListener("click", () => pickPrompt("dare"));
    if (randomBtn) randomBtn.addEventListener("click", () => pickPrompt(null));
  })();
})();