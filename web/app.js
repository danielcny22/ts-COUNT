// Wait for DOM to be fully loaded before running code
document.addEventListener("DOMContentLoaded", () => {
    // Query elements by their exact IDs
    const countDisplay = document.getElementById("countDisplay");
    const incrementBtn = document.getElementById("incrementBtn");
    const decrementBtn = document.getElementById("decrementBtn");
    const resetBtn = document.getElementById("resetBtn");
    // Check if any required element is missing
    if (!countDisplay) {
        throw new Error("Element with id 'countDisplay' not found");
    }
    if (!incrementBtn) {
        throw new Error("Element with id 'incrementBtn' not found");
    }
    if (!decrementBtn) {
        throw new Error("Element with id 'decrementBtn' not found");
    }
    if (!resetBtn) {
        throw new Error("Element with id 'resetBtn' not found");
    }
    // Counter state - starts at 0
    let count = 0;
    // Function to update the display with current count
    function render() {
        countDisplay.textContent = count.toString();
    }
    // Attach click handler to increment button
    incrementBtn.addEventListener("click", () => {
        count++;
        render(); // Update display after increment
    });
    // Attach click handler to decrement button
    decrementBtn.addEventListener("click", () => {
        count--;
        render(); // Update display after decrement
    });
    // Attach click handler to reset button
    resetBtn.addEventListener("click", () => {
        count = 0;
        render(); // Update display after reset
    });
    // Call render once at startup to ensure display is correct
    render();
});
