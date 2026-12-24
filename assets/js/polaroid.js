(function () {
  const THEMES = {
    cream: {
      bg: "#fdf8f5",
      border: "#e8d5cc",
      caption: "#2b1220",
      date: "#8c5468",
      photoBg: "#efe4de"
    },
    rosegold: {
      bg: "#210c18",
      border: "#e8b4a0",
      caption: "#fff3ef",
      date: "#e8b4a0",
      photoBg: "#13060d"
    },
    blush: {
      bg: "#fce4ec",
      border: "#f4b4c6",
      caption: "#4a152b",
      date: "#9c4667",
      photoBg: "#f5d0dc"
    },
    midnight: {
      bg: "#0e0b16",
      border: "#f2c98a",
      caption: "#fff7e6",
      date: "#f2c98a",
      photoBg: "#1a1426"
    }
  };

  const canvas = document.getElementById("polaroidCanvas");
  const fileInput = document.getElementById("polFileInput");
  const captionInput = document.getElementById("polCaptionInput");
  const dateInput = document.getElementById("polDateInput");
  const stickerSelect = document.getElementById("polStickerSelect");
  const themeBtns = document.querySelectorAll("#polThemeBtns .pol-theme-btn");
  const downloadBtn = document.getElementById("downloadPolaroidBtn");

  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let currentTheme = "cream";
  let loadedImg = null;

  function drawCoverImage(img, x, y, w, h) {
    const imgRatio = img.width / img.height;
    const boxRatio = w / h;
    let sx = 0;
    let sy = 0;
    let sw = img.width;
    let sh = img.height;

    if (imgRatio > boxRatio) {
      sw = img.height * boxRatio;
      sx = (img.width - sw) / 2;
    } else {
      sh = img.width / boxRatio;
      sy = (img.height - sh) / 2;
    }

    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  }

  function renderPolaroid() {
    const W = canvas.width;
    const H = canvas.height;
    const theme = THEMES[currentTheme] || THEMES.cream;

    // Outer frame
    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = theme.border;
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, W - 10, H - 10);

    // Photo window
    const padX = 56;
    const padTop = 58;
    const photoW = W - padX * 2;
    const photoH = 780;

    ctx.fillStyle = theme.photoBg;
    ctx.fillRect(padX, padTop, photoW, photoH);

    if (loadedImg) {
      drawCoverImage(loadedImg, padX, padTop, photoW, photoH);
    } else {
      // Elegant placeholder
      const grad = ctx.createLinearGradient(padX, padTop, padX + photoW, padTop + photoH);
      grad.addColorStop(0, "#4a1730");
      grad.addColorStop(1, "#1a0913");
      ctx.fillStyle = grad;
      ctx.fillRect(padX, padTop, photoW, photoH);

      ctx.textAlign = "center";
      ctx.fillStyle = "#f6d3c4";
      ctx.font = "64px sans-serif";
      ctx.fillText("📸", W / 2, padTop + photoH / 2 - 42);

      ctx.font = "600 30px sans-serif";
      ctx.fillStyle = "#ffffff";
      ctx.fillText("Select a Photo, Mera Baccha", W / 2, padTop + photoH / 2 + 30);

      ctx.font = "400 22px sans-serif";
      ctx.fillStyle = "#d9bcc6";
      ctx.fillText("Your Polaroid preview will appear here ✨", W / 2, padTop + photoH / 2 + 74);
    }

    // Subtle inner border around photo
    ctx.strokeStyle = "rgba(0, 0, 0, 0.12)";
    ctx.lineWidth = 2;
    ctx.strokeRect(padX, padTop, photoW, photoH);

    // Sticker
    const sticker = stickerSelect ? stickerSelect.value : "";
    if (sticker) {
      ctx.font = "68px sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(sticker, padX + photoW - 22, padTop + 82);
    }

    // Caption & Date
    const caption = (captionInput ? captionInput.value : "").trim() || "Meri Jaan & Me ❤️";
    const dateText = (dateInput ? dateInput.value : "").trim();

    ctx.textAlign = "center";
    ctx.fillStyle = theme.caption;
    ctx.font = "italic 600 44px Georgia, serif";
    ctx.fillText(caption, W / 2, padTop + photoH + 110);

    if (dateText) {
      ctx.fillStyle = theme.date;
      ctx.font = "500 24px sans-serif";
      ctx.fillText(dateText, W / 2, padTop + photoH + 166);
    }

    ctx.fillStyle = theme.date;
    ctx.globalAlpha = 0.65;
    ctx.font = "500 18px sans-serif";
    ctx.fillText("Areeba & Saeed • Forever", W / 2, H - 34);
    ctx.globalAlpha = 1;
  }

  if (fileInput) {
    fileInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          loadedImg = img;
          renderPolaroid();
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  if (captionInput) captionInput.addEventListener("input", renderPolaroid);
  if (dateInput) dateInput.addEventListener("input", renderPolaroid);
  if (stickerSelect) stickerSelect.addEventListener("change", renderPolaroid);

  themeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentTheme = btn.getAttribute("data-theme") || "cream";
      themeBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderPolaroid();
    });
  });

  if (downloadBtn) {
    downloadBtn.addEventListener("click", () => {
      const link = document.createElement("a");
      link.download = `areeba-saeed-polaroid-${Date.now()}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      if (typeof window.launchConfetti === "function") window.launchConfetti();
    });
  }

  renderPolaroid();
})();