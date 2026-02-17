const quotes = [
  "Believe in yourself 💪",
  "Practice makes a man perfect 🎯",
  "Never stop learning 📘",
  "Success comes with hard work 🔥",
  "Dream big and work hard 🌟",
  "Consistency is the key 🔑",
  "Don’t give up 💥",
  "Small steps lead to big success 🚀"
];

function generateQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").innerText = quotes[randomIndex];
}
