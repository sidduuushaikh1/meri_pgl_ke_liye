// Friendship Start: 05 May 2023, 5:50 PM (Local time)
const FRIENDSHIP_START = new Date(2023, 4, 5, 17, 50, 0);
const RING_CIRCUMFERENCE = 2 * Math.PI * 108;

function applyTimeTheme(now) {
  const hr = now.getHours();
  const badge = document.getElementById("timeThemeBadge");
  let theme = "night";
  let label = "🌙 Night Mode • Peaceful Stars";

  if (hr >= 5 && hr < 12) {
    theme = "morning";
    label = "🌅 Morning Mode • Fresh Sunrise";
  } else if (hr >= 12 && hr < 17) {
    theme = "afternoon";
    label = "☀️ Afternoon Mode • Warm Glow";
  } else if (hr >= 17 && hr < 20) {
    theme = "evening";
    label = "🌇 Evening Mode • Golden 5:50 PM Vibe";
  }

  document.body.dataset.timeTheme = theme;
  if (badge) badge.textContent = label;
}

function updateJourney() {
  const now = new Date();
  if (typeof window.updateSharedClock === "function") {
    window.updateSharedClock("liveClock");
  }
  applyTimeTheme(now);

  const diffMs = Math.max(0, now - FRIENDSHIP_START);
  const totalSec = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSec / 86400);
  const secInCycle = totalSec % 86400; // resets to 0 every day at 5:50 PM

  const hours = Math.floor(secInCycle / 3600);
  const minutes = Math.floor((secInCycle % 3600) / 60);
  const seconds = secInCycle % 60;

  document.getElementById("jDays").textContent = days.toLocaleString("en-IN");
  document.getElementById("jHours").textContent = String(hours).padStart(2, "0");
  document.getElementById("jMinutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("jSeconds").textContent = String(seconds).padStart(2, "0");

  const pct = (secInCycle / 86400) * 100;
  const ring = document.getElementById("dayRingFill");
  if (ring) {
    ring.style.strokeDasharray = RING_CIRCUMFERENCE;
    ring.style.strokeDashoffset = RING_CIRCUMFERENCE * (1 - pct / 100);
  }

  document.getElementById("circlePct").textContent = pct.toFixed(1) + "%";

  const remSec = 86400 - secInCycle;
  const rH = Math.floor(remSec / 3600);
  const rM = Math.floor((remSec % 3600) / 60);
  const rS = remSec % 60;
  document.getElementById("circleReset").textContent =
    `Next 5:50 PM in ${String(rH).padStart(2, "0")}h ${String(rM).padStart(2, "0")}m ${String(rS).padStart(2, "0")}s`;

  const yrs = (days / 365.25).toFixed(2);
  document.getElementById("jSub").textContent =
    `${yrs} years of friendship & endless laughter with Areeba ❤️`;
}

document.addEventListener("DOMContentLoaded", () => {
  updateJourney();
  setInterval(updateJourney, 1000);
});