const canvas = document.querySelector("canvas");
const context = canvas.getContext("2d");

const backgroundImg = document.createElement("img");
const heroImg = document.createElement("img");
const bulletImg = document.createElement("img");
const audio = document.createElement("audio");

audio.src = "../impact.mp3";
bulletImg.src = "https://cdn.pixabay.com/photo/2012/04/10/17/15/bullet-26507_960_720.png";
heroImg.src = "https://png.pngtree.com/png-clipart/20221029/ourmid/pngtree-cartoon-tank-png-image_6401280.png";
backgroundImg.src = "../background.jpg";

const data = {
    hero: {
        xDelta: 0,
        yDelta: 0,
        x: 1,
        y: 10,
        width: 100,
        height: 90,
    },
    bullets: []
};

function update() {
    data.hero.x += data.hero.xDelta;
    data.hero.y += data.hero.yDelta;

    data.bullets.forEach((bullet) => {
        bullet.x += bullet.xDelta;
    })
    data.bullets = data.bullets.filter((bullet) => {
        return bullet.x < canvas.width;
    })

    console.log(data.bullets);
    
};

function draw() {
    context.drawImage(backgroundImg, 0, 0, canvas.width, canvas.height);
    context.drawImage(heroImg, data.hero.x, data.hero.y, data.hero.width, data.hero.height);

    data.bullets.forEach((bullet) => {
        context.drawImage(bulletImg, bullet.x, bullet.y, bullet.width, bullet.height);
    })
};

function loop() {
    requestAnimationFrame(loop);
    update();
    draw();
};

loop();

document.addEventListener("keydown", function (evt) {
    // console.log(evt.code);
    
    if (evt.code === "ArrowRight") {
        data.hero.xDelta = 1;
    } else if (evt.code === "ArrowLeft") {
        data.hero.xDelta = -1;
    } else if (evt.code === "Space") {
        audio.currentTime = 0; // sik nor hamar e or amen angam sxmeluc tazuc nvage
        audio.play();
        data.bullets.push(
            {
                xDelta: 5,
                x: data.hero.x + data.hero.width - 2,
                y: data.hero.y + data.hero.height / 2.7,
                width: 10,
                height: 10
            }
        );
    }
})
document.addEventListener("keyup", function (evt) {
    data.hero.xDelta = 0;
})