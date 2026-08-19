function getComputerChoice(){
    let randnumb = Math.random()
    if (randnumb < 0.3333){
        return "rock";
    } else if (randnumb < 0.6666){
        return "paper";
    } else{
        return "scissors";
    }
}

function getHumanChoice(){
    let choice = prompt("Please choose Rock, Paper, or Scissors").toLowerCase()
    if (choice === "rock"){
        return "rock";
    } else if (choice === "paper"){
        return "paper";
    } else if (choice === "scissors"){
        return "scissors";
    } else{
        alert("Wrong input.");
    }
    
}


function playRound(humanChoice, computerChoice){
    if (humanChoice === "rock"){
        if (computerChoice === "scissors"){
            humanScore ++
            alert("Computer chose Scissors. Rock beats Scissors. You win this one.")
        } else if (computerChoice === "paper"){
            computerScore ++
            alert("Computer chose Paper. Paper beats Rock. You lost this one.")
        } else {
            alert ("Computer also has chosen Rock. Its a tie...")
        }
    } else if (humanChoice === "paper"){
        if (computerChoice === "rock"){
            humanScore ++
            alert("Computer chose Rock. Paper beats Rock. You win this one.")
        } else if (computerChoice === "scissors"){
            computerScore ++
            alert("Computer chose Scissors. Scissors beat Paper. You lost this one.")
        } else {
            alert ("Computer also chose Paper. Its a tie...")
        }
    } else if (humanChoice === "scissors"){
        if (computerChoice === "paper"){
            humanScore ++
            alert("Computer chose Paper. Scissors beat Paper. You win this one.")
        } else if (computerChoice === "rock"){
            computerScore ++
            alert("Computer chose Rock. Rock beats Scissors. You lost this one.")
        } else {
            alert ("Computer also chose Scissors. Its a tie...")
        }
    } 
}


let humanScore = 0;
let computerScore = 0;

for (let i = 0; i < 6; i++){
    playRound(getHumanChoice(), getComputerChoice());
    alert("Your current score is:" + humanScore + " " + "Computers current score is:" + computerScore);
}

if (humanScore > computerScore){
    alert("Congrats, you won the game!");
} else if (computerScore > humanScore){
    alert("You lost this one... Try again")
} else{
    alert("Its a tie this time.")
}