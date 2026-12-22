// Apni real photos add karne ke liye bas src, title, date aur category edit karein
const PHOTOS = [
  { src: "../assets/images/photos/1.jpg", title: "Our First Meet", date: "05 May 2023", category: "special" },
  { src: "../assets/images/photos/2.jpg", title: "Best Smile Ever", date: "My Favourite View", category: "cute" },
  { src: "../assets/images/photos/3.jpg", title: "Late Night Talks", date: "Endless Vibes", category: "special" },
  { src: "../assets/images/photos/4.jpg", title: "Favorite Date", date: "Just Us Two", category: "dates" },
  { src: "../assets/images/photos/5.jpg", title: "Silly Moments", date: "Pure Happiness", category: "cute" },
  { src: "../assets/images/photos/6.jpg", title: "Forever Together", date: "My Safe Place", category: "dates" }
];

let currentList = [...PHOTOS];
let currentIndex = 0;

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("galleryGrid");
  const lightbox = document.getElementById("lightbox");
  if (!grid) return;

  function render(list) {
    currentList = list;
    grid.innerHTML = list.map((p, i) => `
      <div class="polaroid-card" data-idx="${i}">
        <img src="${p.src}" alt="${p.title}" loading="lazy" />
        <div class="polaroid-caption">
          <h3>${p.title}</h3>
          <span>${p.date}</span>
        </div>
      </div>
    `).join("");

    grid.querySelectorAll(".polaroid-card").forEach((c) => {
      c.addEventListener("click", () => openLB(Number(c.dataset.idx)));
    });
  }

  function openLB(i) {
    currentIndex = i;
    const p = currentList[i];
    document.getElementById("lightboxImg").src = p.src;
    document.getElementById("lightboxTitle").textContent = p.title;
    document.getElementById("lightboxDate").textContent = p.date;
    lightbox.classList.add("open");
  }

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.filter;
      render(cat === "all" ? PHOTOS : PHOTOS.filter((p) => p.category === cat));
    });
  });

  document.getElementById("lightboxClose").addEventListener("click", () => lightbox.classList.remove("open"));
  document.getElementById("lightboxPrev").addEventListener("click", () => openLB((currentIndex - 1 + currentList.length) % currentList.length));
  document.getElementById("lightboxNext").addEventListener("click", () => openLB((currentIndex + 1) % currentList.length));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.remove("open");
  });

  render(PHOTOS);
});