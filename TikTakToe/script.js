let currentplayer = "X";
let array = Array(9).fill(null);

function checkWinner() {
  if (
    (array[0] !== null && array[0] == array[1] && array[1] == array[2]) ||
    (array[3] !== null && array[3] == array[4] && array[4] == array[5]) ||
    (array[6] !== null && array[6] == array[7] && array[7] == array[8]) ||
    (array[0] !== null && array[0] == array[3] && array[3] == array[6]) ||
    (array[1] !== null && array[1] == array[4] && array[4] == array[7]) ||
    (array[2] !== null && array[2] == array[5] && array[5] == array[8]) ||
    (array[0] !== null && array[0] == array[4] && array[4] == array[8]) ||
    (array[2] !== null && array[2] == array[4] && array[4] == array[6])
  ) {
    showMessage(`The Winner is ${currentplayer}`);
    return true;
  }
  if (!array.some((el) => el === null)) {
    showMessage(`The Match is Draw`);
    return true;
  }
  return false;
}

function showMessage(msg) {
  const result = document.getElementById("result");
  result.innerText = msg;
  result.style.display = "flex";
}

function handleClick(el) {
  const id = Number(el.id);
  if (array[id] !== null) return;
  array[id] = currentplayer;
  el.innerText = currentplayer;
  el.classList.add(currentplayer === "X" ? "x-color" : "o-color");
  const isOver = checkWinner();
  if (!isOver) {
    currentplayer = currentplayer === "X" ? "O" : "X";
  }
  console.log(array);
}

function resetGame() {
  array = Array(9).fill(null);
  currentplayer = "X";
  document.getElementById("result").style.display = "none";
  document.getElementById("result").innerText = "";
  document.querySelectorAll(".col").forEach(cell => {
    cell.innerText = "";
    cell.classList.remove("x-color", "o-color");
  });
}