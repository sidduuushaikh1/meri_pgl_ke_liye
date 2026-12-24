window.MY_SONGS = [
  { title: "Track 01", artist: "Our Playlist", src: "assets/music/1.mp3" },
  { title: "Track 02", artist: "Our Playlist", src: "assets/music/2.mp3" },
  { title: "Track 03", artist: "Our Playlist", src: "assets/music/3.mp3" },
  { title: "Track 04", artist: "Our Playlist", src: "assets/music/4.mp3" },
  { title: "Track 05", artist: "Our Playlist", src: "assets/music/5.mp3" },
  { title: "Track 06", artist: "Our Playlist", src: "assets/music/6.mp3" },
  { title: "Track 07", artist: "Our Playlist", src: "assets/music/7.mp3" },
  { title: "Track 08", artist: "Our Playlist", src: "assets/music/8.mp3" },
  { title: "Track 09", artist: "Our Playlist", src: "assets/music/9.mp3" },
  { title: "Track 10", artist: "Our Playlist", src: "assets/music/10.mp3" },
  { title: "Track 11", artist: "Our Playlist", src: "assets/music/11.mp3" },
  { title: "Track 12", artist: "Our Playlist", src: "assets/music/12.mp3" },
  { title: "Track 13", artist: "Our Playlist", src: "assets/music/13.mp3" },
  { title: "Track 14", artist: "Our Playlist", src: "assets/music/14.mp3" },
  { title: "Track 15", artist: "Our Playlist", src: "assets/music/15.mp3" },
  { title: "Track 16", artist: "Our Playlist", src: "assets/music/16.mp3" }
];

function getRandomSongIndex(excludeIndex) {
  const list = window.MY_SONGS || [];
  if (list.length <= 1) return 0;
  let next;
  do {
    next = Math.floor(Math.random() * list.length);
  } while (next === excludeIndex);
  return next;
}

(function () {
  if (window.__loveMusicPlayerInitialized) return;
  window.__loveMusicPlayerInitialized = true;

  const KEY_INDEX = "love_music_index";
  const KEY_TIME = "love_music_time";
  const KEY_PAUSED = "love_music_paused";

  const audio = document.getElementById("bgAudio");
  const pill = document.getElementById("musicPill");
  const eqBars = document.getElementById("eqBars");
  const pillTitle = document.getElementById("pillTitle");
  const pillArtist = document.getElementById("pillArtist");
  const playPauseBtn = document.getElementById("pillPlayPause");
  const nextBtn = document.getElementById("pillNext");
  const loginForm = document.getElementById("loginForm");
  const passwordInput = document.getElementById("passwordInput");
  const lockBtn = document.getElementById("lockBtn");

  const list = window.MY_SONGS || [];
  if (!audio || !list.length) return;

  let currentIndex = 0;
  let userPaused = sessionStorage.getItem(KEY_PAUSED) === "true";
  let failedCount = 0;
  let lastSavedTs = 0;
  let resumeListenerActive = false;

  const savedIdxRaw = sessionStorage.getItem(KEY_INDEX);
  if (savedIdxRaw !== null && !isNaN(Number(savedIdxRaw))) {
    const parsed = Number(savedIdxRaw);
    currentIndex = parsed >= 0 && parsed < list.length ? parsed : 0;
  } else {
    currentIndex = getRandomSongIndex(-1);
    sessionStorage.setItem(KEY_INDEX, String(currentIndex));
  }

  function isUnlocked() {
    return sessionStorage.getItem("love_unlocked") === "true";
  }

  function saveState(force) {
    const now = Date.now();
    if (!force && now - lastSavedTs < 400) return;
    lastSavedTs = now;
    try {
      sessionStorage.setItem(KEY_INDEX, String(currentIndex));
      if (!isNaN(audio.currentTime)) {
        sessionStorage.setItem(KEY_TIME, String(audio.currentTime));
      }
      sessionStorage.setItem(KEY_PAUSED, userPaused ? "true" : "false");
    } catch (e) {}
  }

  function updateUI(playing) {
    const song = list[currentIndex] || list[0];
    if (pillTitle) pillTitle.textContent = song.title;
    if (pillArtist) pillArtist.textContent = song.artist;
    if (playPauseBtn) playPauseBtn.textContent = playing ? "⏸" : "▶";
    if (eqBars) eqBars.classList.toggle("paused", !playing);

    if (pill && isUnlocked()) {
      pill.classList.remove("hidden");
    }

    window.dispatchEvent(
      new CustomEvent("musicStateChange", {
        detail: { index: currentIndex, song, playing }
      })
    );
  }

  function loadSong(index, seekTime) {
    currentIndex = ((index % list.length) + list.length) % list.length;
    const song = list[currentIndex];
    sessionStorage.setItem(KEY_INDEX, String(currentIndex));

    if (audio.getAttribute("src") !== song.src) {
      audio.src = song.src;
      audio.load();
    }

    if (typeof seekTime === "number" && !isNaN(seekTime) && seekTime > 0) {
      const applySeek = () => {
        if (audio.duration && seekTime < audio.duration - 1) {
          audio.currentTime = seekTime;
        }
      };
      if (audio.readyState >= 1) {
        applySeek();
      } else {
        audio.addEventListener("loadedmetadata", applySeek, { once: true });
      }
    }

    updateUI(!audio.paused);
  }

  function attachFirstTapResume() {
    if (resumeListenerActive) return;
    resumeListenerActive = true;

    const resumeHandler = (e) => {
      if (e.target && e.target.closest && e.target.closest("#musicPill")) return;
      if (!isUnlocked() || userPaused) {
        cleanup();
        return;
      }
      audio
        .play()
        .then(() => {
          failedCount = 0;
          updateUI(true);
          cleanup();
        })
        .catch(() => {});
    };

    function cleanup() {
      resumeListenerActive = false;
      document.removeEventListener("pointerdown", resumeHandler, true);
      document.removeEventListener("touchstart", resumeHandler, true);
      document.removeEventListener("click", resumeHandler, true);
      document.removeEventListener("keydown", resumeHandler, true);
    }

    document.addEventListener("pointerdown", resumeHandler, true);
    document.addEventListener("touchstart", resumeHandler, true);
    document.addEventListener("click", resumeHandler, true);
    document.addEventListener("keydown", resumeHandler, true);
  }

  function tryPlay() {
    if (!isUnlocked() || userPaused) {
      updateUI(false);
      return;
    }

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          failedCount = 0;
          updateUI(true);
          saveState(true);
        })
        .catch(() => {
          updateUI(false);
          attachFirstTapResume();
        });
    }
  }

  function playSongByIndex(index, resetTime) {
    userPaused = false;
    failedCount = 0;
    sessionStorage.setItem(KEY_PAUSED, "false");
    if (resetTime) {
      sessionStorage.setItem(KEY_TIME, "0");
    }
    loadSong(index, resetTime ? 0 : undefined);
    tryPlay();
  }

  function playNextSequential() {
    sessionStorage.setItem(KEY_TIME, "0");
    loadSong((currentIndex + 1) % list.length, 0);
    if (!userPaused) tryPlay();
  }

  function playNextRandom() {
    userPaused = false;
    sessionStorage.setItem(KEY_PAUSED, "false");
    sessionStorage.setItem(KEY_TIME, "0");
    loadSong(getRandomSongIndex(currentIndex), 0);
    tryPlay();
  }

  audio.addEventListener("play", () => {
    failedCount = 0;
    updateUI(true);
  });

  audio.addEventListener("pause", () => {
    updateUI(false);
    saveState(true);
  });

  audio.addEventListener("timeupdate", () => {
    saveState(false);
  });

  audio.addEventListener("ended", () => {
    playNextSequential();
  });

  audio.addEventListener("error", () => {
    failedCount += 1;
    if (failedCount < list.length) {
      sessionStorage.setItem(KEY_TIME, "0");
      loadSong((currentIndex + 1) % list.length, 0);
      if (isUnlocked() && !userPaused) {
        tryPlay();
      }
    } else {
      updateUI(false);
    }
  });

  if (playPauseBtn) {
    playPauseBtn.addEventListener("click", () => {
      if (audio.paused) {
        userPaused = false;
        sessionStorage.setItem(KEY_PAUSED, "false");
        tryPlay();
      } else {
        userPaused = true;
        sessionStorage.setItem(KEY_PAUSED, "true");
        audio.pause();
        updateUI(false);
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      playNextRandom();
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", () => {
      const val = passwordInput ? passwordInput.value.trim().toLowerCase() : "";
      if (val === "junnuuu") {
        userPaused = false;
        sessionStorage.setItem(KEY_PAUSED, "false");
        if (pill) pill.classList.remove("hidden");
        const savedTime = parseFloat(sessionStorage.getItem(KEY_TIME) || "0") || 0;
        loadSong(currentIndex, savedTime);
        audio
          .play()
          .then(() => {
            failedCount = 0;
            updateUI(true);
          })
          .catch(() => attachFirstTapResume());
      }
    });
  }

  if (lockBtn) {
    lockBtn.addEventListener("click", () => {
      saveState(true);
      audio.pause();
    });
  }

  window.addEventListener("pagehide", () => saveState(true));
  window.addEventListener("beforeunload", () => saveState(true));

  window.startLoveMusic = function () {
    userPaused = false;
    sessionStorage.setItem(KEY_PAUSED, "false");
    if (pill) pill.classList.remove("hidden");
    tryPlay();
  };
  window.playSongByIndex = function (idx) {
    playSongByIndex(idx, true);
  };
  window.getCurrentSongIndex = function () {
    return currentIndex;
  };

  // Initial audio setup
  const savedTime = parseFloat(sessionStorage.getItem(KEY_TIME) || "0") || 0;
  loadSong(currentIndex, savedTime);

  if (isUnlocked()) {
    if (pill) pill.classList.remove("hidden");
    if (!userPaused) {
      tryPlay();
    } else {
      updateUI(false);
    }
  }

  // ========================================================
  // SEAMLESS PAGE SWITCHER (0.0s gap — Audio bina ruke chalega)
  // ========================================================
  const SHARED_CSS = ["style.css", "animations.css", "responsive.css"];
  const SHARED_JS = ["main.js", "music-player.js", "celebrations.js", "animations.js"];
  const KEEP_IDS = new Set(["hearts-container", "confetti-container", "musicPill", "bgAudio"]);

  let pageIntervals = [];
  let trackingPageTimers = false;
  let isNavigating = false;

  const nativeSetInterval = window.setInterval.bind(window);
  window.setInterval = function () {
    const id = nativeSetInterval.apply(window, arguments);
    if (trackingPageTimers) {
      pageIntervals.push(id);
    }
    return id;
  };

  function clearPageTimers() {
    pageIntervals.forEach((id) => clearInterval(id));
    pageIntervals = [];
  }

  function isSharedAsset(path, sharedList) {
    if (!path) return false;
    const clean = path.split("?")[0].toLowerCase();
    return sharedList.some((name) => clean.endsWith("/" + name) || clean === name);
  }

  function isPreservedNode(node) {
    if (!node || node.nodeType !== 1) return false;
    if (KEEP_IDS.has(node.id)) return true;
    if (node.tagName === "HEADER" && node.classList.contains("navbar")) return true;
    if (node.tagName === "SCRIPT") return true;
    return false;
  }

  function getFileName(urlStr) {
    try {
      const u = new URL(urlStr, window.location.href);
      const parts = u.pathname.split("/").filter(Boolean);
      const last = parts[parts.length - 1] || "index.html";
      return last.includes(".") ? last.toLowerCase() : "index.html";
    } catch (e) {
      return "index.html";
    }
  }

  function updateNavbarActive(targetUrl) {
    const file = getFileName(targetUrl);
    const navLinksWrap = document.getElementById("navLinks");
    if (navLinksWrap) {
      navLinksWrap.classList.remove("active", "open", "show");
    }
    document.querySelectorAll(".nav-links a[href]").forEach((a) => {
      const linkFile = getFileName(a.getAttribute("href"));
      a.classList.toggle("active", linkFile === file);
    });
  }

  function syncStyles(doc) {
    document.head.querySelectorAll('link[rel="stylesheet"]').forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (!isSharedAsset(href, SHARED_CSS) && !href.includes("fonts.googleapis.com")) {
        link.remove();
      }
    });
    document.head.querySelectorAll("style").forEach((s) => s.remove());

    const loadPromises = [];
    doc.head.querySelectorAll('link[rel="stylesheet"]').forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (!isSharedAsset(href, SHARED_CSS) && !href.includes("fonts.googleapis.com")) {
        const newLink = document.createElement("link");
        newLink.rel = "stylesheet";
        newLink.href = href;
        loadPromises.push(
          new Promise((resolve) => {
            newLink.onload = resolve;
            newLink.onerror = resolve;
            setTimeout(resolve, 600);
          })
        );
        document.head.appendChild(newLink);
      }
    });

    doc.head.querySelectorAll("style").forEach((styleTag) => {
      const newStyle = document.createElement("style");
      newStyle.textContent = styleTag.textContent;
      document.head.appendChild(newStyle);
    });

    return Promise.all(loadPromises);
  }

  function runPageScripts(doc) {
    document.querySelectorAll("script[data-spa-page-script]").forEach((s) => s.remove());

    const scriptsToRun = [];
    doc.querySelectorAll("script[src]").forEach((s) => {
      const src = s.getAttribute("src") || "";
      if (!isSharedAsset(src, SHARED_JS)) {
        scriptsToRun.push(src);
      }
    });

    return scriptsToRun.reduce((chain, src) => {
      return chain.then(
        () =>
          new Promise((resolve) => {
            const script = document.createElement("script");
            script.src = src;
            script.setAttribute("data-spa-page-script", "true");
            trackingPageTimers = true;
            script.onload = () => {
              trackingPageTimers = false;
              resolve();
            };
            script.onerror = () => {
              trackingPageTimers = false;
              resolve();
            };
            document.body.appendChild(script);
          })
      );
    }, Promise.resolve());
  }

  async function navigateWithoutReload(url, pushHistory) {
    if (isNavigating) return;
    isNavigating = true;

    try {
      const res = await fetch(url, { cache: "no-cache" });
      if (!res.ok) throw new Error("Fetch failed");
      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, "text/html");

      clearPageTimers();
      await syncStyles(doc);

      Array.from(document.body.children).forEach((el) => {
        if (!isPreservedNode(el)) {
          el.remove();
        }
      });

      const anchor = document.getElementById("musicPill");
      Array.from(doc.body.children).forEach((el) => {
        if (!isPreservedNode(el)) {
          const imported = document.importNode(el, true);
          if (anchor && anchor.parentNode === document.body) {
            document.body.insertBefore(imported, anchor);
          } else {
            document.body.appendChild(imported);
          }
        }
      });

      if (isUnlocked()) {
        document.querySelectorAll("#loginGate, .login-gate").forEach((gate) => {
          gate.classList.add("hidden");
          gate.style.display = "none";
        });
        document.querySelectorAll("main, footer, #mainSite, #homeContent").forEach((el) => {
          el.classList.remove("hidden");
        });
      }

      document.title = doc.title || document.title;
      document.body.style.overflow = "";
      updateNavbarActive(url);

      if (pushHistory) {
        window.history.pushState({ spaUrl: url }, "", url);
      }

      await runPageScripts(doc);
      window.scrollTo(0, 0);
    } catch (err) {
      saveState(true);
      window.location.href = url;
    } finally {
      isNavigating = false;
    }
  }

  if (window.location.protocol !== "file:") {
    document.addEventListener("click", (e) => {
      const link = e.target && e.target.closest ? e.target.closest("a[href]") : null;
      if (!link) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      if (link.target && link.target !== "_self") return;

      const rawHref = link.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
        return;
      }

      const targetUrl = new URL(rawHref, window.location.href);
      if (targetUrl.origin !== window.location.origin) return;
      if (!targetUrl.pathname.endsWith(".html") && !targetUrl.pathname.endsWith("/")) return;

      e.preventDefault();
      if (targetUrl.href === window.location.href) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      navigateWithoutReload(targetUrl.href, true);
    });

    window.addEventListener("popstate", () => {
      navigateWithoutReload(window.location.href, false);
    });
  }
})();