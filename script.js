let body = document.querySelector("body");
let isDrawing = false;
let container = document.querySelector(".container");
const containerWidth = 960;
container.style.width = `${containerWidth}px`;
container.style.height = `${containerWidth}px`;
//button
let button = document.createElement("button");
button.textContent = "New Canvas";
button.addEventListener('click', () => {
        let rowWidth = prompt("How many squares per side?");
        //handling input cancel
        if (rowWidth === null) {return;}

        rowWidth = parseInt(rowWidth);
        if (isNaN(rowWidth) || rowWidth <= 0) {
            alert("invalid input, try again");
            return;
        } else if (rowWidth > 100) {
            alert("maximum width is 100, try again");
            return;
        }
});
body.replaceChildren(button, container);

//if the mouse is pressed at any point in the container, change the id of 
//the innermost element (div square).
container.addEventListener('mousedown', (e) => {
    e.preventDefault();
    isDrawing = true;
    e.target.setAttribute("id","clicked");
});
//if the mouse releases at any point on the document, stop drawing.
document.addEventListener('mouseup', () => {
    isDrawing = false;
});

function buildCanvas(rowWidth) {
    
    
    let dimension = (containerWidth/rowWidth);
    let padding = Math.floor(dimension * 0.04);
    container.replaceChildren();
    

    for (let i = 0; i < rowWidth; i++) {
        let row = document.createElement("div");
        row.classList.add("row");

        for (let j = 0; j < rowWidth; j++) {
            let square = document.createElement("div");
            square.classList.add("square-div");
            

            //'responsive' padding
            square.style.padding = (padding >= 1) ? 
                `${padding}px` : 
                `1px`;

            //implement drag-drawing
            square.addEventListener('mouseenter', (e) => {
            if (isDrawing) square.setAttribute("id","clicked");
            });
            row.appendChild(square);
        }
        container.appendChild(row);
    }
}

buildCanvas(16);
