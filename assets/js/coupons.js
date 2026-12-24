(function () {
  const STORAGE_KEY = "areeba_saeed_redeemed_coupons_v1";
  const WHATSAPP_NUMBER = "9226460424"; // Apna WhatsApp number yahan daalo

  const COUPONS = [
    {
      id: "no-fight",
      icon: "🕊️",
      tag: "Instant Peace",
      title: "1 Free Fight Forgiveness",
      desc: "Is pass ke baad koi behas nahi — areeeba turant sorry bolegi aur pyaar se manayegi.",
      validity: "Valid Forever"
    },
    {
      id: "food-treat",
      icon: "🍕",
      tag: "Foodie Pass",
      title: "Favourite Food Treat",
      desc: "Areeba ki pasand ka jo bhi khana ya dessert mann kare — bina soche order ya outing!",
      validity: "Valid Anytime"
    },
    {
      id: "late-call",
      icon: "📞",
      tag: "Midnight Special",
      title: "Unlimited Late Night Call",
      desc: "Jab tak neend na aaye tab tak sirf baatein, hasi-mazaak aur poori attention.",
      validity: "Valid 24/7"
    },
    {
      id: "hug-pass",
      icon: "🫂",
      tag: "Warmth Pass",
      title: "Tightest 5-Minute Hug",
      desc: "Agli mulaqat mein bina chhode ek lamba, sukoon bhara hug — no excuses allowed.",
      validity: "Valid Forever"
    },
    {
      id: "yes-day",
      icon: "👑",
      tag: "Queen Mode",
      title: "1 Full 'Yes' Day",
      desc: "Poore din har cute demand par sirf 'Haan meri jaan' bolege dono.",
      validity: "Special Pass"
    },
    {
      id: "movie-night",
      icon: "🎬",
      tag: "Cozy Time",
      title: "Movie / Show of Your Choice",
      desc: "Areeba jo movie ya series chune, dono saath dekhenge — chahe jitni bhi baar dekhi ho.",
      validity: "Valid Anytime"
    },
    {
      id: "surprise-gift",
      icon: "🎁",
      tag: "Surprise",
      title: "Mystery Cute Gift",
      desc: "Is coupon ko redeem karte hi mere upar ek pyaara sa surprise gift udhaar ho jayega.",
      validity: "Valid Forever"
    },
    {
      id: "photo-shoot",
      icon: "📸",
      tag: "Memories",
      title: "Personal Photographer Pass",
      desc: "Jab tak meri jaan ki perfect photo na aaye, tb tk me photos bina shikayat click karega.",
      validity: "Unlimited Retakes"
    }
  ];

  const grid = document.getElementById("couponsGrid");
  const countEl = document.getElementById("redeemedCount");
  const resetBtn = document.getElementById("resetCouponsBtn");
  if (!grid) return;

  let redeemedIds = [];
  try {
    redeemedIds = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(redeemedIds)) redeemedIds = [];
  } catch (e) {
    redeemedIds = [];
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(redeemedIds));
    } catch (e) {}
  }

  function openWhatsAppClaim(coupon) {
    if (!WHATSAPP_NUMBER || WHATSAPP_NUMBER.includes("X")) return;
    const msg = encodeURIComponent(
      `Hey Saeed ❤️ Maine apna Love Coupon redeem kiya hai: "${coupon.title}" ${coupon.icon} — ab jaldi poora karo! 😉`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  }

  function render() {
    grid.innerHTML = "";
    if (countEl) {
      countEl.textContent = `${redeemedIds.length} / ${COUPONS.length}`;
    }

    COUPONS.forEach((c) => {
      const isRedeemed = redeemedIds.includes(c.id);
      const card = document.createElement("article");
      card.className = `glass-card coupon-card${isRedeemed ? " redeemed" : ""}`;

      card.innerHTML = `
        <span class="coupon-stamp">REDEEMED</span>
        <div>
          <div class="coupon-head">
            <span class="coupon-icon">${c.icon}</span>
            <span class="coupon-tag">${c.tag}</span>
          </div>
          <h3>${c.title}</h3>
          <p>${c.desc}</p>
        </div>
        <div class="coupon-footer">
          <span class="coupon-validity">${c.validity}</span>
          <button type="button" class="coupon-claim-btn">
            ${isRedeemed ? "Claim on WhatsApp ✓" : "Redeem Now 🎟️"}
          </button>
        </div>
      `;

      const btn = card.querySelector(".coupon-claim-btn");
      btn.addEventListener("click", () => {
        if (!isRedeemed) {
          redeemedIds.push(c.id);
          saveState();
          if (typeof window.launchConfetti === "function") window.launchConfetti();
          render();
        }
        openWhatsAppClaim(c);
      });

      grid.appendChild(card);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      redeemedIds = [];
      saveState();
      render();
    });
  }

  render();
})();