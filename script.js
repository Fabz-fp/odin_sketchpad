const container = document.getElementById("container");
const resetBtn = document.getElementById("resetBtn");

function createGrid(size) {
    container.innerHTML = "";
    
    const totalSquares = size * size;
    const squareSize = 960 / size;

    for(let i = 0; i < totalSquares; i++) {
        const square = document.createElement("div");
        square.classList.add("square");
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        // Paint the square when hovered
        square.addEventListener("mouseover", () => {
            square.style.backgroundColor = "#333";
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