(function () {
  if (window.__loveMainInitialized) return;
  window.__loveMainInitialized = true;

  const SECRET_PASSWORD = "junnuuu";
  const UNLOCK_KEY = "love_unlocked";
  const DAILY_QUOTE_KEY = "areeba_saeed_daily_quote_date";

  const EXTRA_PAGES = [
    { href: "secret-room.html", label: "🚪 Secret Game Room" },
    { href: "coupons.html", label: "🎟️ Love Coupons" },
    { href: "love-jar.html", label: "🫙 Love Jar" },
    { href: "voice-notes.html", label: "🎙️ Voice Notes" },
    { href: "wheel.html", label: "🎡 Spin The Wheel" },
    { href: "capsule.html", label: "⏳ Time Capsule" },
    { href: "firsts.html", label: "🃏 Our Firsts" },
    { href: "scratch.html", label: "✨ Scratch Cards" },
    { href: "game.html", label: "🎮 Catch The Hearts" },
    { href: "polaroid.html", label: "📸 Polaroid Maker" },
    { href: "ping.html", label: "💓 Mood Ping" },
    { href: "matrix-love.html", label: "💓 Matrix Love" },
  ];

  const DAILY_QUOTES = [
    "Good day meri jaan ❤️ Yaad rakhna, tumhari smile mera sabse favourite nazara hai.",
    "Mera baccha, aaj chahe din kaisa bhi ho — tumhara Saeed hamesha tumhari team mein hai 🤍",
    "Mera betu, paani peena mat bhoolna aur apna khayal rakhna — tum mere liye bahut precious ho ✨",
    "05 May se lekar aaj tak, meri zindagi ka sabse khoobsurat hissa sirf tum ho meri jaan 💖",
    "Agar aaj thoda thak jao mera baccha, toh aankhein band karke bas yeh yaad rakhna ki main yahin hoon 🫂",
    "Mera betu, tum jis cheez par bhi mehnat kar rahi ho uspe mujhe poora yakeen hai — proud of you! 🌟",
    "Bas ek chhota sa daily reminder: aaj bhi mera pyaar tumhare liye kal se zyada hai meri jaan ❤️",
    "Mera baccha, aaj thoda extra muskura do — tum muskurati ho toh sab kuch theek lagta hai 😊",
    "Chahe duniya mein kitna bhi shor ho, mera sukoon sirf tumhari baaton mein hai mera betu 🌙",
    "Meri jaan, tum sirf meri mohabbat nahi, meri sabse achi dost aur meri poori duniya ho 💍",
    "Aaj ka cute order: overthinking band karo mera baccha, aur mujhe ek pyaara sa text bhejo 😉",
    "Mera betu, jab bhi lage ki din boring hai, Secret Game Room khol kar koi game khel lena 🎮💖",
    "Har subah meri pehli dua yahi hoti hai ki meri jaan hamesha khush aur safe rahe 🤲❤️",
    "Mera baccha, tumhari har chhoti si baat mujhe bahut pyaari lagti hai — never change ✨",
    "Forever bhi kam padega tumhare saath waqt bitane ke liye, meri jaan ♾️❤️"
  ];

  let deferredInstallPrompt = null;

  function isUnlocked() {
    return sessionStorage.getItem(UNLOCK_KEY) === "true";
  }

  function getCurrentFile() {
    const parts = window.location.pathname.split("/").filter(Boolean);
    const last = parts[parts.length - 1] || "index.html";
    return last.includes(".") ? last.toLowerCase() : "index.html";
  }

  // ========================================================
  // 1. PWA REGISTRATION & INSTALL SUPPORT
  // ========================================================
  function initPWA() {
    if (!document.querySelector('link[rel="manifest"]')) {
      const link = document.createElement("link");
      link.rel = "manifest";
      link.href = "manifest.json";
      document.head.appendChild(link);
    }

    if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      const installBtn = document.getElementById("pwaInstallBtn");
      if (installBtn) installBtn.style.display = "block";
    });

    window.addEventListener("appinstalled", () => {
      deferredInstallPrompt = null;
      const installBtn = document.getElementById("pwaInstallBtn");
      if (installBtn) installBtn.style.display = "none";
    });
  }

  // ========================================================
  // 2. DAILY LOVE QUOTE TOAST (ONCE PER DAY)
  // ========================================================
  function showDailyQuoteIfNeeded() {
    if (!isUnlocked()) return;
    const today = new Date();
    const dateKey = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;

    try {
      if (localStorage.getItem(DAILY_QUOTE_KEY) === dateKey) return;
      localStorage.setItem(DAILY_QUOTE_KEY, dateKey);
    } catch (e) {}

    const dayIndex = (today.getDate() + today.getMonth() * 31 + today.getFullYear()) % DAILY_QUOTES.length;
    const quoteText = DAILY_QUOTES[dayIndex];

    const existing = document.getElementById("dailyLoveToast");
    if (existing) existing.remove();

    const toast = document.createElement("div");
    toast.id = "dailyLoveToast";
    toast.className = "daily-love-toast";
    toast.innerHTML = `
      <div class="daily-toast-head">
        <span>💌 Today's Note For Meri Jaan</span>
        <button type="button" class="daily-toast-close" aria-label="Close">✕</button>
      </div>
      <p>${quoteText}</p>
    `;

    const closeToast = () => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 350);
    };

    toast.querySelector(".daily-toast-close").addEventListener("click", closeToast);
    document.body.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add("show"));
    setTimeout(closeToast, 11000);
  }

  // ========================================================
  // 3. HIDDEN EASTER EGG (5 TAPS ON BRAND OR TYPE "saeed")
  // ========================================================
  function launchPetalRain() {
    const emojis = ["🌹", "🌸", "💖", "✨", "❤️"];
    for (let i = 0; i < 36; i++) {
      const petal = document.createElement("span");
      petal.className = "easter-petal";
      petal.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      petal.style.left = `${Math.random() * 100}vw`;
      petal.style.fontSize = `${16 + Math.random() * 18}px`;
      petal.style.animationDuration = `${3 + Math.random() * 3.2}s`;
      petal.style.animationDelay = `${Math.random() * 1.1}s`;
      document.body.appendChild(petal);
      setTimeout(() => petal.remove(), 6800);
    }
  }

  function triggerEasterEgg() {
    if (!isUnlocked()) return;
    launchPetalRain();
    if (typeof window.launchConfetti === "function") window.launchConfetti();

    const oldModal = document.getElementById("easterEggModal");
    if (oldModal) oldModal.remove();

    const modal = document.createElement("div");
    modal.id = "easterEggModal";
    modal.className = "easter-modal";
    modal.innerHTML = `
      <div class="glass-card easter-modal-card">
        <button type="button" class="easter-close" aria-label="Close">✕</button>
        <div class="easter-big-emoji">🌹👑💖</div>
        <h2>Secret Unlocked, Mera Baccha!</h2>
        <p>
          Tumne is website ka sabse chhupa hua secret dhoondh liya, mera betu! 🥹❤️<br /><br />
          Bas yeh batana tha ki is poori duniya mein meri sabse badi khushi tum ho, meri jaan.
          Har saal, har pal, har dua mein sirf tumhara naam hai — aur hamesha rahega.
        </p>
        <div class="easter-sign">— Hamesha Sirf Tumhara Saeed ❤️</div>
      </div>
    `;

    const closeModal = () => modal.remove();
    modal.querySelector(".easter-close").addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.body.appendChild(modal);
  }

  function initEasterEgg() {
    const brand = document.querySelector(".nav-brand");
    let tapCount = 0;
    let tapTimer = null;

    if (brand) {
      brand.addEventListener("click", (e) => {
        tapCount += 1;
        clearTimeout(tapTimer);
        if (tapCount >= 5) {
          e.preventDefault();
          e.stopPropagation();
          tapCount = 0;
          triggerEasterEgg();
        } else {
          tapTimer = setTimeout(() => {
            tapCount = 0;
          }, 1400);
        }
      });
    }

    let keyBuffer = "";
    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key.length === 1) {
        keyBuffer = (keyBuffer + e.key.toLowerCase()).slice(-5);
        if (keyBuffer === "saeed") {
          keyBuffer = "";
          triggerEasterEgg();
        }
      }
    });
  }

  // ========================================================
  // 4. LOGIN GATE & UNLOCK SYSTEM (index.html)
  // ========================================================
  function showUnlockedSite(justUnlocked) {
    document.querySelectorAll("#loginGate, .login-gate").forEach((gate) => {
      gate.classList.add("hidden");
      gate.style.display = "none";
    });

    document.querySelectorAll("main, footer, #mainSite, #homeContent, .navbar").forEach((el) => {
      el.classList.remove("hidden");
      if (el.style.display === "none") el.style.display = "";
    });

    const pill = document.getElementById("musicPill");
    if (pill) pill.classList.remove("hidden");

    if (justUnlocked) {
      if (typeof window.startLoveMusic === "function") {
        window.startLoveMusic();
      }
      if (typeof window.launchConfetti === "function") {
        window.launchConfetti();
      }
      setTimeout(showDailyQuoteIfNeeded, 900);
    }
  }

  function initLoginGate() {
    const loginGate = document.getElementById("loginGate") || document.querySelector(".login-gate");
    const loginForm = document.getElementById("loginForm");
    const passwordInput = document.getElementById("passwordInput");
    const errorEl =
      document.getElementById("loginError") ||
      document.getElementById("errorMsg") ||
      document.querySelector(".login-error");
    const togglePassBtn = document.getElementById("togglePassword");

    if (isUnlocked()) {
      showUnlockedSite(false);
      setTimeout(showDailyQuoteIfNeeded, 1100);
    }

    if (togglePassBtn && passwordInput) {
      togglePassBtn.addEventListener("click", () => {
        const isPass = passwordInput.type === "password";
        passwordInput.type = isPass ? "text" : "password";
        togglePassBtn.textContent = isPass ? "🙈" : "👁️";
      });
    }

    if (loginForm && passwordInput) {
      loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const entered = passwordInput.value.trim().toLowerCase();

        if (entered === SECRET_PASSWORD) {
          sessionStorage.setItem(UNLOCK_KEY, "true");
          if (errorEl) {
            errorEl.textContent = "";
            errorEl.classList.add("hidden");
          }
          showUnlockedSite(true);
        } else {
          if (errorEl) {
            errorEl.textContent = "Galat password mera baccha! Apna special secret word daalo 😉";
            errorEl.classList.remove("hidden");
            errorEl.style.display = "block";
          }
          if (loginGate) {
            const card = loginGate.querySelector(".login-card, .glass-card") || loginForm;
            card.classList.remove("shake");
            void card.offsetWidth;
            card.classList.add("shake");
          }
          passwordInput.value = "";
          passwordInput.focus();
        }
      });
    }
  }

  // ========================================================
  // 5. NAVBAR, MOBILE MENU, SCROLL & LOCK BUTTON
  // ========================================================
  function initNavbar() {
    const navbar = document.querySelector(".navbar");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const lockBtn = document.getElementById("lockBtn");

    function closeMobileMenu() {
      if (!navLinks) return;
      navLinks.classList.remove("active", "open", "show");
      if (menuToggle) menuToggle.textContent = "☰";
    }

    if (menuToggle && navLinks) {
      menuToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        const willOpen = !navLinks.classList.contains("active");
        navLinks.classList.toggle("active", willOpen);
        navLinks.classList.toggle("open", willOpen);
        navLinks.classList.toggle("show", willOpen);
        menuToggle.textContent = willOpen ? "✕" : "☰";
      });

      navLinks.addEventListener("click", (e) => {
        if (e.target && e.target.closest && e.target.closest("a[href]")) {
          closeMobileMenu();
        }
      });

      document.addEventListener("click", (e) => {
        if (navbar && !navbar.contains(e.target)) {
          closeMobileMenu();
        }
      });
    }

    if (navbar) {
      const onScroll = () => {
        navbar.classList.toggle("scrolled", window.scrollY > 20);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    if (lockBtn) {
      lockBtn.addEventListener("click", () => {
        sessionStorage.removeItem(UNLOCK_KEY);
        const audio = document.getElementById("bgAudio");
        if (audio) audio.pause();
        window.location.replace("index.html");
      });
    }

    const currentFile = getCurrentFile();
    if (navLinks) {
      navLinks.querySelectorAll("a[href]").forEach((a) => {
        const href = (a.getAttribute("href") || "").split("?")[0].toLowerCase();
        a.classList.toggle("active", href === currentFile);
      });
    }
  }

  // ========================================================
  // 6. AUTO "SURPRISES ✨" DROPDOWN (ALL 12 PAGES + PWA)
  // ========================================================
  function initSurprisesDropdown() {
    const navbar = document.querySelector(".navbar");
    const navLinks = document.getElementById("navLinks");
    if (!navLinks || document.getElementById("surprisesDropdown")) return;

    const extraHrefs = new Set(EXTRA_PAGES.map((p) => p.href));

    navLinks.querySelectorAll("a[href]").forEach((a) => {
      const href = (a.getAttribute("href") || "").toLowerCase();
      if (extraHrefs.has(href) && a.parentElement) {
        a.parentElement.remove();
      }
    });

    const currentFile = getCurrentFile();
    const li = document.createElement("li");
    li.className = "nav-dropdown";
    li.id = "surprisesDropdown";

    const linksHtml = EXTRA_PAGES.map(
      (p) => `<a href="${p.href}" class="${currentFile === p.href ? "active" : ""}">${p.label}</a>`
    ).join("");

    // Style navbar ke andar hai taaki seamless page switch par kabhi delete na ho
    li.innerHTML = `
      <style id="surprisesDropdownStyle">
        .nav-dropdown { position: relative; list-style: none; }
        .nav-drop-btn {
          background: rgba(232, 180, 160, 0.14);
          border: 1px solid rgba(232, 180, 160, 0.34);
          color: var(--rose-gold-bright, #f6d3c4);
          padding: 7px 14px;
          border-radius: 999px;
          font-family: inherit;
          font-size: 0.86rem;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
          transition: 0.25s ease;
        }
        .nav-drop-btn:hover,
        .nav-dropdown.open .nav-drop-btn {
          background: rgba(214, 90, 122, 0.28);
          color: #fff;
        }
        .nav-drop-menu {
          position: absolute;
          top: calc(100% + 10px);
          right: 0;
          min-width: 215px;
          max-height: 70vh;
          overflow-y: auto;
          padding: 8px;
          border-radius: 16px;
          background: rgba(24, 8, 18, 0.97);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(232, 180, 160, 0.32);
          box-shadow: 0 18px 40px rgba(0, 0, 0, 0.58);
          display: none;
          flex-direction: column;
          gap: 4px;
          z-index: 3000;
        }
        .nav-dropdown.open .nav-drop-menu { display: flex; }
        .nav-drop-menu a,
        .nav-install-btn {
          display: block;
          width: 100%;
          text-align: left;
          padding: 9px 12px;
          border-radius: 10px;
          color: #fff5f7;
          text-decoration: none;
          font-family: inherit;
          font-size: 0.88rem;
          background: transparent;
          border: none;
          cursor: pointer;
          transition: background 0.2s ease;
        }
        .nav-drop-menu a:hover,
        .nav-drop-menu a.active,
        .nav-install-btn:hover {
          background: rgba(232, 180, 160, 0.18);
          color: var(--rose-gold-bright, #f6d3c4);
        }
        .nav-install-btn {
          display: none;
          margin-top: 4px;
          border-top: 1px solid rgba(232, 180, 160, 0.2);
          color: var(--gold-accent, #f2c98a);
          font-weight: 600;
        }

        /* Daily Love Quote Toast */
        .daily-love-toast {
          position: fixed;
          top: 84px;
          right: 20px;
          max-width: 340px;
          width: calc(100% - 40px);
          padding: 16px 18px;
          border-radius: 18px;
          background: rgba(26, 9, 19, 0.94);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(232, 180, 160, 0.42);
          box-shadow: 0 16px 38px rgba(0, 0, 0, 0.55);
          z-index: 3500;
          opacity: 0;
          transform: translateY(-16px);
          transition: opacity 0.35s ease, transform 0.35s ease;
        }
        .daily-love-toast.show {
          opacity: 1;
          transform: translateY(0);
        }
        .daily-toast-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 8px;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.5px;
          color: var(--gold-accent, #f2c98a);
          text-transform: uppercase;
        }
        .daily-toast-close {
          background: transparent;
          border: none;
          color: #d9bcc6;
          cursor: pointer;
          font-size: 0.95rem;
        }
        .daily-love-toast p {
          margin: 0;
          font-size: 0.9rem;
          line-height: 1.5;
          color: #fff;
        }

        /* Easter Egg Modal & Rose Petals */
        .easter-modal {
          position: fixed;
          inset: 0;
          background: rgba(8, 3, 7, 0.84);
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          z-index: 4000;
        }
        .easter-modal-card {
          max-width: 520px;
          width: 100%;
          padding: 34px 26px;
          border-radius: 24px;
          text-align: center;
          position: relative;
          border: 1.5px solid var(--rose-gold, #e8b4a0);
        }
        .easter-close {
          position: absolute;
          top: 14px;
          right: 16px;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 1px solid rgba(232, 180, 160, 0.35);
          background: rgba(255, 255, 255, 0.08);
          color: #fff;
          cursor: pointer;
        }
        .easter-big-emoji {
          font-size: 2.8rem;
          margin-bottom: 10px;
        }
        .easter-modal-card h2 {
          color: var(--gold-accent, #f2c98a);
          margin: 0 0 12px;
          font-size: 1.55rem;
        }
        .easter-modal-card p {
          color: #fff;
          line-height: 1.7;
          font-size: 0.96rem;
          margin: 0 0 18px;
        }
        .easter-sign {
          color: var(--rose-gold-bright, #f6d3c4);
          font-weight: 600;
        }
        .easter-petal {
          position: fixed;
          top: -40px;
          z-index: 4200;
          pointer-events: none;
          animation: petalFall linear forwards;
        }
        @keyframes petalFall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(110vh) rotate(360deg); opacity: 0.2; }
        }

        @media (max-width: 960px) {
          .nav-drop-menu {
            position: static;
            margin-top: 8px;
            width: 100%;
            max-height: 55vh;
            box-shadow: none;
          }
        }
      </style>
      <button type="button" class="nav-drop-btn" id="surprisesDropBtn">Surprises ✨ ▾</button>
      <div class="nav-drop-menu" id="surprisesDropMenu">
        ${linksHtml}
        <button type="button" class="nav-install-btn" id="pwaInstallBtn">📲 Install As App</button>
      </div>
    `;

    const lockLi = document.getElementById("lockBtn")?.parentElement;
    if (lockLi && lockLi.parentElement === navLinks) {
      navLinks.insertBefore(li, lockLi);
    } else {
      navLinks.appendChild(li);
    }

    const dropBtn = li.querySelector("#surprisesDropBtn");
    const installBtn = li.querySelector("#pwaInstallBtn");

    dropBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      li.classList.toggle("open");
    });

    li.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        li.classList.remove("open");
      });
    });

    if (installBtn) {
      if (deferredInstallPrompt) installBtn.style.display = "block";
      installBtn.addEventListener("click", async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
        installBtn.style.display = "none";
        li.classList.remove("open");
      });
    }

    document.addEventListener("click", (e) => {
      if (!li.contains(e.target)) {
        li.classList.remove("open");
      }
    });

    if (navbar) {
      navbar.style.overflow = "visible";
    }
  }

  // ========================================================
  // 7. GLOBAL LIVE CLOCK UPDATER (HOME + ALL PAGES)
  // ========================================================
  function updateGlobalLiveClock() {
    const el =
      document.getElementById("liveClockText") ||
      document.getElementById("liveClock") ||
      document.getElementById("liveTime");
    if (!el) return;

    const now = new Date();
    const dateStr = now.toLocaleDateString("en-IN", {
      weekday: "short",
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
    const timeStr = now.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    });
    el.textContent = `${dateStr} • ${timeStr}`;
  }

  function initGlobalClock() {
    updateGlobalLiveClock();
    setInterval(updateGlobalLiveClock, 1000);
  }

  // ========================================================
  // INITIALIZE EVERYTHING
  // ========================================================
  function initAll() {
    initPWA();
    initLoginGate();
    initNavbar();
    initSurprisesDropdown();
    initEasterEgg();
    initGlobalClock();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }
  // ========================================================
// AUTO-REMOVE OLD NAVBAR LINKS ON ALL PAGES
// ========================================================
(function () {
  function removeHiddenNavLinks() {
    document
      .querySelectorAll(
        '#navLinks a[href="journey.html"], #navLinks a[href="proposal.html"], #navLinks a[href="open-when.html"]'
      )
      .forEach((a) => {
        if (a.parentElement) a.parentElement.remove();
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", removeHiddenNavLinks);
  } else {
    removeHiddenNavLinks();
  }
})();
})();