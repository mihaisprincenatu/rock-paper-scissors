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

function getHumanChoice() {
  const choice = prompt("Choose between rock, paper and scissors!")
  return choice.toLowerCase();
}




function playGame() {
  let humanScore = 0;
  let computerScore = 0;
  function playRound(humanChoice, computerChoice) {
    if (humanChoice === "rock") {
      if (computerChoice === "rock") {
        console.log("It's a tie! Both players picked Rock.");
      }
      if (computerChoice === "paper") {
        console.log("You lose! Paper beats Rock.");
        computerScore++;
      }
      if (computerChoice === "scissors") {
        console.log("You win! Rock beats Scissors.");
        humanScore++;
      }
    }
    else if (humanChoice === "paper") {
      if (computerChoice === "rock") {
        console.log("You win! Paper beats Rock.");
        humanScore++;
      }
      if (computerChoice === "paper") {
        console.log("It's a tie! Both players picked Paper.");
      }
      if (computerChoice === "scissors") {
        console.log("You lose! Scissors beat Paper.");
        computerScore++;
      }
    }
    else if (humanChoice === "scissors") {
      if (computerChoice === "rock") {
        console.log("You lose! Rock beats Scissors.");
        computerScore++;
      }
      if (computerChoice === "paper") {
        console.log("You win! Scissors beat Paper.");
        humanScore++;
      }
      if (computerChoice === "scissors") {
        console.log("It's a tie! Both players picked Scissors.");
      }
    }
  }
  let i=0;
  while (i<5) {
    const computerChoice = getComputerChoice();
    const humanChoice = getHumanChoice();
    playRound(humanChoice, computerChoice);
    i++;
  }
  console.log(`Final score: Human ${humanScore} - ${computerScore} Computer.`);
  if (humanScore > computerScore) {
    console.log("You won the game!");
  }
  else if (humanScore < computerScore) {
    console.log("You lost the game.");
  }
  else {
    console.log("The game ended in a tie.");
  }
}

playGame();