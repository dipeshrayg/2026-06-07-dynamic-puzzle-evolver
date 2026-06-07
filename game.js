"use strict";

// Global game state
const gameState = {
    isRunning: false,
    grid: [],
    gridSize: 5, // Default grid size
    activeCell: null, // Currently selected cell
    canvas: null,
    context: null,
    evolutionInterval: null // Interval for automatic evolution
};

/**
 * Initialize the game state and canvas.
 * @param {HTMLCanvasElement} canvas - The game canvas.
 */
function initializeGame(canvas) {
    gameState.canvas = canvas;
    gameState.context = canvas.getContext('2d');
    resetGameState();
    generatePuzzle();
    drawGrid();
    setupCanvasEvents();
}

/**
 * Start the game by resetting the state and rendering the initial game board.
 */
function startGame() {
    gameState.isRunning = true;
    resetGameState();
    generatePuzzle();
    drawGrid();

    if (gameState.evolutionInterval) {
        clearInterval(gameState.evolutionInterval);
    }

    // Start the automatic evolution process
    gameState.evolutionInterval = setInterval(() => {
        if (gameState.isRunning) {
            generatePuzzle();
            drawGrid();
        }
    }, 1000); // Update every second
}

/**
 * Reset the game state to the initial configuration.
 */
function resetGameState() {
    gameState.gridSize = gameState.gridSize < 3 ? 3 : gameState.gridSize; // Ensure minimum grid size
    gameState.grid = Array.from({ length: gameState.gridSize }, () => 
        Array.from({ length: gameState.gridSize }, () => 0)
    );
    gameState.activeCell = null;

    if (gameState.evolutionInterval) {
        clearInterval(gameState.evolutionInterval);
        gameState.evolutionInterval = null;
    }
}

/**
 * Generate a new puzzle by using randomness and machine learning algorithms.
 * Populates the gameState.grid with new puzzle data.
 */
function generatePuzzle() {
    const { generateEvolvedPuzzle } = ml;
    gameState.grid = generateEvolvedPuzzle(gameState.grid);
}

/**
 * Draw the game grid on the canvas.
 */
function drawGrid() {
    const { context, canvas, grid, gridSize } = gameState;
    const cellSize = canvas.width / gridSize;

    // Clear the canvas
    context.clearRect(0, 0, canvas.width, canvas.height);

    // Draw the grid
    for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
            const x = j * cellSize;
            const y = i * cellSize;

            // Set color based on cell value (0 = white, 1 = black)
            context.fillStyle = grid[i][j] === 0 ? '#FFFFFF' : '#000000';
            context.fillRect(x, y, cellSize, cellSize);

            // Draw grid lines
            context.strokeStyle = '#CCCCCC';
            context.strokeRect(x, y, cellSize, cellSize);
        }
    }

    // Highlight active cell if it exists
    if (gameState.activeCell) {
        const { activeCell } = gameState;
        const x = activeCell.col * cellSize;
        const y = activeCell.row * cellSize;
        context.strokeStyle = "red";
        context.lineWidth = 2;
        context.strokeRect(x, y, cellSize, cellSize);
    }
}

/**
 * Handle user interactions with the canvas.
 */
function setupCanvasEvents() {
    const { canvas } = gameState;

    canvas.addEventListener('click', (event) => {
        if (!gameState.isRunning) return;

        const rect = canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const cellSize = canvas.width / gameState.gridSize;

        // Calculate the row and column of the clicked cell
        const row = Math.floor(y / cellSize);
        const col = Math.floor(x / cellSize);

        // Update the active cell and toggle its state
        gameState.activeCell = { row, col };
        gameState.grid[row][col] = gameState.grid[row][col] === 0 ? 1 : 0;

        // Trigger a redraw of the grid
        drawGrid();
    });
}

// Export functions for external usage
window.initializeGame = initializeGame;
window.startGame = startGame;