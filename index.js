let boxes = document.querySelectorAll(".box");
let userTurn = true;
let myScore = 0;
let compScore = 0;
let userScore = document.querySelector(".myScore");
userScore.innerText = "Your Score: ";
let computerScore = document.querySelector(".compScore");
computerScore.innerText = "Computer Score: ";

boxes.forEach((box) => {
  box.addEventListener("click", function () {
    if (this.dataset.used === "true" || !userTurn) return;
    this.innerText = "X";
    this.classList.add("letter-style");
    this.dataset.used = "true";

    let winner = checkWinner();
    if (winner) {
      myScore++;
      userScore.innerText = "Your Score: " + myScore;

      setTimeout(() => {
        alert(`${winner} WON 🎉`);
        endGame();
      }, 200);

      return;
    }

    if (checkDraw()) {
      setTimeout(() => {
        alert("It's a DRAW 😐");
        endGame();
      }, 200);
      return;
    }

    userTurn = false;

    setTimeout(computerChoice, 500);
  });
});
const computerChoice = () => {
  if (!userTurn) {
    const bestMove = findBestMove();
    if (!bestMove) return;

    bestMove.innerText = "O";
    bestMove.classList.add("letter-style");
    bestMove.dataset.used = "true";

    setTimeout(() => {
      let winner = checkWinner();

      if (winner) {
        compScore++;
        computerScore.innerText = "Computer Score: " + compScore;

        setTimeout(() => {
          alert(`${winner} WON 🤖`);
          endGame();
        }, 200);

        return;
      }

      if (checkDraw()) {
        setTimeout(() => {
          alert("It's a DRAW 😐");
          endGame();
        }, 200);
        return;
      }

      userTurn = true;
    }, 50);
  }
};

const winPatterns = [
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
  for (let pattern of winPatterns) {
    let [a, b, c] = pattern;

    if (
      boxes[a].innerText !== "" &&
      boxes[a].innerText === boxes[b].innerText &&
      boxes[a].innerText === boxes[c].innerText
    ) {
      return boxes[a].innerText;
    }
  }
  return null;
}

function endGame() {
  boxes.forEach((box) => {
    box.dataset.used = "true";
  });
  setTimeout(resetBoard, 800);
}

function checkDraw() {
  return [...boxes].every((box) => box.dataset.used === "true");
}

let resultBox = document.querySelector(".resultBox");
resultBox.innerText = "Play your move to start the match 😃";

function resetBoard() {
  boxes.forEach((box) => {
    box.innerText = "";
    box.dataset.used = "false";
    box.classList.remove("letter-style");
  });

  userTurn = true;
  resultBox.innerText = "Play your move to start the match 😃";
}

function findBestMove() {
  let move = findWinningMove("O");
  if (move) return move;

  move = findWinningMove("X");
  if (move) return move;

  if (boxes[4].dataset.used !== "true") return boxes[4];

  const corners = [0, 2, 6, 8];
  for (let i of corners) {
    if (boxes[i].dataset.used !== "true") return boxes[i];
  }

  return [...boxes].find((box) => box.dataset.used !== "true");
}

function findWinningMove(player) {
  for (let pattern of winPatterns) {
    let [a, b, c] = pattern;
    let values = [boxes[a].innerText, boxes[b].innerText, boxes[c].innerText];

    if (
      values.filter((v) => v === player).length === 2 &&
      values.includes("")
    ) {
      if (boxes[a].innerText === "") return boxes[a];
      if (boxes[b].innerText === "") return boxes[b];
      if (boxes[c].innerText === "") return boxes[c];
    }
  }
  return null;
}
