(function () {
  const NOTES = {
    miss: {
      icon: "🥺",
      title: "Open When You Miss Me",
      text: "Mera baccha, jab bhi meri yaad aaye toh bas aankhein band karke yeh yaad rakhna ki main bhi us waqt tumhare baare mein hi soch raha honga. Chahe hum kitni bhi door hon, dil se main hamesha tumhare bilkul paas hoon. Ab phone uthao aur ek chhota sa message bhej do, Junnuuu ❤️"
    },
    angry: {
      icon: "😤",
      title: "Open When You're Angry With Me",
      text: "Pehle toh sorry meri jaan! Pata hai main kabhi-kabhi thoda buddhu ban jata hoon, par mera iraada kabhi tumhe hurt karne ka nahi hota. Thoda sa gussa kam karo, ek deep breath lo, aur mujhe mauka do tumhe manane ka. Tum gussa hoti ho toh bhi cute lagti ho, par tumhari smile zyada pyaari hai 🥺❤️"
    },
    sleep: {
      icon: "🌙",
      title: "Open When You Can't Sleep",
      text: "Raat kaafi ho gayi hai meri pyari jaan, ab saari tension side mein rakh do. Din bhar jo bhi hua usse jaane do, aankhein band karo, aur bas hamare ache moments yaad karo. Main hamesha tumhare saath hoon — ab sukoon se so jao, sweet dreams Areeba 🌙✨"
    },
    low: {
      icon: "🌧️",
      title: "Open When You Feel Low",
      text: "Har din ek jaisa nahi hota Baccha, aur kabhi-kabhi bina wajah bhi heavy feel hota hai. Tumhe hamesha strong banne ki zaroorat nahi hai — jab bhi mann bhari ho, mujhse sab kuch share kar dena. Bure din guzar jayenge, aur main har mushkil waqt mein tumhara haath pakad kar khada rahunga ❤️"
    },
    happy: {
      icon: "✨",
      title: "Open When You're Super Happy",
      text: "YAY! Tumhe khush dekh kar mera din apne aap ban jata hai! Jo bhi good news ya khushi ki baat hai, sabse pehle mujhe detail mein sunao. Dua hai ki tumhari yeh smile kabhi kam na ho aur zindagi mein aise hi khushiyan aati rahein ✨💖"
    },
    reminder: {
      icon: "💖",
      title: "Just a Little Reminder",
      text: "Yeh bas ek chhota sa reminder hai ki tum mere liye kitni special ho, Areeba. Tumhari care, tumhari baatein, aur tumhara saath meri life ka sabse khoobsurat hissa hai. Chahe kuch bhi ho jaye, main hamesha tumhe hi choose karunga — aaj bhi aur hamesha bhi 💖"
    },
    anniversary: {
      icon: "💍",
      title: "Happy Proposal Day • 14 May",
      text: "14 May 2023, subah 11:34 AM — woh ek pal jisne meri poori duniya badal di. Aaj jab peeche mudkar dekhta hoon toh lagta hai meri zindagi ka sabse sahi aur pyaara faisla wahi tha. Har saal 14 May par mera pyaar tumhare liye aur badhta jayega. Happy Anniversary, meri jaan 💍❤️",
      celebrate: true
    },
    birthday: {
      icon: "🎂",
      title: "Happy Birthday Baccha • 07 August",
      text: "07 August 2009 — woh sabse khaas din jab meri favourite insaan is duniya mein aayi! Happy Birthday meri pyaari Jaan. Allah tumhe hamesha khush, sehatmand aur kaamyab rakhe, aur tumhare saare sapne poore hon. Tum meri zindagi ka sabse pyaara gift ho 🎂🎉❤️",
      celebrate: true
    },
    friendship: {
      icon: "🤝",
      title: "Where It All Began • 05 May",
      text: "05 May 2023, shaam 5:50 PM — hamari friendship ka pehla din. Tab bilkul andaza nahi tha ki sirf 9 din baad tum meri sabse khaas insaan ban jaogi. Thank you us shaam ke liye aur us din se lekar aaj tak mere saath rehne ke liye 🤝❤️",
      celebrate: true
    },
    fight: {
      icon: "💔",
      title: "Open When We Had a Fight",
      text: "Ladai chahe jitni bhi badi ya chhoti ho, ek baat kabhi mat bhoolna — yeh main vs tum nahi hai, yeh hum dono vs problem hai. Gussa thodi der ka hota hai, par tumhara saath hamesha ka. Chalo ego side rakhte hain aur baat karke sab theek karte hain ❤️"
    },
    overthink: {
      icon: "🌀",
      title: "Open When You're Overthinking",
      text: "Ruko meri jaan, apna dimaag thoda shant karo! Jo bhi negative thoughts chal rahe hain, unme se aadhe sirf overthinking hain. Main kahin nahi ja raha, mera pyaar kam nahi hua hai, aur sab theek ho jayega. Jo bhi mann mein hai seedha mujhse pooch lo 🤍"
    },
    stressed: {
      icon: "📚",
      title: "Open When You're Tired or Stressed",
      text: "Thoda break le lo Betu, paani piyo aur shoulders relax karo. Tum already bahut mehnat kar rahi ho aur mujhe tum par sach mein proud feel hota hai. Ek cheez ek baar mein karo, sab aaraam se ho jayega — main hamesha tumhara cheerleader hoon ✨"
    },
    bored: {
      icon: "😜",
      title: "Open When You're Bored",
      text: "Bore ho rahi ho madam? Chalo teen options hain: 1) Love Quiz page par jaakar full score laao, 2) Memories page par hamari photos dekho, ya 3) Mujhe call ya text karo aur hum dono milkar timepass aur bakwaas karte hain 😜❤️"
    },
    doubt: {
      icon: "🤍",
      title: "Open When You Doubt Yourself",
      text: "Agar kabhi lage ki tum kaafi nahi ho, toh khud ko meri aankhon se dekhna. Tum smart ho, kind ho, aur jitni strong ho tumhe khud bhi andaza nahi. Apne aap par bharosa rakho Areeba — mujhe tum par poora yakeen hai 🤍✨"
    },
    hug: {
      icon: "🫂",
      title: "Open When You Need a Hug",
      text: "Yeh raha meri taraf se ek sabse tight aur warm virtual hug 🫂❤️ Aankhein band karo aur feel karo ki sab theek hai. Jab agli baar milenge toh iska double asli hug udhaar raha — bilkul mat bhoolna!"
    },
    future: {
      icon: "🏡",
      title: "Open When You Think of Our Future",
      text: "Jab bhi main apna future imagine karta hoon, uski har tasveer mein tum mere saath hoti ho. Chhoti-chhoti khushiyan, saath ghoomna, dreams poore karna, aur sukoon bhari zindagi — abhi toh bas shuruat hai, poori kahani saath likhni hai 🏡❤️"
    }
  };

  const buttons = document.querySelectorAll(".open-when-btn");
  const modal = document.getElementById("owModal");
  const closeBtn = document.getElementById("owClose");
  const bigIcon = document.getElementById("owBigIcon");
  const titleEl = document.getElementById("owTitle");
  const textEl = document.getElementById("owText");

  if (!modal || !buttons.length) return;

  function openNote(key) {
    const note = NOTES[key];
    if (!note) return;

    if (bigIcon) bigIcon.textContent = note.icon;
    if (titleEl) titleEl.textContent = note.title;
    if (textEl) textEl.textContent = note.text;

    modal.classList.add("active", "open", "show");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (note.celebrate && typeof window.launchConfetti === "function") {
      window.launchConfetti();
    }
  }

  function closeNote() {
    modal.classList.remove("active", "open", "show");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const noteKey = btn.getAttribute("data-note");
      openNote(noteKey);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeNote);
  }

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeNote();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.getAttribute("aria-hidden") === "false") {
      closeNote();
    }
  });
})();