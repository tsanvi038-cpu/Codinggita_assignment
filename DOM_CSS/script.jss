const cells = document.querySelectorAll(".cell");
let currentPlayer = "X";
let gameOver = false;

let winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];
`
cells.forEach(function(cell) {
    cell.addEventListener("click", function() {
        if (cell.innerText === "" && gameOver === false) {
            cell.innerText = currentPlayer;
            checkWinner();
            if (gameOver === false) {
                if (currentPlayer === "X") {
                    currentPlayer = "O";
                } else {
                    currentPlayer = "X";
                }
                document.getElementById("turn").innerText =
                    "Player " + currentPlayer + "'s Turn";
            }
        }
    });
});

function checkWinner() {

    for (let combination of winningCombinations) {

        let a = cells[combination[0]].innerText;
        let b = cells[combination[1]].innerText;
        let c = cells[combination[2]].innerText;

        if (a !== "" && a === b && b === c) {

            document.getElementById("result").innerText =
                "Player " + currentPlayer + " Wins!";

            gameOver = true;
            return;
        }
    }

    let draw = true;

    cells.forEach(function(cell) {
        if (cell.innerText === "") {
            draw = false;
        }
    });

    if (draw === true) {
        document.getElementById("result").innerText = "It's a Draw!";
        gameOver = true;
    }
}

function restart() {

    cells.forEach(function(cell) {
        cell.innerText = "";
    });

    currentPlayer = "X";
    gameOver = false;
    document.getElementById("turn").innerText = "Player X's Turn";
    document.getElementById("result").innerText = "";
}