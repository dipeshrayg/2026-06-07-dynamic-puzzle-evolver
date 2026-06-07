/*
 * ui.js
 * Handles user interface rendering and user input handling.
 */

const ui = (function() {
    "use strict";

    /**
     * Renders the initial UI components of the game.
     */
    function renderUI() {
        const statusDisplay = document.getElementById("status");
        const startButton = document.getElementById("start-button");

        // Set initial text for status display
        statusDisplay.textContent = "Press \"Start Game\" to begin!";

        // Reset button state
        startButton.disabled = false;
    }

    /**
     * Updates the game status message displayed to the player.
     * @param {string} message - The message to display.
     */
    function updateStatus(message) {
        const statusDisplay = document.getElementById("status");
        statusDisplay.textContent = message;
    }

    /**
     * Highlights a cell on the game grid to indicate user interaction.
     * @param {Object} cell - The cell to highlight with row and column indices.
     */
    function highlightCell(cell) {
        if (!cell) return;

        const { context, canvas, gridSize } = gameState;
        const cellSize = canvas.width / gridSize;

        // Highlight the selected cell by drawing a red border
        context.strokeStyle = "red";
        context.lineWidth = 2;
        context.strokeRect(cell.col * cellSize, cell.row * cellSize, cellSize, cellSize);
    }

    /**
     * Handles user clicks on the game grid.
     * Toggles the state of the clicked cell and updates the game board.
     * @param {MouseEvent} event - The mouse event triggered by a click.
     */
    function handleCanvasClick(event) {
        const { canvas, context, grid, gridSize, isRunning } = gameState;

        if (!isRunning) return;

        const rect = canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const cellSize = canvas.width / gridSize;

        // Calculate the row and column of the clicked cell
        const row = Math.floor(y / cellSize);
        const col = Math.floor(x / cellSize);

        // Toggle cell state
        grid[row][col] = grid[row][col] === 0 ? 1 : 0;

        // Update the active cell and redraw the grid
        gameState.activeCell = { row, col };
        drawGrid();
        highlightCell(gameState.activeCell);
    }

    /**
     * Binds all UI-related event listeners, like button clicks and canvas interactions.
     */
    function setupUIEventListeners() {
        const startButton = document.getElementById("start-button");
        const canvas = document.getElementById("game");

        // Start button event listener
        startButton.addEventListener("click", () => {
            startGame();
            updateStatus("Game started! Good luck!");
        });

        // Canvas click event listener
        canvas.addEventListener("click", handleCanvasClick);
    }

    // Public API
    return {
        renderUI,
        updateStatus,
        setupUIEventListeners,
    };
})();

// Initialize the UI after DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
    ui.renderUI();
    ui.setupUIEventListeners();
});