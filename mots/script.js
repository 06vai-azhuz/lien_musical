const crossword = {
  1: {
    answer: "musique",
    cells: [
      [1, 1], [1, 2], [1, 3], [1, 4],
      [1, 5], [1, 6], [1, 7]
    ]
  },
  2: {
    answer: "partage",
    cells: [
      [7, 7], [6, 7], [5, 7], [4, 7],
      [3, 7], [2, 7], [1, 7]
    ]
  },
  3: {
    answer: "amitie",
    cells: [
      [3, 7], [3, 6], [3, 5], [3, 4], [3, 3], [3, 2]
    ]
  },
  4: {
    answer: "fete",
    cells: [
      [6, 2], [5, 2], [4, 2], [3, 2]
    ]
  },
  5: {
    answer: "reve",
    cells: [
      [5, 1], [5, 2], [5, 3], [5, 4]
    ]
  }
};

const attempts = {
  1: 0,
  2: 0,
  3: 0,
  4: 0,
  5: 0
};

const cells = Array.from(document.querySelectorAll(".cell"));
const cellMap = new Map(
  cells.map((cell) => [
    `${cell.dataset.row},${cell.dataset.col}`,
    cell
  ])
);

document.getElementById("checkBtn").addEventListener("click", checkAnswers);

cells.forEach((cell) => {
  cell.addEventListener("input", handleInput);
  cell.addEventListener("keydown", handleArrowNavigation);
  cell.addEventListener("keydown", handleBackspaceNavigation);
  cell.addEventListener("focus", handleFocusSelection);
  cell.addEventListener("click", handleFocusSelection);
});

function getCell(row, col) {
  return cellMap.get(`${row},${col}`);
}

function getWordCells(wordId) {
  return crossword[wordId].cells
    .map(([row, col]) => getCell(row, col))
    .filter(Boolean);
}

function handleInput(event) {
  const cell = event.currentTarget;
  const value = cell.value.replace(/[^a-z]/gi, "").slice(0, 1).toUpperCase();

  cell.value = value;
  cell.classList.remove("wrong", "correct");

  if (!value) {
    return;
  }

  const row = Number(cell.dataset.row);
  const col = Number(cell.dataset.col);
  const nextCell = getCell(row, col + 1) || getCell(row + 1, col);

  focusCell(nextCell);
}

function handleFocusSelection(event) {
  event.currentTarget.select();
}

function handleArrowNavigation(event) {
  const cell = event.currentTarget;
  const row = Number(cell.dataset.row);
  const col = Number(cell.dataset.col);
  let nextCell = null;

  if (event.key === "ArrowUp") {
    event.preventDefault();
    nextCell = getCell(row - 1, col);
  } else if (event.key === "ArrowDown") {
    event.preventDefault();
    nextCell = getCell(row + 1, col);
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    nextCell = getCell(row, col - 1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    nextCell = getCell(row, col + 1);
  } else {
    return;
  }

  focusCell(nextCell);
}

function handleBackspaceNavigation(event) {
  if (event.key !== "Backspace") {
    return;
  }

  const cell = event.currentTarget;

  if (cell.value) {
    cell.value = "";
    cell.classList.remove("wrong", "correct");
    return;
  }

  const row = Number(cell.dataset.row);
  const col = Number(cell.dataset.col);
  const previousCell = getCell(row, col - 1) || getCell(row - 1, col);

  focusCell(previousCell);
}

function readWord(wordId) {
  return getWordCells(wordId)
    .map((cell) => cell.value.toLowerCase().trim())
    .join("");
}

function fillWord(wordId, answer) {
  getWordCells(wordId).forEach((cell, index) => {
    cell.value = answer[index].toUpperCase();
    cell.classList.remove("wrong");
    cell.classList.add("correct");
  });
}

function markWord(wordId, className) {
  getWordCells(wordId).forEach((cell) => {
    cell.classList.remove("wrong", "correct");
    cell.classList.add(className);
  });
}

function checkAnswers() {
  let message = "";
  let allCorrect = true;

  Object.keys(crossword).forEach((wordId) => {
    const userWord = readWord(wordId);
    const correctWord = crossword[wordId].answer;

    if (userWord === correctWord) {
      message += `Mot ${wordId} correct !<br>`;
      markWord(wordId, "correct");
      return;
    }

    allCorrect = false;
    attempts[wordId] += 1;

    if (attempts[wordId] >= 3) {
      message += `Mot ${wordId} revele : ${correctWord}<br>`;
      fillWord(wordId, correctWord);
      return;
    }

    message += `Mot ${wordId} incorrect (${attempts[wordId]}/3)<br>`;
    markWord(wordId, "wrong");
  });

  if (allCorrect) {
    message = "Tout est correct";
  }

  document.getElementById("result").innerHTML = message;
}

function createNote() {
  const note = document.createElement("div");
  note.classList.add("note");
  note.innerText = "*";

  note.style.left = `${Math.random() * 100}vw`;
  note.style.animationDuration = `${5 + Math.random() * 5}s`;

  document.body.appendChild(note);

  setTimeout(() => note.remove(), 10000);
}

function focusCell(cell) {
  if (!cell) {
    return;
  }

  cell.focus();
  cell.select();
}

setInterval(createNote, 800);
