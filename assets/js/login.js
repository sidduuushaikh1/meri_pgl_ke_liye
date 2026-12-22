const SECRET_PASSWORD = "junnuuu";

// Atif Aslam New & Trending Pakistani Releases (Har refresh par alag song!)
const ATIF_NEW_SONGS = [
  { title: "Hun Ishq Main", artist: "Atif Aslam • New Release", id: "cn84fZBjgnI" },
  { title: "Safar Main Hu", artist: "Atif Aslam • Trending", id: "L0lAd6JdeU8" },
  { title: "Subah Aye", artist: "Atif Aslam • Romantic", id: "3QXg2N3o4nE" },
  { title: "Tu Hi Mera Raazdaan", artist: "Atif Aslam • Soulful", id: "qpZd1ahmKNs" },
  { title: "Aadat Medley 2026", artist: "Atif Aslam • Live", id: "Je2d8fE4DVc" },
  { title: "Woh Lamhe 2026", artist: "Atif Aslam • Classic", id: "xgwqmG_ykeI" },
  { title: "Channa (Borderless)", artist: "Atif Aslam • Acoustic", id: "pcyF7btUeR4" }
];

const wrongMessages = [
  "Arre nahi! Ye galat password hai... dil se socho ❤️",
  "Oops! Ek baar aur try karo cutie 🥺",
  "Sirf hamara secret word chalega yahan 💌",
  "Hint: tumhara sabse pyara nickname 😉"
];

let wrongCount = 0;
let isMusicPlaying = false;
let currentSong = null;

function getRandomAtifSong() {
  const lastIdx = Number(localStorage.getItem("last_atif_idx") ?? -1);
  let nextIdx;
  do {
    nextIdx = Math.floor(Math.random() * ATIF_NEW_SONGS.length);
  } while (nextIdx === lastIdx && ATIF_NEW_SONGS.length > 1);

  localStorage.setItem("last_atif_idx", nextIdx);
  return ATIF_NEW_SONGS[nextIdx];
}

document.addEventListener("DOMContentLoaded", () => {
  const loginGate = document.getElementById("loginGate");
  const form = document.getElementById("loginForm");
  const passwordInput = document.getElementById("passwordInput");
  const toggleBtn = document.getElementById("togglePassword");
  const errorMsg = document.getElementById("errorMsg");
  const loginCard = document.getElementById("loginCard");
  const unlockOverlay = document.getElementById("unlockOverlay");

  // Sleek Spotify-style Music Pill elements
  const musicPill = document.getElementById("musicPill");
  const bgSongPlayer = document.getElementById("bgSongPlayer");
  const pillTitle = document.getElementById("pillTitle");
  const pillArtist = document.getElementById("pillArtist");
  const eqBars = document.getElementById("eqBars");
  const pillPlayPause = document.getElementById("pillPlayPause");
  const pillNext = document.getElementById("pillNext");
  const lockBtn = document.getElementById("lockBtn");

  if (!loginGate) return;

  function startSong(song, autoplay = true) {
    currentSong = song;
    pillTitle.textContent = song.title;
    pillArtist.textContent = song.artist;
    bgSongPlayer.src = `https://www.youtube.com/embed/${song.id}?autoplay=${autoplay ? 1 : 0}&loop=1&playlist=${song.id}&rel=0`;
    isMusicPlaying = autoplay;
    eqBars.classList.toggle("paused", !autoplay);
    pillPlayPause.textContent = autoplay ? "⏸" : "▶";
  }

  // Agar isi session mein pehle se unlock hai -> refresh par naya song
  if (sessionStorage.getItem("love_unlocked") === "true") {
    loginGate.classList.add("hidden");
    musicPill.classList.remove("hidden");
    startSong(getRandomAtifSong(), true);
  } else {
    document.body.style.overflow = "hidden";
  }

  // Show / Hide Password
  toggleBtn.addEventListener("click", () => {
    const isPass = passwordInput.type === "password";
    passwordInput.type = isPass ? "text" : "password";
    toggleBtn.textContent = isPass ? "🙈" : "👁️";
  });

  // Unlock + Instant Song Autoplay
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (passwordInput.value.trim().toLowerCase() === SECRET_PASSWORD) {
      errorMsg.classList.remove("show");
      sessionStorage.setItem("love_unlocked", "true");

      musicPill.classList.remove("hidden");
      startSong(getRandomAtifSong(), true);

      unlockOverlay.classList.add("active");
      setTimeout(() => {
        loginGate.classList.add("hidden");
        document.body.style.overflow = "";
        unlockOverlay.classList.remove("active");
      }, 1450);
    } else {
      errorMsg.textContent = wrongMessages[wrongCount % wrongMessages.length];
      errorMsg.classList.add("show");
      wrongCount++;
      loginCard.classList.remove("shake");
      void loginCard.offsetWidth;
      loginCard.classList.add("shake");
    }
  });

  // Play / Pause toggle on sleek pill
  if (pillPlayPause) {
    pillPlayPause.addEventListener("click", () => {
      if (!currentSong) return;
      if (isMusicPlaying) {
        bgSongPlayer.src = "";
        isMusicPlaying = false;
        eqBars.classList.add("paused");
        pillPlayPause.textContent = "▶";
      } else {
        startSong(currentSong, true);
      }
    });
  }

  // Next Random Atif Aslam Song
  if (pillNext) {
    pillNext.addEventListener("click", () => {
      startSong(getRandomAtifSong(), true);
    });
  }

  // Lock button
  if (lockBtn) {
    lockBtn.addEventListener("click", () => {
      sessionStorage.removeItem("love_unlocked");
      bgSongPlayer.src = "";
      isMusicPlaying = false;
      musicPill.classList.add("hidden");
      loginGate.classList.remove("hidden");
      passwordInput.value = "";
      document.body.style.overflow = "hidden";
    });
  }
});
