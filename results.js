let score = localStorage.getItem("quizScore");
let total = localStorage.getItem("totalQuestions");

let scoreEl = document.getElementById("score");
let messageEl = document.getElementById("message");

if (score && total) {
  scoreEl.innerText = score + " / " + total;

  if (score == total) {
    messageEl.innerText = "🔥 Excellent Work!";
  } 
  else if (score >= total / 2) {
    messageEl.innerText = "👍 Good Job!";
  } 
  else {
    messageEl.innerText = "😅 Keep Practicing!";
  }
} else {
  scoreEl.innerText = "No Score Found";
}

function restartQuiz() {
  window.location.href = "quiz.html";
}

