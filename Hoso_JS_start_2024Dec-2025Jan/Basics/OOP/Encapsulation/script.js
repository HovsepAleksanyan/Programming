// Encapsulation - we should 'hide' important info from users and give them methods to work with them without not necessary information given them, so they will not confuse or bomb our code

const canvas = document.querySelector("canvas");
const context = canvas.getContext("2d");

function Hero(x, y, width, height) {
    const img = document.createElement("img");
    img.src = "https://w7.pngwing.com/pngs/751/155/png-transparent-po-from-kung-fu-panda-po-tigress-giant-panda-oogway-kung-fu-panda-kung-fu-panda-bao-fu-kung-fu-cartoon-thumbnail.png";

    let xDelta = 0;
    let yDelta = 0;

    this.update = () => {
        x += xDelta;
        y += yDelta;
    }

    this.render = () => {
        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(img, x, y, width, height);
    }

    this.goUp = () => {
        yDelta = -1;
    }
    this.goRight = () => {
        xDelta = 1;
    }
    this.goDown = () => {
        yDelta = 1;
    }
    this.goLeft = () => {
        xDelta = -1;
    }
    this.stop = (dir) => {
        if (dir === "ArrowLeft" || dir === "ArrowRight") {
            xDelta = 0;
        }
        if (dir === "ArrowDown" || dir === "ArrowUp") {
            yDelta = 0;
        }
    }
}

const data = {
    hero1: new Hero(10, 20, 30, 30)
};

function update() {
    data.hero1.update();
}

function render() {
    data.hero1.render();
}

document.addEventListener("keydown", (evt) => {
    console.log(evt.code);

    switch (evt.code) {
        case "ArrowRight":
            data.hero1.goRight();
            break;
        case "ArrowLeft":
            data.hero1.goLeft();
            break;
        case "ArrowUp":
            data.hero1.goUp();
            break;
        case "ArrowDown":
            data.hero1.goDown();
        default:
            break;
    }
});

document.addEventListener("keyup", (evt) => {
    data.hero1.stop(evt.code);
})

function loop() {
    requestAnimationFrame(loop);
    update();
    render();
}

loop();