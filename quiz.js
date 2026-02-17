const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Tool Multi Language",
      "Home Tool Markup Language"
    ],
    correct: 0
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Computer Style Sheets",
      "Creative Style System",
      "Cascading Style Sheets",
      "Colorful Style Sheets"
    ],
    correct: 2
  },
  {
    question: "Which language is used for web apps?",
    options: ["Python", "JavaScript", "C++", "Java"],
    correct: 1
  },
  {
    question: "Which tag is used for paragraph?",
    options: ["<div>", "<p>", "<h1>", "<span>"],
    correct: 1
  },
  {
    question: "Which symbol is used for comments in JS?",
    options: ["//", "##", "<!-- -->", "**"],
    correct: 0
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Google", "Microsoft", "Netscape", "Apple"],
    correct: 2
  },
  {
    question: "Which method adds element at end?",
    options: ["pop()", "push()", "shift()", "slice()"],
    correct: 1
  },
  {
    question: "Which method removes first element?",
    options: ["shift()", "pop()", "splice()", "map()"],
    correct: 0
  },
  {
    question: "Which HTML tag is used for link?",
    options: ["<a>", "<link>", "<href>", "<url>"],
    correct: 0
  },
  {
    question: "Which property changes text in DOM?",
    options: ["innerStyle", "textColor", "innerText", "fontSize"],
    correct: 2
  }
];

let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const progressElement = document.getElementById("progress");
const nextBtn = document.getElementById("nextBtn");
const resultDiv = document.getElementById("result");
const scoreText = document.getElementById("scoreText");

function loadQuestion() {
  const q = questions[currentQuestion];

  questionElement.innerText = q.question;
  progressElement.innerText =
    `Question ${currentQuestion + 1} of ${questions.length}`;

  optionsElement.innerHTML = "";
  nextBtn.style.display = "none";

  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.innerText = option;
    btn.classList.add("option-btn");

    btn.addEventListener("click", () => selectAnswer(index));

    optionsElement.appendChild(btn);
  });
}

function selectAnswer(selectedIndex) {
  const correctIndex = questions[currentQuestion].correct;
  const buttons = optionsElement.querySelectorAll("button");

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === correctIndex) {
      button.style.backgroundColor = "green";
      button.style.color = "white";
    }

    if (index === selectedIndex && index !== correctIndex) {
      button.style.backgroundColor = "red";
      button.style.color = "white";
    }
  });

  if (selectedIndex === correctIndex) {
    score++;
  }

  nextBtn.style.display = "inline-block";
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.querySelector(".quiz-container").style.display = "none";
  resultDiv.classList.remove("hide");
  scoreText.innerText = `Your Score: ${score} / ${questions.length}`;
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  resultDiv.classList.add("hide");
  document.querySelector(".quiz-container").style.display = "block";
  loadQuestion();
}

loadQuestion();
