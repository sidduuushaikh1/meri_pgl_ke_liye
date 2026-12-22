// Open When... Messages Data
const OPEN_WHEN_NOTES = {
  miss: {
    icon: "🥺",
    title: "When You Miss Me",
    text: "Bas aankhein band karo aur humari sabse favourite yaad socho. Main chahe kitna bhi door ya busy kyun na hoon, mera dil hamesha tumhare paas hi hai. Ek call ya message kar do, main hamesha hoon tumhare liye. ❤️"
  },
  angry: {
    icon: "😤",
    title: "When You're Angry With Me",
    text: "Okay, maana meri galti hogi! 😅 Par ek deep breath lo aur yaad rakho ki meri jaan tumse zyada kisi se pyaar nahi karti. Chalo gussa chhodo, aaj tumhari favourite treat meri taraf se pakki! 🍫❤️"
  },
  sleep: {
    icon: "🌙",
    title: "When You Can't Sleep",
    text: "Phone side mein rakho, music on rehne do, aur bas yeh socho ki koi hai jo har raat tumhari smile ke liye dua karta hai. Goodnight meri jaan, kal ek aur khoobsurat din hamara intezaar kar raha hai. ✨"
  },
  happy: {
    icon: "✨",
    title: "When You're Super Happy",
    text: "Yahi smile main zindagi bhar dekhna chahta hoon! Chahe koi bhi reason ho, mujhe turant batana — tumhari khushi meri sabse badi jeet hai. Shine bright always, Junnuuu! 💖"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const lockBtn = document.getElementById("lockBtn");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // Subpages lock button
  if (lockBtn && window.location.pathname.includes("/pages/")) {
    lockBtn.addEventListener("click", () => {
      sessionStorage.removeItem("love_unlocked");
      window.location.href = "../index.html";
    });
  }

  // 3D Flip Cards tap support for mobile
  document.querySelectorAll(".flip-card").forEach((card) => {
    card.addEventListener("click", () => card.classList.toggle("flipped"));
  });

  // Open When... Modal Logic
  const owModal = document.getElementById("owModal");
  if (owModal) {
    const owIcon = document.getElementById("owBigIcon");
    const owTitle = document.getElementById("owTitle");
    const owText = document.getElementById("owText");
    const owClose = document.getElementById("owClose");

    document.querySelectorAll(".open-when-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.note;
        const data = OPEN_WHEN_NOTES[key];
        if (!data) return;
        owIcon.textContent = data.icon;
        owTitle.textContent = data.title;
        owText.textContent = data.text;
        owModal.classList.add("open");
      });
    });

    owClose.addEventListener("click", () => owModal.classList.remove("open"));
    owModal.addEventListener("click", (e) => {
      if (e.target === owModal) owModal.classList.remove("open");
    });
  }

  // Interactive Sealed Envelope on Forever Page
  const envelope = document.getElementById("envelopeWrapper");
  if (envelope) {
    envelope.addEventListener("click", () => {
      envelope.classList.toggle("opened");
    });
  }
});
