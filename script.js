const container = document.getElementById("container");
const resetBtn = document.getElementById("resetBtn");

function createGrid(size) {
    container.innerHTML = "";

    const totalSquares = size * size;
    const squareSize = 960 / size;

    // Draw grid
    for(let i = 0; i < totalSquares; i++) {
        const square = document.createElement("div");
        square.classList.add("square");
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        // Darkness tracker
        square.dataset.darkness = "0";

        // Paint the square when hovered
        square.addEventListener("mouseover", () => {
            let darkness = parseFloat(square.dataset.darkness);

            // Randomize background-color
            if(!square.dataset.rgb) {
                const r = Math.floor(Math.random() * 256);
                const g = Math.floor(Math.random() * 256);
                const b = Math.floor(Math.random() * 256);

                square.dataset.rgb = `${r},${g},${b}`;
                square.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
                return
            }      

            // If colored, darken progressively
            if(darkness < 1) {
                darkness += 0.1;
                square.dataset.darkness = darkness;

                const [r, g, b] = square.dataset.rgb.split(",").map(Number);

                const newColor = `rgb(${r * (1 - darkness)}, ${g * (1 - darkness)}, ${b * (1 - darkness)})`;
                square.style.backgroundColor = newColor;
            }
        });

        container.appendChild(square);
    }   
}

// Default grid 16 x 16
createGrid(16);

// Reset game
resetBtn.addEventListener("click", () => {
    let newSize = parseInt(prompt("Enter a new grid size (max 100):"));
    if(isNaN(newSize) || newSize < 1) {
        alert("Please enter a valid number.");
        return;
    }
    if(newSize > 100) {
        newSize = 100;
    }

    createGrid(newSize);
});