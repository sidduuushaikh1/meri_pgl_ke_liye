(function () {
  const STORAGE_KEY = "areeba_saeed_dreams_list_v1";

  const DEFAULT_DREAMS = [
    { id: 1, text: "Saath mein ek peaceful sunset beach walk aur photo session 🌅", category: "Travel", completed: false },
    { id: 2, text: "Late night coffee date aur bina phone dekhe ghanto baatein ☕", category: "Dates", completed: false },
    { id: 3, text: "Har ladai ko ego side rakh kar pyaar se solve karne ka waada ❤️", category: "Promise", completed: true },
    { id: 4, text: "Hills ya snow wali jagah par saath trip par jaana 🏔️", category: "Travel", completed: false },
    { id: 5, text: "Ek dusre ke dreams aur career goals ko hamesha support karna ✨", category: "Life Goals", completed: true },
    { id: 6, text: "Har saal 14 May aur 07 August ko kuch special celebrate karna 💍🎂", category: "Promise", completed: false },
    { id: 7, text: "Saath mein barish mein chai peena aur long drive par jaana 🌧️", category: "Cute", completed: false },
    { id: 8, text: "Apna ek sukoon bhara pyara sa ghar banana 🏡💖", category: "Life Goals", completed: false }
  ];

  const CATEGORY_LABELS = {
    Travel: "✈️ Travel",
    Dates: "☕ Dates & Moments",
    Promise: "💍 Promise",
    "Life Goals": "🏡 Life Goals",
    Cute: "💖 Cute Things"
  };

  const form = document.getElementById("dreamForm");
  const input = document.getElementById("dreamInput");
  const categorySelect = document.getElementById("dreamCategory");
  const listEl = document.getElementById("dreamsList");
  const emptyEl = document.getElementById("dreamsEmpty");
  const completedCountEl = document.getElementById("completedCount");
  const totalCountEl = document.getElementById("totalCount");
  const progressPercentEl = document.getElementById("progressPercent");
  const progressBarEl = document.getElementById("dreamsProgressBar");
  const filterBtns = document.querySelectorAll(".dream-filters .filter-btn");

  if (!form || !input || !listEl) return;

  let currentFilter = "all";
  let dreams = loadDreams();

  function loadDreams() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}
    return DEFAULT_DREAMS.slice();
  }

  function saveDreams() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dreams));
    } catch (e) {}
  }

  function updateStats() {
    const total = dreams.length;
    const completed = dreams.filter((d) => d.completed).length;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

    if (completedCountEl) completedCountEl.textContent = String(completed);
    if (totalCountEl) totalCountEl.textContent = String(total);
    if (progressPercentEl) progressPercentEl.textContent = `${percent}%`;
    if (progressBarEl) progressBarEl.style.width = `${percent}%`;
  }

  function renderDreams() {
    updateStats();
    listEl.innerHTML = "";

    const filtered = dreams.filter((item) => {
      if (currentFilter === "pending") return !item.completed;
      if (currentFilter === "completed") return item.completed;
      return true;
    });

    if (!filtered.length) {
      if (emptyEl) emptyEl.classList.remove("hidden");
      return;
    }

    if (emptyEl) emptyEl.classList.add("hidden");

    filtered.forEach((item) => {
      const card = document.createElement("div");
      card.className = `glass-card dream-item${item.completed ? " completed" : ""}`;

      const left = document.createElement("div");
      left.className = "dream-left";

      const checkBtn = document.createElement("button");
      checkBtn.type = "button";
      checkBtn.className = "dream-check";
      checkBtn.setAttribute("aria-label", "Toggle Completed");
      checkBtn.textContent = item.completed ? "✓" : "";
      checkBtn.addEventListener("click", () => toggleDream(item.id));

      const content = document.createElement("div");
      content.className = "dream-content";

      const textEl = document.createElement("span");
      textEl.className = "dream-text";
      textEl.textContent = item.text;

      const badge = document.createElement("span");
      badge.className = "dream-cat-badge";
      badge.textContent = CATEGORY_LABELS[item.category] || item.category;

      content.appendChild(textEl);
      content.appendChild(badge);
      left.appendChild(checkBtn);
      left.appendChild(content);

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "dream-delete";
      delBtn.setAttribute("aria-label", "Delete Dream");
      delBtn.textContent = "✕";
      delBtn.addEventListener("click", () => deleteDream(item.id));

      card.appendChild(left);
      card.appendChild(delBtn);
      listEl.appendChild(card);
    });
  }

  function toggleDream(id) {
    let becameCompleted = false;
    dreams = dreams.map((item) => {
      if (item.id === id) {
        becameCompleted = !item.completed;
        return { ...item, completed: !item.completed };
      }
      return item;
    });
    saveDreams();
    renderDreams();
    if (becameCompleted && typeof window.launchConfetti === "function") {
      window.launchConfetti();
    }
  }

  function deleteDream(id) {
    dreams = dreams.filter((item) => item.id !== id);
    saveDreams();
    renderDreams();
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    const newDream = {
      id: Date.now(),
      text: text,
      category: categorySelect ? categorySelect.value : "Travel",
      completed: false
    };

    dreams.unshift(newDream);
    saveDreams();

    input.value = "";
    if (currentFilter === "completed") {
      currentFilter = "all";
      filterBtns.forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-filter") === "all");
      });
    }
    renderDreams();
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.getAttribute("data-filter") || "all";
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderDreams();
    });
  });

  renderDreams();
})();