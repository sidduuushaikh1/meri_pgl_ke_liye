// Proposal Moment: 14 May 2023, 11:34 AM
const PROPOSAL_START = new Date(2023, 4, 14, 11, 34, 0);

const STORY_SCENES = [
  "Scene 1 • 05 May 2023, 5:50 PM — Humari dosti shuru hui. Tab nahi pata tha ki tum itni khaas ban jaogi.",
  "Scene 2 • Agle 9 din — Har message, har call aur har muskaan mein dil bas tumhari taraf khinchta chala gaya.",
  "Scene 3 • 14 May 2023, 11:34 AM — Woh ek lamha jab maine himmat karke apne dil ki baat keh di.",
  "Scene 4 • Today & Forever — Tumhara 'Haan' meri zindagi ka sabse khoobsurat tohfa ban gaya, Areeba. ❤️"
];

const NO_TEXTS = [
  "No",
  "Pakka?",
  "Soch lo Areeba!",
  "Galti se tap hua na?",
  "No button off-duty hai 😉"
];

let sceneIdx = 0;
let noClicks = 0;
let dailyBurstDone = false;

function getCalendarDiff(start, end) {
  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();

  if (days < 0) {
    months--;
    const prevMonthDays = new Date(end.getFullYear(), end.getMonth(), 0).getDate();
    days += prevMonthDays;
  }
  if (months < 0) {
    years--;
    months += 12;
  }
  return { years, months, days };
}

function updateProposal() {
  const now = new Date();
  if (typeof window.updateSharedClock === "function") {
    window.updateSharedClock("liveClock");
  }

  const diffMs = Math.max(0, now - PROPOSAL_START);
  const totalSec = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  document.getElementById("pDays").textContent = days.toLocaleString("en-IN");
  document.getElementById("pHours").textContent = String(hours).padStart(2, "0");
  document.getElementById("pMinutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("pSeconds").textContent = String(seconds).padStart(2, "0");

  const cal = getCalendarDiff(PROPOSAL_START, now);
  document.getElementById("exactAgeLine").textContent =
    `${cal.years} Years, ${cal.months} Months & ${cal.days} Days together since 14 May 2023, 11:34 AM 💍`;

  const banner = document.getElementById("dailyGlowBanner");
  if (now.getHours() === 11 && now.getMinutes() === 34) {
    banner.classList.add("active");
    if (!dailyBurstDone && typeof window.launchConfetti === "function") {
      dailyBurstDone = true;
      window.launchConfetti(40);
    }
  } else {
    banner.classList.remove("active");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  updateProposal();
  setInterval(updateProposal, 1000);

  // Story Replay
  const storyStepTag = document.getElementById("storyStepTag");
  const storyText = document.getElementById("storyText");
  const nextSceneBtn = document.getElementById("nextSceneBtn");

  function showScene(i) {
    sceneIdx = i % STORY_SCENES.length;
    storyText.style.opacity = 0;
    setTimeout(() => {
      storyStepTag.textContent = `Chapter ${sceneIdx + 1} of ${STORY_SCENES.length}`;
      storyText.textContent = STORY_SCENES[sceneIdx];
      storyText.style.opacity = 1;
      nextSceneBtn.textContent = sceneIdx === STORY_SCENES.length - 1 ? "Replay Story ↻" : "Next Chapter →";
    }, 180);
  }

  nextSceneBtn.addEventListener("click", () => showScene(sceneIdx + 1));

  // Yes / No Button Game
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const arena = document.getElementById("gameArena");
  const response = document.getElementById("yesResponse");

  function dodgeNo() {
    const maxX = Math.max(20, arena.clientWidth - noBtn.offsetWidth - 10);
    const maxY = Math.max(20, arena.clientHeight - noBtn.offsetHeight - 10);
    noBtn.style.position = "absolute";
    noBtn.style.left = Math.floor(Math.random() * maxX) + "px";
    noBtn.style.top = Math.floor(Math.random() * maxY) + "px";
    noClicks++;
    noBtn.textContent = NO_TEXTS[noClicks % NO_TEXTS.length];
  }

  noBtn.addEventListener("mouseenter", dodgeNo);
  noBtn.addEventListener("click", (e) => {
    e.preventDefault();
    dodgeNo();
  });
  noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    dodgeNo();
  });

  yesBtn.addEventListener("click", () => {
    response.textContent = "Mujhe pata tha! I Love You Forever, Areeba — Tumhara Saeed 💍❤️";
    noBtn.style.display = "none";
    if (typeof window.launchConfetti === "function") {
      window.launchConfetti(60);
    }
  });
});