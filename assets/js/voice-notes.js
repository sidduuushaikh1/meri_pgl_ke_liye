(function () {
  const VOICE_NOTES = [
    {
      id: "v1",
      title: "☀️ Good Morning, Junnuuu",
      desc: "Subah uthte hi sabse pehle yeh sunna ❤️",
      src: "assets/voice/voice1.mp3"
    },
    {
      id: "v2",
      title: "😤 Jab Mujhse Gussa Ho",
      desc: "Thoda sa gussa kam karne ke liye meri awaaz mein sorry 🥺",
      src: "assets/voice/voice2.mp3"
    },
    {
      id: "v3",
      title: "🌙 Jab Neend Na Aaye",
      desc: "Raat ko sukoon se sone ke liye ek pyaara sa message ✨",
      src: "assets/voice/voice3.mp3"
    },
    {
      id: "v4",
      title: "🥺 Jab Meri Yaad Aaye",
      desc: "Chahe jitni door hon, meri awaaz hamesha tumhare paas hai",
      src: "assets/voice/voice4.mp3"
    },
    {
      id: "v5",
      title: "💍 14 May Special Message",
      desc: "Us din ke liye jab tumne meri zindagi badal di",
      src: "assets/voice/voice5.mp3"
    },
    {
      id: "v6",
      title: "🎂 Happy Birthday Areeba",
      desc: "07 August ke liye ek khaas birthday wish meri taraf se 🎉",
      src: "assets/voice/voice6.mp3"
    }
  ];

  const grid = document.getElementById("voiceGrid");
  if (!grid) return;

  // Purana koi active voice note chal raha ho toh band karo
  if (window.__activeVoiceAudio) {
    try {
      window.__activeVoiceAudio.pause();
    } catch (e) {}
    window.__activeVoiceAudio = null;
  }

  const bgAudio = document.getElementById("bgAudio");
  const voiceAudio = new Audio();
  voiceAudio.preload = "metadata";
  window.__activeVoiceAudio = voiceAudio;

  let activeIndex = -1;
  let resumeBgAfterVoice = false;
  const cardRefs = [];

  function formatTime(sec) {
    if (!sec || isNaN(sec) || !isFinite(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function pauseBgIfPlaying() {
    if (bgAudio && !bgAudio.paused) {
      resumeBgAfterVoice = true;
      bgAudio.pause();
    }
  }

  function resumeBgIfNeeded() {
    if (resumeBgAfterVoice && bgAudio) {
      resumeBgAfterVoice = false;
      bgAudio.play().catch(() => {});
    }
  }

  function resetAllCards() {
    cardRefs.forEach((ref) => {
      ref.card.classList.remove("is-playing");
      ref.playBtn.textContent = "▶";
    });
  }

  VOICE_NOTES.forEach((note, idx) => {
    const card = document.createElement("article");
    card.className = "glass-card voice-card";

    card.innerHTML = `
      <div class="voice-top">
        <button type="button" class="voice-play-btn" aria-label="Play Voice Note">▶</button>
        <div class="voice-meta">
          <h3>${note.title}</h3>
          <p>${note.desc}</p>
        </div>
        <div class="voice-wave" aria-hidden="true">
          <span></span><span></span><span></span><span></span><span></span>
        </div>
      </div>
      <div class="voice-progress-row">
        <div class="voice-seek" title="Seek">
          <div class="voice-seek-fill"></div>
        </div>
        <span class="voice-time">0:00 / 0:00</span>
      </div>
      <div class="voice-status"></div>
    `;

    const playBtn = card.querySelector(".voice-play-btn");
    const seekBar = card.querySelector(".voice-seek");
    const seekFill = card.querySelector(".voice-seek-fill");
    const timeEl = card.querySelector(".voice-time");
    const statusEl = card.querySelector(".voice-status");

    const ref = { card, playBtn, seekBar, seekFill, timeEl, statusEl };
    cardRefs.push(ref);

    playBtn.addEventListener("click", () => {
      statusEl.classList.remove("show");

      // Agar yahi note chal raha hai toh pause karo
      if (activeIndex === idx && !voiceAudio.paused) {
        voiceAudio.pause();
        resetAllCards();
        resumeBgIfNeeded();
        return;
      }

      // Naya note load ya resume karo
      if (activeIndex !== idx) {
        if (activeIndex !== -1 && cardRefs[activeIndex]) {
          cardRefs[activeIndex].seekFill.style.width = "0%";
          cardRefs[activeIndex].timeEl.textContent = "0:00 / 0:00";
        }
        activeIndex = idx;
        voiceAudio.src = note.src;
        voiceAudio.load();
      }

      pauseBgIfPlaying();
      resetAllCards();
      card.classList.add("is-playing");
      playBtn.textContent = "⏸";

      voiceAudio.play().catch(() => {
        resetAllCards();
        statusEl.textContent = `Audio file nahi mili — apni recording "${note.src}" par upload karo 🎙️`;
        statusEl.classList.add("show");
        resumeBgIfNeeded();
      });
    });

    seekBar.addEventListener("click", (e) => {
      if (activeIndex !== idx || !voiceAudio.duration) return;
      const rect = seekBar.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      voiceAudio.currentTime = ratio * voiceAudio.duration;
    });

    grid.appendChild(card);
  });

  voiceAudio.addEventListener("timeupdate", () => {
    if (activeIndex === -1 || !cardRefs[activeIndex]) return;
    const ref = cardRefs[activeIndex];
    const dur = voiceAudio.duration || 0;
    const cur = voiceAudio.currentTime || 0;
    const pct = dur > 0 ? (cur / dur) * 100 : 0;
    ref.seekFill.style.width = `${pct}%`;
    ref.timeEl.textContent = `${formatTime(cur)} / ${formatTime(dur)}`;
  });

  voiceAudio.addEventListener("ended", () => {
    if (activeIndex !== -1 && cardRefs[activeIndex]) {
      cardRefs[activeIndex].seekFill.style.width = "100%";
    }
    resetAllCards();
    resumeBgIfNeeded();
  });

  // Page switch par voice note safely band ho aur bg song wapas chale
  const stopOnNav = (e) => {
    const link = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (link && !voiceAudio.paused) {
      voiceAudio.pause();
      resumeBgIfNeeded();
    }
  };
  document.addEventListener("click", stopOnNav);
})();