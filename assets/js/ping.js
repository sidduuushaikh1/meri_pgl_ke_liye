(function () {
  const WHATSAPP_NUMBER = "9226460424"; // Apna WhatsApp number yahan daalo

  const MOODS = [
    {
      emoji: "🥺",
      title: "Missing You",
      sub: "Yaad aa rahi hai",
      wa: "Saeed 🥺 tumhari bahut yaad aa rahi hai, jaldi baat karo!"
    },
    {
      emoji: "📞",
      title: "Call Me Now",
      sub: "Awaaz sunni hai",
      wa: "Saeed 📞 free hote hi jaldi call karo, tumhari awaaz sunni hai ❤️"
    },
    {
      emoji: "😤",
      title: "I'm Angry",
      sub: "Jaldi manao!",
      wa: "Saeed 😤 main tumse gussa hoon, abhi aao aur mujhe manao!"
    },
    {
      emoji: "🫂",
      title: "Need a Hug",
      sub: "Tight wala hug",
      wa: "Saeed 🫂 mujhe abhi ek sabse tight hug chahiye 🤍"
    },
    {
      emoji: "🌧️",
      title: "Feeling Low",
      sub: "Mood off hai",
      wa: "Saeed 🌧️ mera mood thoda off hai, mujhe thoda pamper karo 🥺"
    },
    {
      emoji: "🍕",
      title: "Food Craving",
      sub: "Kuch tasty khana hai",
      wa: "Saeed 🍕 mujhe bahut bhookh lagi hai, treat kab mil rahi hai? 😉"
    },
    {
      emoji: "🌙",
      title: "Can't Sleep",
      sub: "Baat karni hai",
      wa: "Saeed 🌙 mujhe neend nahi aa rahi, thodi der baatein karte hain na bebu?"
    },
    {
      emoji: "💖",
      title: "I Love You",
      sub: "Bas aise hi ❤️",
      wa: "Bas yeh batane ke liye text kiya tha — I love you so much Saeed ❤️✨"
    }
  ];

  const beaconWrap = document.getElementById("heartBeaconWrap");
  const mainBtn = document.getElementById("mainHeartPingBtn");
  const statusBox = document.getElementById("pingStatusBox");
  const grid = document.getElementById("pingGrid");
  const customForm = document.getElementById("pingCustomForm");
  const customInput = document.getElementById("pingCustomInput");

  if (!grid || !beaconWrap) return;

  function triggerPulse(statusText, waMessage) {
    beaconWrap.classList.remove("pulsing");
    void beaconWrap.offsetWidth;
    beaconWrap.classList.add("pulsing");

    if (statusBox) statusBox.textContent = statusText;
    if (typeof window.launchConfetti === "function") window.launchConfetti();

    if (WHATSAPP_NUMBER && !WHATSAPP_NUMBER.includes("X") && waMessage) {
      setTimeout(() => {
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMessage)}`;
        window.open(url, "_blank");
      }, 450);
    }
  }

  if (mainBtn) {
    mainBtn.addEventListener("click", () => {
      triggerPulse(
        "💓 Heartbeat sent! Mera baccha, tumhara signal Saeed tak pahunch gaya ❤️",
        "💓 Heartbeat Ping! Thinking about you right now ❤️"
      );
    });
  }

  MOODS.forEach((m) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ping-mood-btn";
    btn.innerHTML = `
      <span class="ping-mood-emoji">${m.emoji}</span>
      <span class="ping-mood-title">${m.title}</span>
      <span class="ping-mood-sub">${m.sub}</span>
    `;
    btn.addEventListener("click", () => {
      triggerPulse(`${m.emoji} "${m.title}" ping bhej diya, meri jaan!`, m.wa);
    });
    grid.appendChild(btn);
  });

  if (customForm && customInput) {
    customForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const msg = customInput.value.trim();
      if (!msg) return;
      customInput.value = "";
      triggerPulse("💌 Custom ping bhej diya, mera betu!", `💌 ${msg}`);
    });
  }
})();