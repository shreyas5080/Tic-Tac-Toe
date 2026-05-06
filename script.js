let board = ["", "", "", "", "", "", "", "", ""];
let human = "X";
let ai = "O";

function userMove(index) {
    if (board[index] === "") {
        board[index] = human;
        updateBoard();

        if (checkWinner(human)) {
            document.getElementById("status").innerText = "You Win 🎉";
            return;
        }

        if (!board.includes("")) {
            document.getElementById("status").innerText = "Draw 🤝";
            return;
        }

        aiMove();
    }
}

function aiMove() {
    let bestScore = -Infinity;
    let move;

    for (let i = 0; i < 9; i++) {
        if (board[i] === "") {
            board[i] = ai;
            let score = minimax(board, false);
            board[i] = "";

            if (score > bestScore) {
                bestScore = score;
                move = i;
            }
        }
    }

    board[move] = ai;
    updateBoard();

    if (checkWinner(ai)) {
        document.getElementById("status").innerText = "AI Wins 🤖🔥";
    }
}

function minimax(newBoard, isMax) {
    if (checkWinner(ai)) return 1;
    if (checkWinner(human)) return -1;
    if (!newBoard.includes("")) return 0;

    if (isMax) {
        let best = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (newBoard[i] === "") {
                newBoard[i] = ai;
                best = Math.max(best, minimax(newBoard, false));
                newBoard[i] = "";
            }
        }
        return best;
    } else {
        let best = Infinity;
        for (let i = 0; i < 9; i++) {
            if (newBoard[i] === "") {
                newBoard[i] = human;
                best = Math.min(best, minimax(newBoard, true));
                newBoard[i] = "";
            }
        }
        return best;
    }
}

function checkWinner(player) {
    const win = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];

    return win.some(c =>
        board[c[0]] === player &&
        board[c[1]] === player &&
        board[c[2]] === player
    );
}

function updateBoard() {
    let cells = document.getElementsByClassName("cell");
    for (let i = 0; i < 9; i++) {
        cells[i].innerText = board[i];
    }
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    document.getElementById("status").innerText = "";
    updateBoard();
}