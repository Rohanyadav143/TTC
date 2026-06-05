let player1 = prompt("Enter the 1st player name");
let player2 = prompt("Enter the 2nd player name");
player1 = player1.toUpperCase();
player2 = player2.toUpperCase();
let play1 = document.querySelector(".play1");
let play2 = document.querySelector(".play2");
play1.innerText = `${player1} : X -> 0`;
play2.innerText = `${player2} : O -> 0`;
let winPl1 = 0;
let winPl2 = 0;
let btn = document.querySelector("#resetBtn");
let boxes = document.querySelectorAll(".box");
let message = document.querySelector(".message");
btn.innerText = "Reset Game";
let pl1 = true;
let count = 0;
let gameOver = false;



let arr = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function checkWinner() {
  for (let val of arr) {
    let pos1 = boxes[val[0]].innerText;
    let pos2 = boxes[val[1]].innerText;
    let pos3 = boxes[val[2]].innerText;
    if (pos1 !== "" && pos2 !== "" && pos3 !== "") {
      if (pos1 === pos2 && pos2 === pos3) {
        return true;
      }
    }
  }
  return false;
}


boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (box.innerText !== "" || gameOver) {
      return;
    }
    if (pl1) {
      box.innerText = "X";
      pl1 = false;
    } else {
      box.innerText = "O";
      pl1 = true;
    }
    count++;
    let win = checkWinner();
    if (win && !pl1) {
      message.innerText = `Congratulations Winner is ${player1}`;
      message.style.color = "red";
      count = 0;
      btn.innerText = "New Game";
      gameOver = true;
      winPl1++;
      play1.innerText = `${player1} : X -> ${winPl1}`;
    } else if (win) {
      message.innerText = `Congratulations Winner is ${player2}`;
      message.style.color= "red";
      count = 0;
      btn.innerText = "New Game";
      gameOver = true;
      winPl2++;
      play2.innerText = `${player2} : O -> ${winPl2}`;
    } else if (count == 9) {
      btn.innerText = "New Game";
      message.innerText = `Match Draw! Let's play another chance`;
      message.style.color = "Blue";
      gameOver = true;
      count = 0;
    }
  });
});

function resetGame() {
  boxes.forEach((box) => {
    box.innerText = "";
  });
  gameOver = false;
  btn.innerText = "Reset Game";
  count = 0;
  message.innerText = `Let's Play the amazing game!`;
  message.style.color = "skyblue";
}

function resetPlayer() {
  boxes.forEach((box) => {
    box.innerText = "";
  });
  gameOver = false;
  count = 0;
  message.innerText = `Let's Play the amazing game!`;
  message.style.color = "skyblue";
  winPl1 = 0;
  winPl2 = 0;
  player1 = prompt("Enter the 1st player name");
  player2 = prompt("Enter the 2nd player name");
  player1 = player1.toUpperCase();
  player2 = player2.toUpperCase();
  play1.innerText = `${player1} : X -> 0`;
  play2.innerText = `${player2} : O -> 0`;
  pl1 = true;
}
