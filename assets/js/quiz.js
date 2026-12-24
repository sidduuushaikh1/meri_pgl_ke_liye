(function () {
  const QUESTIONS_PER_ROUND = 6;
  const LAST_ROUND_KEY = "areeba_saeed_last_quiz_ids";

  const questions = [
    {
      question: "Mere saath tumhara favourite moment kya hoga?",
      options: [
        "Late night baatein",
        "Saath mein ghoomna",
        "Ek dusre ko tease karna",
        "Bas saath rehna"
      ],
      answer: 3,
      right: "Bas saath rehna hi sabse special hai ❤️",
      wrong: "Socho zara, mere saath har pal special hai!"
    },
    {
      question: "Agar main ek din tumse baat na karu toh?",
      options: [
        "Gussa ho jaungi",
        "Tumhe miss karungi",
        "Khud message karungi",
        "Teeno karungi"
      ],
      answer: 4,
      right: "Mujhe pata tha! 😂❤️",
      wrong: "Itna bhi attitude nahi dikhana madam!"
    },
    {
      question: "Meri kaunsi baat tumhe sabse zyada pasand hai?",
      options: [
        "Mera nature",
        "Meri care",
        "Meri baatein",
        "Sab kuch"
      ],
      answer: 3,
      right: "Aww, ye hui na baat! 🥹",
      wrong: "Ek baar aur soch lo!"
    },
    {
      question: "Agar hum dono kahin kho jaayein toh?",
      options: [
        "Google Maps kholenge",
        "Kisi se address poochhenge",
        "Saath mein raasta dhundhenge",
        "Wahin ghoomne lagenge"
      ],
      answer: 4,
      right: "Bas saath hona zaroori hai ❤️",
      wrong: "Teamwork madam, teamwork!"
    },
    {
      question: "Mujhe manane ka best tareeka kya hai?",
      options: [
        "Cute sa message",
        "Pyaari si smile",
        "Sorry bolna",
        "Thodi extra care"
      ],
      answer: 1,
      right: "Ek cute message kaafi hai! 💗",
      wrong: "Thoda aur effort lagao!"
    },
    {
      question: "Agar main tumhare liye surprise plan karu?",
      options: [
        "Excited ho jaungi",
        "Pehle hint maangungi",
        "Guess karne lagungi",
        "Surprise kharab kar dungi 😂"
      ],
      answer: 1,
      right: "Surprise ka excitement hi alag hai! 🎁",
      wrong: "Surprise ko surprise rehne do!"
    },
    {
      question: "Hamari perfect date kaisi hogi?",
      options: [
        "Long drive",
        "Dinner together",
        "Sunset walk",
        "Simple quality time"
      ],
      answer: 3,
      right: "Simple moments, best memories ❤️",
      wrong: "Ek baar dil se socho!"
    },
    {
      question: "Agar main tumhe ek nickname du toh?",
      options: [
        "Princess",
        "Cutie",
        "Junnuuu",
        "Meri favourite person"
      ],
      answer: 1,
      right: "Junnuuu naam toh special hai! 🥰",
      wrong: "Tumhara special naam toh yaad hona chahiye!"
    },
    {
      question: "Mere saath sabse zaroori cheez kya hai?",
      options: [
        "Trust",
        "Understanding",
        "Respect",
        "Ye teeno"
      ],
      answer: 3,
      right: "Bilkul! Yehi strong relationship ki foundation hai ❤️",
      wrong: "Trust, respect aur understanding teeno zaroori hain!"
    },
    {
      question: "Agar humari photo kharab aa jaaye toh?",
      options: [
        "Dobara click karenge",
        "Usi par hasenge",
        "Funny memory bana lenge",
        "Photo delete kar denge"
      ],
      answer: 2,
      right: "Memories perfect nahi, special honi chahiye! 📸",
      wrong: "Har imperfect moment bhi memory hota hai!"
    },
    {
      question: "Tumhe meri taraf se kya sabse zyada chahiye?",
      options: [
        "Time",
        "Attention",
        "Honesty",
        "Understanding"
      ],
      answer: 2,
      right: "Honesty hamesha important hai ❤️",
      wrong: "Iska jawab dil se sochna!"
    },
    {
      question: "Agar hum dono mein misunderstanding ho jaaye?",
      options: [
        "Baat karenge",
        "Ek dusre ko samjhenge",
        "Gusse mein chup rahenge",
        "Milkar solve karenge"
      ],
      answer: 3,
      right: "Problems ke against hum dono ek team! ❤️",
      wrong: "Baat karke solve karna better hai!"
    },
    {
      question: "Meri ek wish tumhare liye kya hogi?",
      options: [
        "Tum hamesha khush raho",
        "Tum apne dreams achieve karo",
        "Tumhe kabhi akela feel na ho",
        "Ye sab"
      ],
      answer: 3,
      right: "Tumhari happiness mere liye important hai! 💗",
      wrong: "Meri wish tumhari khushi se judi hai!"
    },
    {
      question: "Hamari story ka best part kya hai?",
      options: [
        "Pehli mulaqat",
        "Pehli conversation",
        "Saath bitaye moments",
        "Aane wale naye moments"
      ],
      answer: 3,
      right: "Abhi toh bahut si memories banana baaki hain! ✨",
      wrong: "Hamari story abhi continue ho rahi hai!"
    },
    {
      question: "Aakhir mein ek important sawaal: kya tum mere saath aur memories banana chahogi?",
      options: [
        "Of course ❤️",
        "Hamesha!",
        "Bilkul baccha!",
        "Ye bhi koi poochne ki baat hai?"
      ],
      answer: 4,
      right: "Quiz complete! Tum meri favourite story ka special part ho. ❤️",
      wrong: "Itna cute sawaal galat kaise ho sakta hai? 😂❤️"
    }
  ];

  const QUESTION_POOL = questions.map((item, idx) => ({
    ...item,
    id: idx
  }));

  const LAST_QUESTION_ID = QUESTION_POOL.length - 1;

  // DOM Elements
  const quizCard = document.getElementById("quizCard");
  const quizProgressText = document.getElementById("quizProgressText");
  const quizScoreEl = document.getElementById("quizScore");
  const quizProgressFill = document.getElementById("quizProgressFill");
  const quizQuestionEl = document.getElementById("quizQuestion");
  const quizOptionsEl = document.getElementById("quizOptions");
  const quizFeedbackEl = document.getElementById("quizFeedback");
  const quizNextBtn = document.getElementById("quizNextBtn");

  const quizResult = document.getElementById("quizResult");
  const resultEmoji = document.getElementById("resultEmoji");
  const resultTitle = document.getElementById("resultTitle");
  const resultScoreText = document.getElementById("resultScoreText");
  const resultMessage = document.getElementById("resultMessage");
  const quizRestartBtn = document.getElementById("quizRestartBtn");

  if (!quizCard || !quizQuestionEl || !quizOptionsEl) return;

  let currentQuestions = [];
  let currentIndex = 0;
  let score = 0;
  let answered = false;

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function pickFreshQuestions() {
    let lastIds = [];
    try {
      lastIds = JSON.parse(localStorage.getItem(LAST_ROUND_KEY) || "[]");
    } catch (e) {
      lastIds = [];
    }

    const fresh = shuffleArray(QUESTION_POOL.filter((item) => !lastIds.includes(item.id)));
    const previous = shuffleArray(QUESTION_POOL.filter((item) => lastIds.includes(item.id)));
    const selected = shuffleArray(fresh.concat(previous).slice(0, QUESTIONS_PER_ROUND));

    // Agar "Aakhir mein..." wala question aaye toh usko round ke last mein rakho
    const finalIdx = selected.findIndex((q) => q.id === LAST_QUESTION_ID);
    if (finalIdx !== -1) {
      const [finalQ] = selected.splice(finalIdx, 1);
      selected.push(finalQ);
    }

    try {
      localStorage.setItem(LAST_ROUND_KEY, JSON.stringify(selected.map((q) => q.id)));
    } catch (e) {}

    return selected;
  }

  function showElement(el) {
    if (!el) return;
    el.classList.remove("hidden");
    el.style.display = "";
  }

  function hideElement(el) {
    if (!el) return;
    el.classList.add("hidden");
    el.style.display = "none";
  }

  function startQuiz() {
    currentQuestions = pickFreshQuestions();
    currentIndex = 0;
    score = 0;
    answered = false;

    if (quizScoreEl) quizScoreEl.textContent = "0";
    hideElement(quizResult);
    showElement(quizCard);
    renderQuestion();
  }

  function renderQuestion() {
    answered = false;
    const item = currentQuestions[currentIndex];
    const total = currentQuestions.length;

    if (quizProgressText) {
      quizProgressText.textContent = `Question ${currentIndex + 1} / ${total}`;
    }
    if (quizProgressFill) {
      quizProgressFill.style.width = `${((currentIndex + 1) / total) * 100}%`;
    }

    quizQuestionEl.textContent = item.question;
    quizOptionsEl.innerHTML = "";
    if (quizFeedbackEl) {
      quizFeedbackEl.textContent = "";
      quizFeedbackEl.className = "quiz-feedback";
    }
    hideElement(quizNextBtn);

    item.options.forEach((optText, optIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.textContent = optText;
      btn.addEventListener("click", () => handleAnswer(btn, optIdx, item));
      quizOptionsEl.appendChild(btn);
    });
  }

  function handleAnswer(selectedBtn, selectedIdx, item) {
    if (answered) return;
    answered = true;

    const allBtns = quizOptionsEl.querySelectorAll(".quiz-option");
    allBtns.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === item.answer) {
        btn.classList.add("correct");
      }
    });

    if (selectedIdx === item.answer) {
      score += 1;
      if (quizScoreEl) quizScoreEl.textContent = String(score);
      if (quizFeedbackEl) {
        quizFeedbackEl.textContent = item.right;
        quizFeedbackEl.classList.add("is-correct");
      }
    } else {
      selectedBtn.classList.add("wrong");
      if (quizFeedbackEl) {
        quizFeedbackEl.textContent = item.wrong;
        quizFeedbackEl.classList.add("is-wrong");
      }
    }

    if (quizNextBtn) {
      quizNextBtn.textContent =
        currentIndex === currentQuestions.length - 1 ? "See Result 🏆" : "Next Question →";
      showElement(quizNextBtn);
    }
  }

  function showResult() {
    hideElement(quizCard);
    showElement(quizResult);

    const total = currentQuestions.length;
    if (resultScoreText) resultScoreText.textContent = `${score} / ${total}`;

    if (score === total) {
      if (resultEmoji) resultEmoji.textContent = "👑💖";
      if (resultTitle) resultTitle.textContent = "100% Perfect, beta!";
      if (resultMessage) {
        resultMessage.textContent =
          "Saare jawab bilkul sahi! Tum meri favourite story ka sabse special part ho, Areeba ❤️";
      }
      if (typeof window.launchConfetti === "function") window.launchConfetti();
    } else if (score >= 4) {
      if (resultEmoji) resultEmoji.textContent = "🏆❤️";
      if (resultTitle) resultTitle.textContent = "You Passed With Flying Hearts!";
      if (resultMessage) {
        resultMessage.textContent =
          "Bahut pyaara score hai beta! Play Again dabao, is baar naye questions aayenge 😉";
      }
      if (typeof window.launchConfetti === "function") window.launchConfetti();
    } else {
      if (resultEmoji) resultEmoji.textContent = "🙈💌";
      if (resultTitle) resultTitle.textContent = "Aww, Try One More Time!";
      if (resultMessage) {
        resultMessage.textContent =
          "Koi baat nahi beta, Play Again dabao — naye questions ke saath phir se try karo ❤️";
      }
    }
  }

  if (quizNextBtn) {
    quizNextBtn.addEventListener("click", () => {
      if (currentIndex < currentQuestions.length - 1) {
        currentIndex += 1;
        renderQuestion();
      } else {
        showResult();
      }
    });
  }

  if (quizRestartBtn) {
    quizRestartBtn.addEventListener("click", startQuiz);
  }

  startQuiz();
})();