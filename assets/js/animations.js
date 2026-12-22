document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("hearts-container");
  const floatIcons = ["❤️", "✨", "🥂", "🤍", "💖"];

  function spawnHeart() {
    if (!container) return;
    const h = document.createElement("span");
    h.className = "floating-heart";
    h.textContent = floatIcons[Math.floor(Math.random() * floatIcons.length)];
    h.style.left = Math.random() * 100 + "vw";
    h.style.fontSize = 12 + Math.random() * 16 + "px";
    const dur = 8 + Math.random() * 6;
    h.style.animationDuration = dur + "s";
    container.appendChild(h);
    setTimeout(() => h.remove(), dur * 1000);
  }

  for (let i = 0; i < 6; i++) setTimeout(spawnHeart, i * 400);
  setInterval(spawnHeart, 1100);

  // Scroll Reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.14 }
    );
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // Cursor / Tap Sparkle Trail
  let lastSparkle = 0;
  const sparkles = ["✨", "💖", "🤍", "✦"];

  function createSparkle(x, y) {
    const now = Date.now();
    if (now - lastSparkle < 65) return;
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
