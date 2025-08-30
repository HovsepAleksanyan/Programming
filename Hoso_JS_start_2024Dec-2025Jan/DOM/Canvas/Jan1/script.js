const rectData = {
    x: 10,
    y: 10,
    width: 50,
    height: 50,
    filSstyle: "rgb(136, 233, 255)"
};

const canvas = document.querySelector("canvas");
const context = canvas.getContext("2d")

/* context.fillStyle = "red";
context.fillRect(20, 50, 50, 50);

context.lineWidth = 1;
context.strokeStyle = "blue";
context.strokeRect(100, 50, 50, 50) */

let xDelta = 3;
let yDelta = 2;

function update(){
    if (rectData.x + rectData.width > canvas.width || rectData.x < 0) {
        xDelta *= -1;
    }
    if (rectData.y + rectData.height > canvas.height || rectData.y < 0) {
        yDelta *= -1;
    }
    
    rectData.x += xDelta;
    rectData.y += yDelta;
}

function draw(x, y, width, height, color) {
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = color;
    context.fillRect(x, y, width, height);
}




function loop() {
    requestAnimationFrame(loop);
    update();
    draw(rectData.x, rectData.y, rectData.width, rectData.height, rectData.filSstyle);
}

loop();