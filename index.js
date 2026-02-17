const quotes = [
  "Believe in yourself 💪",
  "Hard work always pays off 🔥",
  "Never stop learning 📚",
  "Success needs patience ⏳",
  "Dream big 🌟",
  "Stay positive 😊",
  "Practice makes perfect 🎯",
  "You can do it 🚀"
];

function generateQuote() {
  const random = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").innerText = quotes[random];
}

