/*
 * utils.js
 * Contains utility functions for random number generation and mathematical computations.
 */

const utils = (function() {
    "use strict";

    /**
     * Generates a random integer between min (inclusive) and max (inclusive).
     * @param {number} min - The minimum value (inclusive).
     * @param {number} max - The maximum value (inclusive).
     * @returns {number} - A random integer between min and max.
     */
    function generateRandomNumber(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    /**
     * Calculates the Euclidean distance between two points.
     * @param {number} x1 - The x-coordinate of the first point.
     * @param {number} y1 - The y-coordinate of the first point.
     * @param {number} x2 - The x-coordinate of the second point.
     * @param {number} y2 - The y-coordinate of the second point.
     * @returns {number} - The Euclidean distance between the two points.
     */
    function calculateDistance(x1, y1, x2, y2) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        return Math.sqrt(dx * dx + dy * dy);
    }

    /**
     * Clamps a number between a minimum and maximum value.
     * @param {number} value - The number to clamp.
     * @param {number} min - The minimum value.
     * @param {number} max - The maximum value.
     * @returns {number} - The clamped value.
     */
    function clamp(value, min, max) {
        return Math.max(min, Math.min(max, value));
    }

    /**
     * Maps a number from one range to another.
     * @param {number} value - The number to map.
     * @param {number} inMin - The lower bound of the value's current range.
     * @param {number} inMax - The upper bound of the value's current range.
     * @param {number} outMin - The lower bound of the target range.
     * @param {number} outMax - The upper bound of the target range.
     * @returns {number} - The mapped value in the target range.
     */
    function mapRange(value, inMin, inMax, outMin, outMax) {
        return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
    }

    // Public API
    return {
        generateRandomNumber,
        calculateDistance,
        clamp,
        mapRange
    };
})();