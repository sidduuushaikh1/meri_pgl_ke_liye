(function () {
  // ========================================================
  // 1. LIVE SPECIAL DAY COUNTDOWNS
  // ========================================================
  function getNextAnnualDate(monthIndex, day, hour, minute) {
    const now = new Date();
    let target = new Date(now.getFullYear(), monthIndex, day, hour, minute, 0);
    if (target.getTime() <= now.getTime()) {
      target = new Date(now.getFullYear() + 1, monthIndex, day, hour, minute, 0);
    }
    return target;
  }

  function getNextMonthly14th() {
    const now = new Date();
    let target = new Date(now.getFullYear(), now.getMonth(), 14, 11, 34, 0);
    if (target.getTime() <= now.getTime()) {
      target = new Date(now.getFullYear(), now.getMonth() + 1, 14, 11, 34, 0);
    }
    return target;
  }

  function formatDiff(targetDate) {
    const diffMs = Math.max(0, targetDate.getTime() - Date.now());
    const totalSec = Math.floor(diffMs / 1000);
    const d = Math.floor(totalSec / 86400);
    const h = Math.floor((totalSec % 86400) / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return `${d}d : ${pad(h)}h : ${pad(m)}m : ${pad(s)}s`;
  }

  function updateAllCountdowns() {
    const propEl = document.getElementById("cdProposal");
    if (!propEl) return;

    const friendEl = document.getElementById("cdFriendship");
    const bdayEl = document.getElementById("cdBirthday");
    const monthEl = document.getElementById("cdMonthly");

    propEl.textContent = formatDiff(getNextAnnualDate(4, 14, 11, 34)); // 14 May, 11:34 AM
    if (friendEl) friendEl.textContent = formatDiff(getNextAnnualDate(4, 5, 17, 50)); // 05 May, 5:50 PM
    if (bdayEl) bdayEl.textContent = formatDiff(getNextAnnualDate(7, 7, 0, 0)); // 07 Aug, 12:00 AM
    if (monthEl) monthEl.textContent = formatDiff(getNextMonthly14th());
  }

  updateAllCountdowns();
  if (!window.__specialDaysTimer) {
    window.__specialDaysTimer = setInterval(updateAllCountdowns, 1000);
  }

  // ========================================================
  // 2. CHAPTER 1 TO 4 STORY REPLAY
  // ========================================================
  const CHAPTERS = [
    "Scene 1 • 05 May 2023, 5:50 PM — Humari dosti shuru hui. Tab nahi pata tha ki tum itni khaas ban jaogi.",
    "Scene 2 • 06 May – 13 May 2023 — Sirf 9 din ki baaton, hasi-mazaak aur sukoon ne samjha diya ki tum hi meri jaan ho.",
    "Scene 3 • 14 May 2023, 11:34 AM — Dil ki baat bol di aur zindagi ka sabse khoobsurat faisla le liya, mera baccha 💍",
    "Scene 4 • Today & Forever — Har guzarte din ke saath mera pyaar tumhare liye aur badhta ja raha hai, mera betu ❤️"
  ];

  const tagEl = document.getElementById("storyChapterTag");
  const textEl = document.getElementById("storySceneText");
  const dots = document.querySelectorAll("#storyDots .story-dot");
  const prevBtn = document.getElementById("prevChapterBtn");
  const nextBtn = document.getElementById("nextChapterBtn");

  let chapterIdx = 0;

  function renderChapter() {
    if (!tagEl || !textEl) return;
    tagEl.textContent = `Chapter ${chapterIdx + 1} of ${CHAPTERS.length}`;
    textEl.textContent = CHAPTERS[chapterIdx];

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i <= chapterIdx);
    });

    if (prevBtn) {
      prevBtn.style.display = chapterIdx > 0 ? "inline-flex" : "none";
    }
    if (nextBtn) {
      nextBtn.textContent =
        chapterIdx === CHAPTERS.length - 1 ? "Replay Chapter 1 ↺" : "Next Chapter →";
    }
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      chapterIdx = (chapterIdx + 1) % CHAPTERS.length;
      renderChapter();
      if (chapterIdx === CHAPTERS.length - 1 && typeof window.launchConfetti === "function") {
        window.launchConfetti();
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (chapterIdx > 0) {
        chapterIdx--;
        renderChapter();
      }
    });
  }

  renderChapter();

  // ========================================================
  // 3. "WILL YOU STILL SAY YES, AREEBA?" INTERACTIVE GAME
  // ========================================================
  const arena = document.getElementById("yesNoArena");
  const yesBtn = document.getElementById("yesAlwaysBtn");
  const noBtn = document.getElementById("noRunawayBtn");
  const teaseEl = document.getElementById("noTeaseNote");
  const yesMsg = document.getElementById("yesAnswerMsg");

  const TEASES = [
    "Arre mera baccha, 'No' option sirf dikhane ke liye hai 😉",
    "Pakad ke dikhao toh maanu, meri jaan! 😜",
    "Soch lo mera betu — dil toh 'YES' hi bol raha hai ❤️",
    "Yeh button kabhi click nahi hoga, seedha YES dabao 💍"
  ];

  let dodgeCount = 0;

  function dodgeNoButton() {
    if (!arena || !noBtn) return;
    const maxX = Math.max(40, Math.min(140, arena.clientWidth / 2 - 70));
    const maxY = 38;
    const randX = Math.round((Math.random() * 2 - 1) * maxX);
    const randY = Math.round((Math.random() * 2 - 1) * maxY);

    noBtn.style.transform = `translate(${randX}px, ${randY}px)`;
    if (teaseEl) {
      teaseEl.textContent = TEASES[dodgeCount % TEASES.length];
    }
    dodgeCount++;
  }

  if (noBtn) {
    noBtn.addEventListener("mouseenter", dodgeNoButton);
    noBtn.addEventListener("touchstart", (e) => {
      e.preventDefault();
      dodgeNoButton();
    }, { passive: false });
    noBtn.addEventListener("click", (e) => {
      e.preventDefault();
      dodgeNoButton();
    });
  }

  if (yesBtn) {
    yesBtn.addEventListener("click", () => {
      if (yesMsg) yesMsg.classList.add("show");
      if (teaseEl) teaseEl.textContent = "";
      if (noBtn) noBtn.style.display = "none";
      yesBtn.textContent = "She Said YES Forever! 💍❤️";
      if (typeof window.launchConfetti === "function") window.launchConfetti();
    });
  }
})();