const choices = ["rock", "paper", "scissors"];
const playerHistory = { rock: 0, paper: 0, scissors: 0 };

let playerScore = 0;
let aiScore = 0;
let draws = 0;

const playerScoreSpan = document.getElementById("player-score");
const aiScoreSpan = document.getElementById("ai-score");
const drawsSpan = document.getElementById("draws");
const resultText = document.getElementById("result-text");
const aiMoveSpan = document.getElementById("ai-move");

const choiceButtons = document.querySelectorAll(".choice");
const resetBtn = document.getElementById("reset-btn");

function aiChoice() {
  const total = playerHistory.rock + playerHistory.paper + playerHistory.scissors;
  if (total === 0 || Math.random() < 0.2) {
    return choices[Math.floor(Math.random() * 3)];
  }

  const mostPlayed = Object.keys(playerHistory).reduce((a, b) =>
    playerHistory[a] > playerHistory[b] ? a : b
  );

  switch (mostPlayed) {
    case "rock": return "paper";
    case "paper": return "scissors";
    case "scissors": return "rock";
  }
}

function playRound(player) {
  const ai = aiChoice();
  aiMoveSpan.textContent = ai;

  if (player === ai) {
    resultText.textContent = "It's a Draw!";
    draws++;
  } else if (
    (player === "rock" && ai === "scissors") ||
    (player === "paper" && ai === "rock") ||
    (player === "scissors" && ai === "paper")
  ) {
    resultText.textContent = "You Win!";
    playerScore++;
  } else {
    resultText.textContent = "AI Wins!";
    aiScore++;
  }

  playerHistory[player]++;
  updateScoreboard();
}

function updateScoreboard() {
  playerScoreSpan.textContent = playerScore;
  aiScoreSpan.textContent = aiScore;
  drawsSpan.textContent = draws;
}

choiceButtons.forEach((btn) => {
  btn.addEventListener("click", () => playRound(btn.dataset.choice));
});

resetBtn.addEventListener("click", () => {
  playerScore = aiScore = draws = 0;
  for (let key in playerHistory) playerHistory[key] = 0;
  resultText.textContent = "Make your move!";
  aiMoveSpan.textContent = "❔";
  updateScoreboard();
});
