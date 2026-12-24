(function () {
  // ========================================================
  // 1. WHY YOU CARDS (8 REASONS)
  // ========================================================
  const REASONS = [
    {
      num: "Reason #01",
      icon: "😊",
      title: "Tumhari Smile",
      desc: "Meri jaan, tumhari ek pyaari si smile mera poora kharab din seconds mein theek kar deti hai."
    },
    {
      num: "Reason #02",
      icon: "🤍",
      title: "Tumhara Saaf Dil",
      desc: "Tum sabki itni care karti ho — tumhara dil sach mein duniya mein sabse khoobsurat hai, mera baccha."
    },
    {
      num: "Reason #03",
      icon: "🌙",
      title: "Mera Sukoon",
      desc: "Din bhar ki saari tension aur thakaan sirf tumse baat karke gayab ho jaati hai, mera betu."
    },
    {
      num: "Reason #04",
      icon: "😤",
      title: "Tumhara Cute Gussa",
      desc: "Jab tum chhoti-chhoti baaton par gussa hoti ho, tab bhi itni adorable lagti ho ki manane mein mazaa aata hai."
    },
    {
      num: "Reason #05",
      icon: "🤝",
      title: "Meri Best Friend",
      desc: "05 May se lekar aaj tak tum sirf meri mohabbat nahi, meri sabse achi aur sabse bharosemand dost ho."
    },
    {
      num: "Reason #06",
      icon: "✨",
      title: "Chhoti Chhoti Baatein",
      desc: "Tum jab excited hokar apna poora din mujhe sunati ho, woh mere din ka sabse favourite hissa hota hai."
    },
    {
      num: "Reason #07",
      icon: "🛡️",
      title: "Hamesha Saath Rehna",
      desc: "Har ache aur bure waqt mein bina judge kiye mera saath dena — yeh cheez mujhe tumse aur zyada pyaar karwati hai."
    },
    {
      num: "Reason #08",
      icon: "♾️",
      title: "Just Being You",
      desc: "Mujhe tumhari har aadat, har baat, aur tum jaisi ho bilkul waisi hi pasand ho — forever, meri jaan ❤️"
    }
  ];

  const reasonsGrid = document.getElementById("reasonsGrid");
  if (reasonsGrid) {
    reasonsGrid.innerHTML = "";
    REASONS.forEach((r) => {
      const card = document.createElement("div");
      card.className = "reason-card";
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");

      card.innerHTML = `
        <div class="reason-inner">
          <div class="reason-face reason-front">
            <span class="reason-num">${r.num}</span>
            <span class="reason-icon">${r.icon}</span>
            <h3>${r.title}</h3>
          </div>
          <div class="reason-face reason-back">
            <p>${r.desc}</p>
          </div>
        </div>
      `;

      card.addEventListener("click", () => card.classList.toggle("flipped"));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          card.classList.toggle("flipped");
        }
      });

      reasonsGrid.appendChild(card);
    });
  }

  // ========================================================
  // 2. OPEN WHEN MOOD ENVELOPES (12 CARDS)
  // ========================================================
  const ENVELOPES = [
    {
      emoji: "🥺",
      tag: "Missing Me",
      title: "Open When You Miss Me",
      preview: "Jab meri bahut yaad aaye aur paas na rahoon...",
      letter:
        "Meri jaan,\n\nAgar tum yeh envelope khol rahi ho, toh samajh lo main bhi bilkul isi waqt tumhe yaad kar raha hoon. Doori sirf kuch kilometer ki hoti hai, dil se main hamesha tumhare sabse kareeb hoon.\n\nAankhein band karo, ek gehri saans lo, aur jaldi se mujhe call ya text karo — main hamesha tumhare liye yahin hoon mera baccha 🫂❤️"
    },
    {
      emoji: "😤",
      tag: "Angry Mode",
      title: "Open When You're Angry With Me",
      preview: "Jab maine koi galti ki ho ya tum naraaz ho...",
      letter:
        "Mera betu,\n\nSabse pehle — I'm really sorry! 🥺 Chahe meri galti chhoti ho ya badi, mera kabhi irada tumhe hurt karne ka nahi hota. Tumhara gussa bhi sirf isliye hota hai kyunki tum mujhse itna pyaar karti ho.\n\nAb thoda sa gussa kam karo, mujhe ek mauka do manane ka, aur yaad rakho — hamari ladai sirf kuch pal ki hoti hai, par hamara saath poori zindagi ka ❤️"
    },
    {
      emoji: "🌙",
      tag: "Late Night",
      title: "Open When You Can't Sleep",
      preview: "Jab raat ko neend na aaye aur dimaag mein baatein chalein...",
      letter:
        "Mera baccha,\n\nPhone ki brightness thodi kam karo, aaram se let jao, aur saari tension kal par chhod do. Background mein hamara soft song chalne do aur sirf hamare ache pal yaad karo.\n\nTum safe ho, loved ho, aur main hamesha tumhare saath hoon. Ab pyaar se aankhein band karo — Good Night meri jaan 🌙✨"
    },
    {
      emoji: "🌧️",
      tag: "Low / Overthinking",
      title: "Open When You Feel Low",
      preview: "Jab mood off ho ya bina baat overthinking ho rahi ho...",
      letter:
        "Meri jaan,\n\nHar din perfect nahi hota, aur kabhi-kabhi low feel karna bilkul normal hai. Par ek baat kabhi mat bhoolna — tum akele nahi ho. Jo bhi dimaag mein chal raha hai, bina soche mujhse share karo.\n\nTum jitni strong aur special ho, utna koi aur nahi hai. Thoda paani piyo, ek lambi saans lo — sab theek ho jayega mera betu 🤍"
    },
    {
      emoji: "💪",
      tag: "Motivation",
      title: "Open When You Doubt Yourself",
      preview: "Jab lage ki cheezein mushkil ho rahi hain...",
      letter:
        "Mera baccha,\n\nMujhe tum par aur tumhari mehnat par 100% bharosa hai. Ab tak tumne jitni bhi mushkilein akele handle ki hain, unse saaf dikhta hai ki tum kuch bhi achieve kar sakti ho.\n\nHar chhote kadam par main tumhara sabse bada cheerleader bankar khada hoon — go shine, meri jaan! 🌟👑"
    },
    {
      emoji: "😊",
      tag: "Happy Vibes",
      title: "Open When You're Super Happy",
      preview: "Jab kuch bahut acha hua ho aur smile ruk nahi rahi...",
      letter:
        "Yaaay mera betu! 🎉💖\n\nTum khush hoti ho toh sach mein lagta hai meri poori duniya roshan ho gayi. Is moment ko poora enjoy karo, ek cute si photo click karo, aur mujhe poori kahani detail mein sunao.\n\nDua hai ki tumhare chehre par yeh smile hamesha aise hi bani rahe, meri jaan ❤️✨"
    },
    {
      emoji: "😮‍💨",
      tag: "Tired / Stressed",
      title: "Open When You're Exhausted",
      preview: "Jab din bahut thaka dene wala aur heavy raha ho...",
      letter:
        "Mera baccha,\n\nAaj tumne bahut mehnat kar li — ab thoda break lo. Saara kaam aur tension side mein rakho, paani piyo, aur thodi der bas aaram karo.\n\nTumhe har waqt sab kuch perfect karne ki zaroorat nahi hai. Mere liye tumhara khush aur relaxed rehna sabse zyada important hai meri jaan 🤍☕"
    },
    {
      emoji: "🫂",
      tag: "Feeling Alone",
      title: "Open When You Feel Lonely",
      preview: "Jab aas-paas log hote hue bhi akela feel ho...",
      letter:
        "Mera betu,\n\nChahe hum us pal saamne baithe hon ya phone ki screen ke do taraf, tum kabhi akeli nahi ho. Mera dil, mera waqt, aur meri har dua hamesha tumhare saath hai.\n\nBas ek message ya missed call karo — main har kaam chhod kar tumse baat karne aa jaunga meri jaan ❤️🫂"
    },
    {
      emoji: "🌸",
      tag: "Instant Smile",
      title: "Open When You Need a Smile",
      preview: "Bas aise hi, bina wajah thoda sa muskurane ke liye...",
      letter:
        "Hey cutie, mera baccha! 🌸😉\n\nEk chhota sa fact suno: duniya mein 800 crore log hain, par meri aankhon ko sirf ek hi chehra sabse zyada pasand hai — aur woh abhi yeh message padh rahi hai!\n\nDekho aa gayi na chhoti si smile? Bas aise hi muskurati raho meri jaan 💖✨"
    },
    {
      emoji: "🍵",
      tag: "Get Well Soon",
      title: "Open When You're Not Feeling Well",
      preview: "Jab tabiyat thodi down ho ya sar dard ho raha ho...",
      letter:
        "Mera betu,\n\nApna bilkul extra khayal rakho abhi! Time par dawai lena, garam paani ya chai peena, aur phone kam chala kar proper rest karna — koi bahana nahi chalega 😤❤️\n\nKaash main abhi paas hota toh tumhari poori care karta. Jaldi theek ho jao mera baccha, I love you 🤍🍵"
    },
    {
      emoji: "👑",
      tag: "Reassurance",
      title: "Open When You Overthink About Us",
      preview: "Jab dil mein chhota sa bhi doubt ya insecurity aaye...",
      letter:
        "Meri jaan,\n\nEk baat hamesha ke liye dimaag aur dil mein lock kar lo — meri life mein tumhari jagah koi nahi le sakta. Na pehle koi tha, na ab hai, aur na kabhi hoga.\n\nHar roz, har mood mein, har situation mein meri choice sirf aur sirf tum ho, Areeba. Never doubt my love for you mera baccha 💍❤️"
    },
    {
      emoji: "🎉",
      tag: "Special Day",
      title: "Open On Any Special Day",
      preview: "Hamari anniversary, tumhara birthday, ya koi bhi khaas din...",
      letter:
        "Happy Special Day meri jaan! 🎂💍✨\n\n05 May ki dosti se lekar 14 May ke 11:34 AM tak, aur uske baad ke har ek din ne mujhe aur zyada lucky feel karwaya hai. Tum meri zindagi ka sabse khoobsurat tohfa ho.\n\nAbhi bahut saare saal, surprises aur yaadein saath banani hain — thank you for being mine, mera betu! ❤️♾️"
    }
  ];

  const owGrid = document.getElementById("openWhenGrid");
  const modal = document.getElementById("owModal");
  const closeBtn = document.getElementById("owCloseBtn");
  const modalEmoji = document.getElementById("owModalEmoji");
  const modalTitle = document.getElementById("owModalTitle");
  const modalBody = document.getElementById("owModalBody");

  function openLetter(item) {
    if (!modal) return;
    if (modalEmoji) modalEmoji.textContent = item.emoji;
    if (modalTitle) modalTitle.textContent = item.title;
    if (modalBody) modalBody.textContent = item.letter;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (typeof window.launchConfetti === "function") window.launchConfetti();
  }

  function closeLetter() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (owGrid) {
    owGrid.innerHTML = "";
    ENVELOPES.forEach((item) => {
      const card = document.createElement("article");
      card.className = "glass-card envelope-card";
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");

      card.innerHTML = `
        <span class="env-emoji">${item.emoji}</span>
        <span class="env-tag">${item.tag}</span>
        <h3>${item.title}</h3>
        <p>${item.preview}</p>
        <span class="env-open-pill">Open Envelope 💌</span>
      `;

      card.addEventListener("click", () => openLetter(item));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLetter(item);
        }
      });

      owGrid.appendChild(card);
    });
  }

  if (closeBtn) closeBtn.addEventListener("click", closeLetter);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeLetter();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("open")) {
      closeLetter();
    }
  });
})();