(function () {
  const FIRSTS = [
    {
      icon: "🤝",
      label: "First #01",
      title: "First Friendship Day",
      date: "05 May 2023 • 5:50 PM",
      story: "Woh shaam jab humari dosti shuru hui — tab bilkul andaza nahi tha ki yahi insaan meri poori duniya ban jayegi."
    },
    {
      icon: "💬",
      label: "First #02",
      title: "First Real Conversation",
      date: "May 2023",
      story: "Pehli baar jab baatein shuru hui aur waqt ka pata hi nahi chala — laga jaise hum ek dusre ko saalon se jaante hon."
    },
    {
      icon: "💍",
      label: "First #03",
      title: "First Proposal",
      date: "14 May 2023 • 11:34 AM",
      story: "Sirf 9 din baad dil ki baat bol di — subah 11:34 AM meri zindagi ka sabse pyaara aur memorable pal ban gaya."
    },
    {
      icon: "🥰",
      label: "First #04",
      title: "First Special Nickname",
      date: "Junnuuu 💖",
      story: "Jab pehli baar pyaar se 'Junnuuu' bulaya — aur tab se yeh naam sirf aur sirf tumhara hi ho gaya."
    },
    {
      icon: "🌙",
      label: "First #05",
      title: "First Late Night Talk",
      date: "Midnight Vibes ✨",
      story: "Neend aankhon mein thi, par baat khatam karne ka mann bilkul nahi tha — subah kab ho gayi pata hi nahi chala."
    },
    {
      icon: "😤",
      label: "First #06",
      title: "First Fight & Patch-up",
      date: "Team Us ❤️",
      story: "Pehli chhoti si ladai ke baad samajh aaya ki gussa sirf kuch minute ka hota hai, par tumhara saath hamesha ka."
    },
    {
      icon: "🎂",
      label: "First #07",
      title: "First Birthday Tumhara",
      date: "07 August 2023",
      story: "Tumhare pehle birthday pe mai aa nhi paya tha us waqt aur thoda jhuth bola tha ki mera exam hai but nhi tha tab mujhe thoda financial problem tha but jab paise huye waise hi ham mile the."
    },
    {
      icon: "📸",
      label: "First #08",
      title: "First Favourite Memory",
      date: "Saved Forever",
      story: "Woh pehla moment jise dekh kar aaj bhi chehre par apne aap smile aa jaati hai."
    },
    {
      icon: "♾️",
      label: "First #09",
      title: "First Forever Promise",
      date: "Always & Forever",
      story: "Woh pehla waada ki chahe jitne bhi ups & downs aayein, hum ek dusre ka haath kabhi nahi chhodenge."
    }
  ];

  const grid = document.getElementById("firstsGrid");
  const flipAllBtn = document.getElementById("flipAllBtn");
  if (!grid) return;

  const cards = [];
  let allFlipped = false;

  FIRSTS.forEach((item) => {
    const card = document.createElement("div");
    card.className = "flip-card";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");

    card.innerHTML = `
      <div class="flip-card-inner">
        <div class="flip-face flip-front">
          <span class="flip-num">${item.label}</span>
          <span class="flip-icon">${item.icon}</span>
          <h3>${item.title}</h3>
          <span class="flip-tap-hint">Tap to reveal ✨</span>
        </div>
        <div class="flip-face flip-back">
          <span class="flip-back-date">${item.date}</span>
          <p>${item.story}</p>
        </div>
      </div>
    `;

    const toggleFlip = () => card.classList.toggle("flipped");
    card.addEventListener("click", toggleFlip);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleFlip();
      }
    });

    grid.appendChild(card);
    cards.push(card);
  });

  if (flipAllBtn) {
    flipAllBtn.addEventListener("click", () => {
      allFlipped = !allFlipped;
      cards.forEach((c) => c.classList.toggle("flipped", allFlipped));
      flipAllBtn.textContent = allFlipped ? "Close All Cards ↺" : "Flip All Cards ↺";
    });
  }
})();