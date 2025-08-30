// Look at xDelta ans yDelta understand for what are those. And also take a look at the chatGPT code, it's nice.

const canvas = document.querySelector("canvas");
const context = canvas.getContext("2d");

const data = {
    xDelta: 0,
    yDelta: 0,
    x: 10,
    y: 10,
    width: 50,
    height: 50,
    fillStyle: "blue"
};

function update() {
    data.x += data.xDelta;
    data.y += data.yDelta;
};

function draw() {
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillRect(data.x, data.y, data.width, data.height);    
};

draw();

function loop() {
    requestAnimationFrame(loop);

    update();
    draw();

};

loop();

document.addEventListener("keydown", function (evt) {
    const key = evt.key;
    console.log(key);

    switch (key) {
        case "ArrowUp":
            data.yDelta = -1;
            update();
            break;
        case "ArrowDown":
            data.yDelta = 1;
            update();
            break;
        case "ArrowRight":
            data.xDelta = 1;
            update();
            break;
        case "ArrowLeft":
            data.xDelta = -1;
            update();
            break;

        default:
            break;
    }
});

document.addEventListener("keyup", function (evt) {
    const key = evt.key;

    switch (key) {
        case "ArrowUp":
            data.yDelta = 0;
            update();
            break;
        case "ArrowDown":
            data.yDelta = 0;
            update();
            break;
        case "ArrowRight":
            data.xDelta = 0;
            update();
            break;
        case "ArrowLeft":
            data.xDelta = 0;
            update();
            break;
        default:
            break;
    }
});