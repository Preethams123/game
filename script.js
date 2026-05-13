// ==========================
// CANVAS SETUP
// ==========================

const canvas = document.getElementById("gameCanvas");

const ctx = canvas.getContext("2d");


// ==========================
// UI ELEMENTS
// ==========================

const scoreElement =
    document.getElementById("score");

const levelElement =
    document.getElementById("level");

const gameOverElement =
    document.getElementById("gameOver");

const restartBtn =
    document.getElementById("restartBtn");


// ==========================
// GAME CONSTANTS
// ==========================

const COLS = 10;

const ROWS = 20;

const BLOCK_SIZE = 30;

const EMPTY = 0;


// ==========================
// CANVAS SIZE
// ==========================

canvas.width = COLS * BLOCK_SIZE;

canvas.height = ROWS * BLOCK_SIZE;


// ==========================
// GAME STATE
// ==========================

const gameState = {

    score: 0,

    level: 1,

    lines: 0,

    isGameOver: false

};


// ==========================
// CREATE BOARD
// ==========================

function createBoard() {

    const board = [];

    for (let row = 0; row < ROWS; row++) {

        const currentRow = [];

        for (let col = 0; col < COLS; col++) {

            currentRow.push(EMPTY);

        }

        board.push(currentRow);

    }

    return board;

}


// ==========================
// BOARD
// ==========================

let board = createBoard();


// ==========================
// SHAPES
// ==========================

const SHAPES = {

    I: [
        [1, 1, 1, 1]
    ],

    O: [
        [1, 1],
        [1, 1]
    ],

    T: [
        [0, 1, 0],
        [1, 1, 1]
    ],

    L: [
        [0, 0, 1],
        [1, 1, 1]
    ],

    J: [
        [1, 0, 0],
        [1, 1, 1]
    ],

    S: [
        [0, 1, 1],
        [1, 1, 0]
    ],

    Z: [
        [1, 1, 0],
        [0, 1, 1]
    ]

};


// ==========================
// COLORS
// ==========================

const COLORS = {

    I: "#00ffff",

    O: "#ffff00",

    T: "#800080",

    L: "#ffa500",

    J: "#0000ff",

    S: "#00ff00",

    Z: "#ff0000"

};


// ==========================
// GENERATE PIECE
// ==========================

function generatePiece() {

    const keys =
        Object.keys(SHAPES);

    const randomKey =
        keys[
            Math.floor(
                Math.random() * keys.length
            )
        ];

    return {

        type: randomKey,

        shape: SHAPES[randomKey],

        color: COLORS[randomKey],

        row: 0,

        col: 3

    };

}


// ==========================
// CURRENT PIECE
// ==========================

let currentPiece =
    generatePiece();


// ==========================
// DRAW CELL
// ==========================

function drawCell(x, y, color) {

    ctx.fillStyle = color;

    ctx.fillRect(
        x * BLOCK_SIZE,
        y * BLOCK_SIZE,
        BLOCK_SIZE,
        BLOCK_SIZE
    );

    ctx.strokeStyle = "#111";

    ctx.strokeRect(
        x * BLOCK_SIZE,
        y * BLOCK_SIZE,
        BLOCK_SIZE,
        BLOCK_SIZE
    );

}


// ==========================
// DRAW BOARD
// ==========================

function drawBoard() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    for (let row = 0; row < ROWS; row++) {

        for (let col = 0; col < COLS; col++) {

            if (board[row][col] === EMPTY) {

                ctx.strokeStyle = "#222";

                ctx.strokeRect(
                    col * BLOCK_SIZE,
                    row * BLOCK_SIZE,
                    BLOCK_SIZE,
                    BLOCK_SIZE
                );

            }

            else {

                drawCell(
                    col,
                    row,
                    board[row][col]
                );

            }

        }

    }

}


// ==========================
// DRAW ACTIVE PIECE
// ==========================

function drawPiece() {

    const shape =
        currentPiece.shape;

    for (let row = 0; row < shape.length; row++) {

        for (
            let col = 0;
            col < shape[row].length;
            col++
        ) {

            if (shape[row][col] === 1) {

                drawCell(
                    currentPiece.col + col,
                    currentPiece.row + row,
                    currentPiece.color
                );

            }

        }

    }

}


// ==========================
// RENDER
// ==========================

function render() {

    drawBoard();

    drawPiece();

}


// ==========================
// COLLISION
// ==========================

function collision(
    newRow,
    newCol,
    testShape = currentPiece.shape
) {

    for (
        let row = 0;
        row < testShape.length;
        row++
    ) {

        for (
            let col = 0;
            col < testShape[row].length;
            col++
        ) {

            if (
                testShape[row][col] === 1
            ) {

                const x =
                    newCol + col;

                const y =
                    newRow + row;


                // WALLS
                if (
                    x < 0 ||
                    x >= COLS
                ) {

                    return true;

                }


                // FLOOR
                if (y >= ROWS) {

                    return true;

                }


                // LOCKED BLOCKS
                if (
                    y >= 0 &&
                    board[y][x] !== EMPTY
                ) {

                    return true;

                }

            }

        }

    }

    return false;

}


// ==========================
// MOVE LEFT
// ==========================

function moveLeft() {

    const newCol =
        currentPiece.col - 1;

    if (
        !collision(
            currentPiece.row,
            newCol
        )
    ) {

        currentPiece.col--;

    }

}


// ==========================
// MOVE RIGHT
// ==========================

function moveRight() {

    const newCol =
        currentPiece.col + 1;

    if (
        !collision(
            currentPiece.row,
            newCol
        )
    ) {

        currentPiece.col++;

    }

}


// ==========================
// MOVE DOWN
// ==========================

function moveDown() {

    const newRow =
        currentPiece.row + 1;

    if (
        !collision(
            newRow,
            currentPiece.col
        )
    ) {

        currentPiece.row++;

        return false;

    }

    return true;

}


// ==========================
// ROTATE
// ==========================

function rotatePiece() {

    const shape =
        currentPiece.shape;

    const rotated = [];


    for (
        let col = 0;
        col < shape[0].length;
        col++
    ) {

        const newRow = [];

        for (
            let row = shape.length - 1;
            row >= 0;
            row--
        ) {

            newRow.push(
                shape[row][col]
            );

        }

        rotated.push(newRow);

    }


    if (
        !collision(
            currentPiece.row,
            currentPiece.col,
            rotated
        )
    ) {

        currentPiece.shape =
            rotated;

    }

}


// ==========================
// LOCK PIECE
// ==========================

function lockPiece() {

    const shape =
        currentPiece.shape;

    for (
        let row = 0;
        row < shape.length;
        row++
    ) {

        for (
            let col = 0;
            col < shape[row].length;
            col++
        ) {

            if (
                shape[row][col] === 1
            ) {

                const boardRow =
                    currentPiece.row + row;

                const boardCol =
                    currentPiece.col + col;

                board[boardRow][boardCol] =
                    currentPiece.color;

            }

        }

    }

}


// ==========================
// CLEAR LINES
// ==========================

function clearLines() {

    let clearedLines = 0;


    for (
        let row = ROWS - 1;
        row >= 0;
        row--
    ) {

        let fullRow = true;


        for (
            let col = 0;
            col < COLS;
            col++
        ) {

            if (
                board[row][col] === EMPTY
            ) {

                fullRow = false;

                break;

            }

        }


        if (fullRow) {

            board.splice(row, 1);

            board.unshift(
                new Array(COLS).fill(EMPTY)
            );

            clearedLines++;

            row++;

        }

    }


    if (clearedLines > 0) {

        addScore(clearedLines);

    }

}


// ==========================
// ADD SCORE
// ==========================

function addScore(lines) {

    let points = 0;


    if (lines === 1) {

        points = 100;

    }

    else if (lines === 2) {

        points = 300;

    }

    else if (lines === 3) {

        points = 500;

    }

    else if (lines >= 4) {

        points = 800;

    }


    gameState.score += points;

    gameState.lines += lines;


    gameState.level =
        Math.floor(
            gameState.lines / 10
        ) + 1;


    updateUI();

}


// ==========================
// UPDATE UI
// ==========================

function updateUI() {

    scoreElement.textContent =
        gameState.score;

    levelElement.textContent =
        gameState.level;

}


// ==========================
// GAME OVER CHECK
// ==========================

function gameOverCheck() {

    const shape =
        currentPiece.shape;

    for (
        let row = 0;
        row < shape.length;
        row++
    ) {

        for (
            let col = 0;
            col < shape[row].length;
            col++
        ) {

            if (
                shape[row][col] === 1
            ) {

                const x =
                    currentPiece.col + col;

                const y =
                    currentPiece.row + row;

                if (
                    board[y][x] !== EMPTY
                ) {

                    return true;

                }

            }

        }

    }

    return false;

}


// ==========================
// SHOW GAME OVER
// ==========================

function showGameOver() {

    gameOverElement.classList.remove(
        "hidden"
    );

}


// ==========================
// SPAWN NEW PIECE
// ==========================

function spawnPiece() {

    currentPiece =
        generatePiece();


    if (gameOverCheck()) {

        gameState.isGameOver =
            true;

        showGameOver();

    }

}


// ==========================
// KEYBOARD CONTROLS
// ==========================

document.addEventListener(
    "keydown",
    (event) => {

        if (
            gameState.isGameOver
        ) {
            return;
        }


        switch(event.key) {

            case "ArrowLeft":

                moveLeft();

                break;


            case "ArrowRight":

                moveRight();

                break;


            case "ArrowDown":

                moveDown();

                break;


            case "ArrowUp":

                rotatePiece();

                break;

        }

        render();

    }
);


// ==========================
// GAME LOOP
// ==========================

let lastTime = 0;

let dropCounter = 0;


function update(currentTime = 0) {

    if (
        gameState.isGameOver
    ) {
        return;
    }


    const deltaTime =
        currentTime - lastTime;

    lastTime = currentTime;

    dropCounter += deltaTime;


    // LEVEL SPEED
    const dropInterval =
        Math.max(
            100,
            500 - (
                (gameState.level - 1)
                * 40
            )
        );


    // APPLY GRAVITY
    if (
        dropCounter > dropInterval
    ) {

        const collided =
            moveDown();


        if (collided) {

            lockPiece();

            clearLines();

            spawnPiece();

        }

        dropCounter = 0;

    }


    render();

    requestAnimationFrame(update);

}


// ==========================
// RESTART BUTTON
// ==========================

restartBtn.addEventListener(
    "click",
    () => {

        location.reload();

    }
);


// ==========================
// START GAME
// ==========================

updateUI();

render();

update();