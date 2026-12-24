window.launchConfetti = function (count = 36) {
  const icons = ["❤️", "💖", "✨", "🎉", "🌸", "💛"];
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const el = document.createElement("span");
      el.className = "confetti-piece";
      el.textContent = icons[Math.floor(Math.random() * icons.length)];
      el.style.left = Math.random() * 100 + "vw";
      el.style.fontSize = 14 + Math.random() * 14 + "px";
      const dur = 2.6 + Math.random() * 2.2;
      el.style.animationDuration = dur + "s";
      document.body.appendChild(el);
      setTimeout(() => el.remove(), dur * 1000);
    }, i * 45);
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("hearts-container");
  const floatIcons = ["❤️", "✨", "🤍", "💖"];

  function spawnHeart() {
    if (!container) return;
    const h = document.createElement("span");
    h.className = "floating-heart";
    h.textContent = floatIcons[Math.floor(Math.random() * floatIcons.length)];
    h.style.left = Math.random() * 100 + "vw";
    h.style.fontSize = 12 + Math.random() * 14 + "px";
    const dur = 8 + Math.random() * 6;
    h.style.animationDuration = dur + "s";
    container.appendChild(h);
    setTimeout(() => h.remove(), dur * 1000);
  }

  for (let i = 0; i < 6; i++) setTimeout(spawnHeart, i * 400);
  setInterval(spawnHeart, 1150);

  let lastSparkle = 0;
  const sparkles = ["✨", "💖", "🤍"];
  function createSparkle(x, y) {
    const now = Date.now();
    if (now - lastSparkle < 75) return;
    lastSparkle = now;
    const sp = document.createElement("span");
    sp.className = "sparkle-particle";
    sp.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
    sp.style.left = x + "px";
    sp.style.top = y + "px";
    document.body.appendChild(sp);
    setTimeout(() => sp.remove(), 850);
  }

  document.addEventListener("mousemove", (e) => createSparkle(e.clientX, e.clientY));
  document.addEventListener("touchstart", (e) => {
    if (e.touches[0]) createSparkle(e.touches[0].clientX, e.touches[0].clientY);
  });
});