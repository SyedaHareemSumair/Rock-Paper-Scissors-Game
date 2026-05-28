let userScore = 0
let compScore = 0

let choices = document.querySelectorAll(".choice")
let msg = document.querySelector("#msg")
let userChoicePara = document.querySelector("#user-choice")
let compChoicePara = document.querySelector("#comp-choice")
let yourScore = document.querySelector("#your-score")
let computerScore = document.querySelector("#comp-score")



function createCompChoice(){
    const options = ["rock","paper","scissors"]
    const rndInd = Math.floor(Math.random() * 3)
    return options[rndInd]
}


const playGame = (userChoice) =>{
    console.log("User Choice is :",userChoice)
    const compChoice = createCompChoice()
    console.log("computer choice is :",compChoice)

    userChoicePara.innerText = `You : ${userChoice}`
    compChoicePara.innerText = `Computer : ${compChoice}`

    if(userChoice === compChoice){
        draw()
    }
  
else if (
    (userChoice === "rock" && compChoice === "scissors") ||
    (userChoice === "paper" && compChoice === "rock") ||
    (userChoice === "scissors" && compChoice === "paper")
) {

    userScore++
    yourScore.innerText = userScore
    msg.innerText = "you Win💯🔥 "
    msg.style.backgroundColor = "#0a8a3b"

} 
else {

    compScore++
    computerScore.innerText = compScore
     msg.innerText = "you lose🤕!! "
     msg.style.backgroundColor = "#ad1919"
}
}


function draw(){
    msg.innerText = "Game was Draw! "
    msg.style.backgroundColor = "#251930"
}

choices.forEach((choice) => {
    choice.addEventListener("click", () =>{
        const userChoice = choice.getAttribute("id")
         playGame(userChoice)

    })

})


