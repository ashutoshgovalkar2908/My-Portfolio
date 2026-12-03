
let userChoice = document.querySelectorAll(".userChoice");

let result = document.getElementById("result");
let yourChoice = document.getElementById("player-choice");
let cpuChoice = document.getElementById("cpu-choice");
let playerScore = 0;
let computerScore = 0;
let gameCounter = 5;
let playerScores = document.getElementById("playerScore");
let computerScores = document.getElementById("computerScore");
let restartBtn = document.getElementById("restart");


userChoice = Array.from(userChoice).forEach(function(button){
    button.addEventListener("click", function(e){

        gameCounter--;
        
        if(gameCounter<=0){
            if(playerScore === computerScore){
                result.textContent = "Match Tie";
            }else if(playerScore > computerScore){
                result.textContent = "You are Winner!";
            }else{
                result.textContent = "Winner is computer";
            }
            alert("End Game");
            restartBtn.hidden = false;
            return;
        }

        let computerChoice = Math.floor(Math.random()*3);
        let gameChar = ["Stone","Water","Gun"][computerChoice];
        
        yourChoice.textContent = e.currentTarget.textContent;
        cpuChoice.textContent = gameChar;

        if(e.currentTarget.textContent === gameChar){
            playerScores.textContent = playerScore;
            computerScores.textContent = computerScore;
            
        }
        else if((e.currentTarget.textContent === 'Stone' && gameChar === 'Gun') || (e.currentTarget.textContent === 'Gun' && gameChar === 'Water') || 
        (e.currentTarget.textContent === 'Water' && gameChar === 'Stone')){
            playerScore++;
            playerScores.textContent = playerScore;
        }else{
            computerScore++;
            computerScores.textContent = computerScore;
        }
        
    });
});

restartBtn.addEventListener("click", function(){
    playerScore = 0;
    computerScore = 0;
    gameCounter = 5;
    playerScores.textContent = playerScore;
    computerScores.textContent = computerScore;
    yourChoice.textContent = "";
    cpuChoice.textContent = "";
    result.textContent = "";
    restartBtn.hidden = true;
});

