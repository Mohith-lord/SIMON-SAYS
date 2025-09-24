let gameSeq = [];
let userSeq = [];

const btns = ["red", "purple", "green", "yellow"];

const h2 = document.querySelector("h2");

let started = false;
let level = 0;

document.addEventListener("keypress", function () {
    if (!started) {
        console.log("game started");
        started = true;
        levelUp();
    }
});

function btnFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);
}

function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 250);
}

function levelUp() {
    if (level === 10) {
        h2.innerHTML = `Congratulations! You won the game! <br>Your Score: <b>${level}</b> <br>Press any key to restart`;
        document.querySelector("body").style.backgroundColor = "lightgreen";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white";
        }, 500);
        reset();
        return;
    }
    

    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    const randomNum = Math.floor(Math.random() * 4);
    const randomColor = btns[randomNum];
    const randBtn = document.querySelector(`.${randomColor}`);

    gameSeq.push(randomColor);
    btnFlash(randBtn);
}

function checkAnswer(idx){
    console.log("Current level: ", level);
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length === gameSeq.length){
            setTimeout(levelUp, 1500);
        }
    }
    else{
        h2.innerHTML=`Game over!! Your Score <b>${level}</b> <br>Press any key to restart`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white";
        }, 150);
        reset();
    }
}

function btnPress(){
    let btn = this;
    userFlash(btn);

    usercolor = btn.getAttribute("id");
    userSeq.push(usercolor);

    checkAnswer(userSeq.length-1);
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click", btnPress);
}

function reset(){
    started = false;
    level = 0;
    gameSeq = [];
    userSeq = [];
}