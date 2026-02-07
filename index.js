let player = {
    name: "Vanja",
    chips: 145
}
let sum = 0
let hasBlackJack = false
let isAlive = false
let cards = []
let message = ""

let messageEl = document.getElementById("message-el")
let cardsEl = document.getElementById("cards-el")
let sumEl = document.getElementById("sum-el")
//let sumEl = document.querySelector("#sum-el")
let playerEl = document.getElementById("player-el")

//playerEl.textContent = player.name + ": " + player.chips + "$"

function getRandomCard(){
    let min = 2
    let max = 11
    return Math.floor(Math.random() * (max - min + 1)) + min
}

function startGame(){
    isAlive = true
    let firstCard = getRandomCard()
    let secondCard = getRandomCard()
    cards = [firstCard, secondCard]
    sum = firstCard + secondCard
    renderGame()
}

function renderGame(){
    if(sum <= 20){
        message = "Do you want to draw a new card?"
    }else if (sum === 21){
        message = "Woohoo! You've got Blackjack"
        hasBlackJack = true
    }else{
        message = "You're out of the game!"
        isAlive = false
    }

    messageEl.textContent = message
    sumEl.textContent = "Sum: " + sum
    cardsEl.textContent = "Cards: "
    for(let i = 0; i < cards.length; i++){
        cardsEl.textContent += cards[i] + " "
    }
}

function newCard(){
    if(isAlive && !hasBlackJack){
        let cardNew = getRandomCard()
        sum += cardNew
        cards.push(cardNew)
        renderGame();
    }

}

console.log(Math.floor(Math.random() * 6))