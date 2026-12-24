function getOrdinal(n) {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return n + "th";
  if (n % 10 === 1) return n + "st";
  if (n % 10 === 2) return n + "nd";
  if (n % 10 === 3) return n + "rd";
  return n + "th";
}

window.checkSpecialDayCelebration = function () {
  if (sessionStorage.getItem("love_unlocked") !== "true") return;

  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth(); // 0-indexed: 4 = May, 7 = August
  const d = now.getDate();
  const todayKey = `celeb_seen_${y}-${m + 1}-${d}`;
  if (sessionStorage.getItem(todayKey) === "true") return;

  let config = null;

  if (m === 4 && d === 14 && y >= 2024) {
    const years = y - 2023;
    config = {
      emoji: "💍❤️",
      title: `Happy ${getOrdinal(years)} Anniversary, Areeba!`,
      msg: `14 May 2023, 11:34 AM se shuru hua humara pyaara safar aaj ${years} khoobsurat saal poora kar raha hai. Forever yours — Tumhara Saeed.`
    };
  } else if (m === 7 && d === 7 && y >= 2024) {
    const age = y - 2009;
    config = {
      emoji: "🎂✨",
      title: `Happy ${getOrdinal(age)} Birthday, Areeba!`,
      msg: `Duniya ki sabse pyari Junnuuu ko janamdin ki dher saari badhai! Hamesha aise hi muskuraati raho — Tumhara Saeed.`
    };
  }

  if (!config) return;

  const existing = document.getElementById("celebModal");
  if (existing) existing.remove();

  const modal = document.createElement("div");
  modal.className = "celeb-modal open";
  modal.id = "celebModal";
  modal.innerHTML = `
    <div class="glass-card celeb-card">
      <div class="celeb-emoji">${config.emoji}</div>
      <h2>${config.title}</h2>
      <p>${config.msg}</p>
      <button class="btn btn-primary" id="celebCloseBtn">Thank You ❤️</button>
    </div>
  `;
  document.body.appendChild(modal);

  if (typeof window.launchConfetti === "function") {
    window.launchConfetti(55);
  }

  document.getElementById("celebCloseBtn").addEventListener("click", () => {
    sessionStorage.setItem(todayKey, "true");
    modal.classList.remove("open");
    setTimeout(() => modal.remove(), 350);
  });
};

document.addEventListener("DOMContentLoaded", () => {
  window.checkSpecialDayCelebration();
});