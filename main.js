function getComputerChoice() {
  const choice = Math.floor(Math.random() * 3);
  switch (choice) {
    case 0:
      return "rock";
    case 1:
      return "paper";
    case 2:
      return "scissors";
  }
}



const results = document.querySelector("#results");
const score = document.querySelector("#score");
const buttons = document.querySelectorAll("button");

buttons.forEach((button) => {
  button.addEventListener("click", playRound);
})

let humanScore = 0;
let computerScore = 0;

function playRound(e) {
  const humanChoice = e.target.id;
  const computerChoice = getComputerChoice();
  const newResult = document.createTextNode("");
  if (humanChoice === "rock") {
    if (computerChoice === "rock") {
      newResult.textContent = "It's a tie! Both players picked Rock.";
    }
    if (computerChoice === "paper") {
      newResult.textContent = "You lose! Paper beats Rock.";
      computerScore++;
    }
    if (computerChoice === "scissors") {
      newResult.textContent = "You win! Rock beats Scissors.";
      humanScore++;
    }
  }
  else if (humanChoice === "paper") {
    if (computerChoice === "rock") {
      newResult.textContent = "You win! Paper beats Rock.";
      humanScore++;
    }
    if (computerChoice === "paper") {
      newResult.textContent = "It's a tie! Both players picked Paper.";
    }
    if (computerChoice === "scissors") {
      newResult.textContent = "You lose! Scissors beat Paper.";
      computerScore++;
    }
  }
  else if (humanChoice === "scissors") {
    if (computerChoice === "rock") {
      newResult.textContent = "You lose! Rock beats Scissors.";
      computerScore++;
    }
    if (computerChoice === "paper") {
      newResult.textContent = "You win! Scissors beat Paper.";
      humanScore++;
    }
    if (computerChoice === "scissors") {
      newResult.textContent = "It's a tie! Both players picked Scissors.";
    }
  }
  score.textContent = `Score: Player ${humanScore} - ${computerScore} Computer.`;
  results.appendChild(newResult);
  results.appendChild(document.createElement("br"));
  if (humanScore === 5 || computerScore === 5) {
    const gameOverMessage = document.createElement("p");
    if (humanScore === 5) {
      gameOverMessage.textContent = "Game over. You're the winner!";
    }
    else {
      gameOverMessage.textContent = "Game over. The computer is the winner.";
    }
    results.appendChild(gameOverMessage);
    buttons.forEach((button) => {
      button.disabled = true;
    })
    const resetButton = document.createElement("button");
    resetButton.textContent = "Start a new game";
    results.appendChild(resetButton);
    resetButton.addEventListener("click", () => {
      buttons.forEach((button) => {
        button.disabled = false;
      })
      while(score.nextSibling) {
        score.nextSibling.remove();
      }
      score.textContent = "Score: Player 0 - 0 Computer.";
      computerScore = 0;
      humanScore = 0;
    })
  }
}
