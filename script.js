const inputs = document.querySelector(".inputs");
resetBtn = document.querySelector(".reset-btn");
hint = document.querySelector(".hint span");
guesses = document.querySelector(".guess-left span");
typingInput = document.querySelector(".typing-input");
wrongLetters = document.querySelector(".wrong-letter span");
let word, maxGuesses;
let correctts = [], incorrects = [];

function randomWord() {
    let randObj = wordList[Math.floor(Math.random() * wordList.length)];
    word = randObj.word;
    console.log(word);
    maxGuesses = 8; correctts = []; incorrects = [];

    hint.innerText = randObj.hint;
    guesses.innerText = maxGuesses;
    wrongLetters.innerText = incorrects;
    let html = "";
    for (let i=0; i<word.length; i++) {
        html += `<input type="text" disabled>`;
    }
    inputs.innerHTML = html;
}
randomWord();
function initGame(e) {
    let key = e.target.value;
    if(key.match(/^[A-Za-z]+$/) && !incorrects.includes(` ${key}`) && !correctts.includes(key)) {
        console.log(key);
        if(word.includes(key)) {
            console.log("found");
            for (let i=0; i<word.length; i++) {
                if(word[i] === key) {
                    correctts.push(key);
                    inputs.querySelectorAll("input")[i].value = key;
                }
            }
        } else {
            console.log("not found");
            maxGuesses--;
            incorrects.push(` ${key}`);
        }
        guesses.innerText = maxGuesses;
        wrongLetters.innerText = incorrects;
    }
    
    typingInput.value = "";
    setTimeout(() => {
            if(correctts.length === word.length) {
            alert(`Congratulations! You found the word '${word.toUpperCase()}'`);
            randomWord();
        }
        else if(maxGuesses < 1) {
            alert("Game over! You don't have remaining guesses");
            for (let i=0; i<word.length; i++) {
                inputs.querySelectorAll("input")[i].value = word[i];
            }
        }
    });
}
resetBtn.addEventListener("click", randomWord);
typingInput.addEventListener("input", initGame);
inputs.addEventListener("click", () => typingInput.focus());
document.addEventListener("keydown", () => typingInput.focus());