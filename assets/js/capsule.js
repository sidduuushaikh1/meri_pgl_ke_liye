(function () {
  const STORAGE_KEY = "areeba_saeed_custom_capsules_v1";

  const DEFAULT_CAPSULES = [
    {
      id: "welcome-now",
      icon: "💌",
      title: "Right Now • Read First",
      unlockAt: "2026-01-01T00:00:00",
      dateText: "Unlocked Already ✨",
      message:
        "Meri pyaari Junnuuu,\n\nYeh pehla capsule tumhare liye abhi se khula rakha hai. Jab bhi future ke baaki capsules locked dekho, bas itna yaad rakhna ki har aane wala saal main tumhare saath hi celebrate karna chahta hoon. I love you, Areeba ❤️"
    },
    {
      id: "new-year-2027",
      icon: "🎆",
      title: "Happy New Year 2027",
      unlockAt: "2027-01-01T00:00:00",
      dateText: "Unlocks: 01 Jan 2027 • 12:00 AM",
      message:
        "Happy New Year 2027 meri jaan! 🎆\n\nEk aur naya saal aur hum phir se saath hain. Dua hai ki yeh saal tumhare liye dher saari khushiyan, success aur hamari nayi yaadein lekar aaye. Always yours ❤️"
    },
    {
      id: "friendship-2027",
      icon: "🤝",
      title: "4 Years of Friendship",
      unlockAt: "2027-05-05T17:50:00",
      dateText: "Unlocks: 05 May 2027 • 5:50 PM",
      message:
        "05 May 2023 se 05 May 2027 — poore 4 saal! 🤝✨\n\nUs shaam 5:50 PM par shuru hui dosti aaj meri poori duniya ban chuki hai. Thank you meri best friend aur meri sabse khaas insaan banne ke liye ❤️"
    },
    {
      id: "proposal-2027",
      icon: "💍",
      title: "4th Proposal Anniversary",
      unlockAt: "2027-05-14T11:34:00",
      dateText: "Unlocks: 14 May 2027 • 11:34 AM",
      message:
        "Happy 4th Anniversary, Areeba! 💍❤️\n\nChaar saal pehle theek 11:34 AM par maine apna dil tumhare naam kiya tha — aur aaj 4 saal baad bhi mera faisla wahi hai. Har saal tumse pyaar aur badhta ja raha hai."
    },
    {
      id: "birthday-2027",
      icon: "🎂",
      title: "Areeba's 18th Birthday",
      unlockAt: "2027-08-07T00:00:00",
      dateText: "Unlocks: 07 Aug 2027 • 12:00 AM",
      message:
        "Happy 18th Birthday, meri Junnuuu! 🎂🎉\n\nAaj ka din bahut special hai — tum apni life ka ek naya chapter shuru kar rahi ho. Hamesha chamakti raho, khush raho, aur yaad rakhna Saeed hamesha tumhare saath khada hai 💖"
    },
    {
      id: "five-years-2028",
      icon: "♾️",
      title: "5 Years Together Milestone",
      unlockAt: "2028-05-14T11:34:00",
      dateText: "Unlocks: 14 May 2028 • 11:34 AM",
      message:
        "5 saal saath! ♾️❤️\n\nAgar tum aaj yeh letter padh rahi ho, toh humne saath milkar itne saal, itni yaadein aur itne waade nibha liye. Abhi toh poori zindagi baaki hai — Forever & Always!"
    }
  ];

  const grid = document.getElementById("capsuleGrid");
  const form = document.getElementById("capsuleForm");
  const titleInput = document.getElementById("capTitleInput");
  const dateInput = document.getElementById("capDateInput");
  const msgInput = document.getElementById("capMsgInput");

  const modal = document.getElementById("capModal");
  const closeBtn = document.getElementById("capClose");
  const modalIcon = document.getElementById("capModalIcon");
  const modalTitle = document.getElementById("capModalTitle");
  const modalBody = document.getElementById("capModalBody");

  if (!grid) return;

  let customCapsules = [];
  try {
    customCapsules = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(customCapsules)) customCapsules = [];
  } catch (e) {
    customCapsules = [];
  }

  let cardElements = [];

  function getAllCapsules() {
    return DEFAULT_CAPSULES.concat(customCapsules);
  }

  function formatRemaining(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const d = Math.floor(totalSec / 86400);
    const h = Math.floor((totalSec % 86400) / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return `${d}d : ${pad(h)}h : ${pad(m)}m : ${pad(s)}s`;
  }

  function openModal(cap) {
    if (!modal) return;
    if (modalIcon) modalIcon.textContent = cap.icon || "💌";
    if (modalTitle) modalTitle.textContent = cap.title;
    if (modalBody) modalBody.textContent = cap.message;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (typeof window.launchConfetti === "function") window.launchConfetti();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function renderCapsules() {
    grid.innerHTML = "";
    cardElements = [];
    const now = Date.now();

    getAllCapsules().forEach((cap) => {
      const unlockTs = new Date(cap.unlockAt).getTime();
      const unlocked = now >= unlockTs;

      const card = document.createElement("article");
      card.className = `glass-card capsule-card ${unlocked ? "is-unlocked" : "is-locked"}`;

      card.innerHTML = `
        <div>
          <div class="capsule-top">
            <span class="capsule-icon">${cap.icon || "💌"}</span>
            <span class="capsule-badge">${unlocked ? "Unlocked 🔓" : "Locked 🔒"}</span>
          </div>
          <h3>${cap.title}</h3>
          <div class="capsule-date-label">${cap.dateText}</div>
        </div>
        <div class="capsule-timer">${unlocked ? "Ready to Open ✨" : formatRemaining(unlockTs - now)}</div>
        <div>
          <button type="button" class="capsule-open-btn">
            ${unlocked ? "Open Letter 💌" : "Locked Until Date 🔒"}
          </button>
          <div class="capsule-toast"></div>
        </div>
      `;

      const badgeEl = card.querySelector(".capsule-badge");
      const timerEl = card.querySelector(".capsule-timer");
      const btnEl = card.querySelector(".capsule-open-btn");
      const toastEl = card.querySelector(".capsule-toast");

      btnEl.addEventListener("click", () => {
        if (Date.now() >= unlockTs) {
          openModal(cap);
        } else {
          card.classList.remove("shake");
          void card.offsetWidth;
          card.classList.add("shake");
          toastEl.textContent = "Sabr karo Junnuuu, abhi waqt nahi aaya 😉⏳";
          setTimeout(() => {
            toastEl.textContent = "";
          }, 2600);
        }
      });

      grid.appendChild(card);
      cardElements.push({ cap, unlockTs, card, badgeEl, timerEl, btnEl });
    });
  }

  function tickCountdowns() {
    const now = Date.now();
    cardElements.forEach((item) => {
      const diff = item.unlockTs - now;
      if (diff <= 0) {
        if (item.card.classList.contains("is-locked")) {
          item.card.classList.remove("is-locked");
          item.card.classList.add("is-unlocked");
          item.badgeEl.textContent = "Unlocked 🔓";
          item.timerEl.textContent = "Ready to Open ✨";
          item.btnEl.textContent = "Open Letter 💌";
        }
      } else {
        item.timerEl.textContent = formatRemaining(diff);
      }
    });
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = titleInput.value.trim();
      const dateVal = dateInput.value;
      const message = msgInput.value.trim();
      if (!title || !dateVal || !message) return;

      const d = new Date(dateVal);
      const formatted = d.toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      });

      customCapsules.push({
        id: "custom-" + Date.now(),
        icon: "🔏",
        title,
        unlockAt: dateVal,
        dateText: `Unlocks: ${formatted}`,
        message
      });

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(customCapsules));
      } catch (err) {}

      form.reset();
      renderCapsules();
    });
  }

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  renderCapsules();
  setInterval(tickCountdowns, 1000);
})();