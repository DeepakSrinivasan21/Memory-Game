const board = document.getElementById("board");
const restartBtn = document.getElementById("restart-btn");

const cardIcons = ['☂️', '🪷', '🌍', '💥', '🌈', '❄️', '🦚', '🐦‍🔥'];
let cards = [...cardIcons, ...cardIcons];
let flippedCards = [];
let canFlip = true;

function startGame() {
    board.innerHTML = "";
    flippedCards = [];
    canFlip = true;

    cards.sort(function () {
        return Math.random() - 0.5;
    });

    cards.forEach(function (cardIcons) {
        const card = document.createElement('div');
        card.classList.add('card');

        card.innerHTML = `<div class="card-face card-back" ></div>
                    <div class="card-face card-front" >${cardIcons}</div>`;

        card.addEventListener("click", function () {
            flip(card)
        })

        board.appendChild(card);
    });
}

function flip(card) {
    if (!canFlip || card.classList.contains('flipped') || flippedCards.length == 2) {
        return;
    }

    card.classList.add('flipped');
    flippedCards.push(card);

    if (flippedCards.length == 2) {
        checkMatch();
    }
}

function checkMatch() {
    canFlip = false;
    const card1 = flippedCards[0];
    const card2 = flippedCards[1];

    const emoji1 = card1.querySelector(".card-front").innerText;
    const emoji2 = card2.querySelector(".card-front").innerText;

    if (emoji1 === emoji2) {
        flippedCards = [];
        canFlip = true;
    } else {
        setTimeout(function () {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
            canFlip = true;
        }, 800)
    }
}

restartBtn.addEventListener("click", function () {
    startGame();
})

startGame();