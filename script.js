const container = document.getElementById("container");

function createGrid(size) {
    const totalSquares = size * size;
    const squareSize = 960 / size;

    for(let i = 0; i < totalSquares; i++) {
        const square = document.createElement("div");
        square.classList.add("square");
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        container.appendChild(square);
    }

    
}

// Default grid 16 x 16
createGrid(16);