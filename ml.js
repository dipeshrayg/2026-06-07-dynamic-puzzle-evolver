"use strict";

const ml = (function() {

    /**
     * Generates a puzzle grid with increased complexity using a simple evolutionary approach.
     * @param {number[][]} currentGrid - The current puzzle grid.
     * @returns {number[][]} - A new puzzle grid with evolved complexity.
     */
    function generateEvolvedPuzzle(currentGrid) {
        const newGrid = currentGrid.map(row => row.slice()); // Clone the current grid
        const gridSize = newGrid.length;

        // Apply a simple evolutionary algorithm
        for (let i = 0; i < gridSize; i++) {
            for (let j = 0; j < gridSize; j++) {
                const neighbors = countNeighbors(currentGrid, i, j);

                // Simple evolution logic:
                // - A cell becomes 1 if it has 2 or 3 neighbors that are 1.
                // - A cell becomes 0 otherwise.
                if (neighbors >= 2 && neighbors <= 3) {
                    newGrid[i][j] = 1;
                } else {
                    newGrid[i][j] = 0;
                }

                // Introduce some randomness to the pattern (emergent behavior)
                if (Math.random() < 0.1) { // 10% chance to flip the cell state
                    newGrid[i][j] = 1 - newGrid[i][j];
                }
            }
        }

        return newGrid;
    }

    /**
     * Counts the number of neighboring cells that have a value of 1.
     * @param {number[][]} grid - The puzzle grid.
     * @param {number} row - The row index of the cell.
     * @param {number} col - The column index of the cell.
     * @returns {number} - The number of neighbors with a value of 1.
     */
    function countNeighbors(grid, row, col) {
        const directions = [
            [-1, -1], [-1, 0], [-1, 1],
            [ 0, -1],           [ 0, 1],
            [ 1, -1], [ 1, 0], [ 1, 1]
        ];
        let count = 0;

        directions.forEach(([dx, dy]) => {
            const newRow = row + dx;
            const newCol = col + dy;

            if (newRow >= 0 && newRow < grid.length && newCol >= 0 && newCol < grid[0].length) {
                count += grid[newRow][newCol];
            }
        });

        return count;
    }

    /**
     * Generates an initial random puzzle grid.
     * @param {number} size - The size of the grid (NxN).
     * @returns {number[][]} - The generated random grid.
     */
    function generateRandomPuzzle(size) {
        const { generateRandomNumber } = utils;
        const grid = [];

        for (let i = 0; i < size; i++) {
            const row = [];
            for (let j = 0; j < size; j++) {
                row.push(generateRandomNumber(0, 1)); // Randomly fill with 0 or 1
            }
            grid.push(row);
        }

        return grid;
    }

    // Public API
    return {
        generateEvolvedPuzzle,
        generateRandomPuzzle
    };
})();