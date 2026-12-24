(function () {
  const NOTES = [
    { cat: "Compliment", text: "Tumhari smile sach mein mera poora din theek kar deti hai, Areeba ✨" },
    { cat: "Promise", text: "Chahe kitna bhi busy rahoon, tumhare liye waqt hamesha nikalunga ❤️" },
    { cat: "Cute Note", text: "Junnuuu, tum gussa hoti ho tab bhi duniya ki sabse cute insaan lagti ho 😤💖" },
    { cat: "Memory", text: "05 May 2023, 5:50 PM — meri life ka sabse lucky shaam tha." },
    { cat: "Memory", text: "14 May 2023, 11:34 AM — jis minute maine tumhe apni duniya bana liya 💍" },
    { cat: "Shayari", text: "Tum saath ho toh har raasta aasaan lagta hai, bina tumhare har pal adhoora lagta hai 🌙" },
    { cat: "Reminder", text: "Kabhi bhi akela feel mat karna — main hamesha tumhari team mein hoon 🤍" },
    { cat: "Love Note", text: "Meri favourite notification hamesha tumhara naam hota hai 📱❤️" },
    { cat: "Compliment", text: "Tumhara dil bahut saaf aur pyaara hai — yahi cheez mujhe sabse zyada pasand hai." },
    { cat: "Future", text: "Hum dono ko abhi bahut saari trips, chai dates aur memories banani hain ✈️☕" },
    { cat: "Cute Note", text: "Aaj ka order: thoda paani piyo, smile karo, aur mujhe ek cute sa message bhejo 😉" },
    { cat: "Promise", text: "Main kabhi tumhara haath nahi chhodunga, chahe waqt jaisa bhi ho 🤝❤️" },
    { cat: "Shayari", text: "Hazaron chehre hain is duniya mein, par sukoon sirf tumhe dekh kar milta hai ✨" },
    { cat: "Reminder", text: "Tum jitni strong ho, tumhe khud bhi uska andaza nahi hai — proud of you, Areeba!" },
    { cat: "Love Note", text: "Agar phir se life choose karni pade, toh har baar sirf tumhe choose karunga 💖" },
    { cat: "Cute Note", text: "Tumhare bina time bahut slow chalta hai, aur tumhare saath pata hi nahi chalta." },
    { cat: "Memory", text: "Sirf 9 din ki dosti mein samajh aa gaya tha ki tum hi meri special one ho ❤️" },
    { cat: "Compliment", text: "Tumhari awaaz sun kar saari thakaan gayab ho jaati hai 🎙️✨" },
    { cat: "Promise", text: "Ladai hogi toh bhi baat karke solve karenge — kabhi door nahi jayenge." },
    { cat: "Love Note", text: "Tum meri duaon ka sabse khoobsurat jawab ho, Junnuuu 🤲❤️" },
    { cat: "Cute Note", text: "Ek virtual hug aur forehead kiss meri taraf se abhi ke abhi 🫂💖" },
    { cat: "Shayari", text: "Na chaand chahiye na sitaare, bas poori zindagi haath mein haath tumhare 🌙" },
    { cat: "Future", text: "Ek din hum dono apni poori kahani has-has kar yaad karenge 🏡❤️" },
    { cat: "Reminder", text: "Overthink band karo madam, main kahin nahi ja raha — yahin hoon tumhare paas!" },
    { cat: "Compliment", text: "Tum jab excited hokar koi baat batati ho, woh mera favourite scene hota hai 😊" },
    { cat: "Love Note", text: "Meri har chhoti badi khushi tumhare saath share karne ka mann karta hai." },
    { cat: "Memory", text: "07 August 2009 — jis din meri favourite insaan is duniya mein aayi 🎂" },
    { cat: "Promise", text: "Tumhare dreams poore karne mein main hamesha tumhara sabse bada supporter rahunga ✨" },
    { cat: "Cute Note", text: "Yaad rakhna: Areeba hamesha sahi hoti hai (almost hamesha 😂❤️)." },
    { cat: "Love Note", text: "Tumhare saath simple si baatein bhi sabse special memory ban jaati hain." },
    { cat: "Shayari", text: "Dil ki har dhadkan mein bas ek hi naam hai, meri subah aur shaam bas tumhare naam hai 💖" },
    { cat: "Reminder", text: "Apna khayal rakho Junnuuu — tum mere liye bahut zyada precious ho 🤍" },
    { cat: "Future", text: "Barish, garam chai, aur hum dono — yeh date abhi pending hai 🌧️☕" },
    { cat: "Compliment", text: "Tumhari aankhon mein ek alag hi pyaara sa sukoon hai ✨" },
    { cat: "Love Note", text: "Thank you meri life mein aane ke liye aur use itna khoobsurat banane ke liye ❤️" },
    { cat: "Cute Note", text: "Chalo ab thoda muskura do — dekho kitni pyaari lag rahi ho abhi 😊" },
    { cat: "Promise", text: "Har saal mera pyaar tumhare liye kam nahi, aur zyada hota jayega ♾️" },
    { cat: "Reminder", text: "Jab bhi mood off ho, yeh jar khol lena — Saeed ka pyaar hamesha yahin milega 💌" },
    { cat: "Love Note", text: "Tum sirf meri girlfriend nahi, meri best friend aur sukoon ho ❤️" },
    { cat: "Special", text: "I love you so much, Areeba — aaj bhi, kal bhi, aur hamesha bhi. Tumhara Saeed 💖" }
  ];

  const jarTrigger = document.getElementById("jarTrigger");
  const pickBtn = document.getElementById("pickNoteBtn");
  const badgeEl = document.getElementById("jarNoteBadge");
  const textEl = document.getElementById("jarNoteText");
  const metaEl = document.getElementById("jarNoteMeta");

  if (!jarTrigger || !textEl) return;

  let remaining = NOTES.map((_, i) => i);
  const seen = new Set();

  function pickNote() {
    jarTrigger.classList.remove("shaking");
    void jarTrigger.offsetWidth;
    jarTrigger.classList.add("shaking");

    if (!remaining.length) {
      remaining = NOTES.map((_, i) => i);
    }

    const randPos = Math.floor(Math.random() * remaining.length);
    const noteIdx = remaining.splice(randPos, 1)[0];
    seen.add(noteIdx);

    const item = NOTES[noteIdx];
    if (badgeEl) badgeEl.textContent = `💌 ${item.cat} • #${noteIdx + 1}`;
    textEl.textContent = item.text;
    if (metaEl) metaEl.textContent = `Notes read: ${seen.size} / ${NOTES.length}`;

    if (seen.size === NOTES.length && typeof window.launchConfetti === "function") {
      window.launchConfetti();
    }
  }

  jarTrigger.addEventListener("click", pickNote);
  jarTrigger.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      pickNote();
    }
  });
  if (pickBtn) pickBtn.addEventListener("click", pickNote);
})();