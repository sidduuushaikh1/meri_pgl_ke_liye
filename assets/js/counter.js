const START_DATE = new Date("2023-05-05T00:00:00");

function updateCounter() {
  const daysEl = document.getElementById("days");
  if (!daysEl) return;

  const diff = Math.max(0, new Date() - START_DATE);
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  daysEl.textContent = days.toLocaleString("en-IN");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
  document.getElementById("counterSub").textContent =
    `${(days / 365.25).toFixed(1)} years of choosing you, every single day ❤️`;
}

document.addEventListener("DOMContentLoaded", () => {
  updateCounter();
  setInterval(updateCounter, 1000);
});
