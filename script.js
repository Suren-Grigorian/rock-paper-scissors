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



function playRound(humanChoice, computerChoice){
    const winner = document.createElement("h1")
    if (humanChoice === "rock"){
        if (computerChoice === "scissors"){
            humanScore ++
            resultText.textContent = "Computer chose Scissors. Rock beats Scissors. You win this one."
        } else if (computerChoice === "paper"){
            computerScore ++
            resultText.textContent = "Computer chose Paper. Paper beats Rock. You lost this one."
        } else {
            resultText.textContent ="Computer also has chosen Rock. Its a tie..."
        }
    } else if (humanChoice === "paper"){
        if (computerChoice === "rock"){
            humanScore ++
            resultText.textContent = "Computer chose Rock. Paper beats Rock. You win this one."
        } else if (computerChoice === "scissors"){
            computerScore ++
            resultText.textContent = "Computer chose Scissors. Scissors beat Paper. You lost this one."
        } else {
            resultText.textContent ="Computer also chose Paper. Its a tie..."
        }
    } else if (humanChoice === "scissors"){
        if (computerChoice === "paper"){
            humanScore ++
            resultText.textContent = "Computer chose Paper. Scissors beat Paper. You win this one."
        } else if (computerChoice === "rock"){
            computerScore ++
            resultText.textContent = "Computer chose Rock. Rock beats Scissors. You lost this one."
        } else {
            resultText.textContent ="Computer also chose Scissors. Its a tie..."
        }
    }
    if (humanScore >= 5){
        winner.textContent = "You win this time, human!"
        winner.style.color = "green"
        page.appendChild(winner)
        humanScore = 0 
        computerScore = 0
    } else if(computerScore >= 5){
        winner.textContent = "I win, you lose!"
        winner.style.color = "red"
        page.appendChild(winner)
        humanScore = 0
        computerScore = 0
    }
    score.textContent = `Your score: ${humanScore}    Computer score: ${computerScore}`
}

let humanScore = 0;
let computerScore = 0;

const page = document.querySelector("section")
const resultText = document.createElement("p")
page.appendChild(resultText)
const score = document.createElement("h4")
page.appendChild(score)
score.textContent = `Your score: ${humanScore} Computer score: ${computerScore}`
score.style.fontSize = "23px"
const rock = document.getElementById("rock")
const paper = document.getElementById("paper")
const scissors = document.getElementById("scissors")
rock.addEventListener("click", ()=> {
    playRound("rock", getComputerChoice())
})
paper.addEventListener("click", ()=> {
    playRound("paper", getComputerChoice())
})
scissors.addEventListener("click", ()=> {
    playRound("scissors", getComputerChoice())
})






/*
for (let i = 0; i < 6; i++){
    playRound(getHumanChoice(), getComputerChoice());
    resultText.textContent = "Your current score is:" + humanScore + " " + "Computers current score is:" + computerScore);
}

if (humanScore > computerScore){
    resultText.textContent = "Congrats, you won the game!");
} else if (computerScore > humanScore){
    resultText.textContent = "You lost this one... Try again")
} else{
    resultText.textContent = "Its a tie this time.")
}
*/

