const categories = {
  "Fruits 🍎": ["apple", "banana", "mango", "orange", "grape", "lemon"],
  "Animals 🐯": ["tiger", "lion", "elephant", "zebra", "monkey"],
  "Countries 🌍": ["india", "france", "canada", "japan", "brazil"],
  "Technology 💻": ["python", "javascript", "computer", "internet"]
};

let word = "";
let guessed = [];
let lives = 6;
let categoryName = "";

const wordDiv = document.getElementById("word");
const lettersDiv = document.getElementById("letters");
const livesDiv = document.getElementById("lives");
const messageDiv = document.getElementById("message");
const categoryDiv = document.getElementById("category");
const hangmanDiv = document.getElementById("hangman");

function startGame() {
  const categoryKeys = Object.keys(categories);
  categoryName = categoryKeys[Math.floor(Math.random() * categoryKeys.length)];
  word = categories[categoryName][Math.floor(Math.random() * categories[categoryName].length)];

  guessed = [];
  lives = 6;

  categoryDiv.textContent = "Category: " + categoryName;
  messageDiv.textContent = "";
  updateWord();
  createButtons();
  updateLives();
  updateHangman();
}

function updateWord() {
  wordDiv.innerHTML = word
    .split("")
    .map(letter => (guessed.includes(letter) ? letter : "_"))
    .join(" ");
}

function createButtons() {
  lettersDiv.innerHTML = "";
  for (let i = 65; i <= 90; i++) {
    const btn = document.createElement("button");
    btn.textContent = String.fromCharCode(i);
    btn.onclick = () => guessLetter(btn.textContent.toLowerCase(), btn);
    lettersDiv.appendChild(btn);
  }
}

function guessLetter(letter, btn) {
  btn.disabled = true;

  if (word.includes(letter)) {
    guessed.push(letter);
    updateWord();
    checkWin();
  } else {
    lives--;
    updateLives();
    updateHangman();
    if (lives === 0) {
      messageDiv.textContent = "💀 Game Over! Word was: " + word;
      disableAllButtons();
    }
  }
}

function updateLives() {
  livesDiv.textContent = "Lives: " + "❤️".repeat(lives);
}

function updateHangman() {
  const faces = ["🙂", "😐", "😟", "😨", "😰", "😵", "💀"];
  hangmanDiv.textContent = faces[6 - lives];
}

function checkWin() {
  if (!word.split("").some(letter => !guessed.includes(letter))) {
    messageDiv.textContent = "🎉 You Won!";
    disableAllButtons();
  }
}

function disableAllButtons() {
  document.querySelectorAll(".letters button").forEach(btn => btn.disabled = true);
}

function restartGame() {
  startGame();
}

startGame();
