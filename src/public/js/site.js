// Konstante
const CANVAS_W = 800;
const CANVAS_H = 600;
const BRICK_ROWS = 5;
const BRICK_COLS = 10;
const BALL_SPEED = 0;   

// Canvas i kontekst
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// Stanje igre 
let state = "START";     // START, PLAYING, GAME_OVER, WON
let score = 0;
let highScore = 0;
let leftPressed = false;
let rightPressed = false;

// Objekti
let paddle = {};
let ball = {};
let bricks = [];

let colors = ["rgb(153,51,0)","rgb(255,0,0)", "rgb(255,153,204)", "rgb(0,255,0)", "rgb(255,255,153)"];

// Priprema igre
function init() {
  for (let r = 0; r < BRICK_ROWS; r++) {
    for (let c = 0; c < BRICK_COLS; c++) {
      bricks.push({
        x: c * 40,
        y: r * 15,
        width: 30,
        height: 10,
        destroyed: false
      });
    }
  }
  paddle = {
    x: CANVAS_W / 2 - 50,
    y: CANVAS_H - 30,
    width: 100,
    height: 20,
    speed: 5
  };
  ball = {
    x: CANVAS_W / 2,
    y: CANVAS_H / 2,
    radius: 10,
    speedX: BALL_SPEED,
    speedY: BALL_SPEED
  };
}


document.addEventListener("keypress", function (e) {
  if (e.code === "Space") {
    if(state === "START") {
      state="PLAYING";
    }
  }
});

document.addEventListener("keyup", function (e) {
  if(e.code === "arrowleft") {
    leftPressed = false;
  }
  if(e.code === "arrowright") {
    rightPressed = false;
  }
});

document.addEventListener("keydown", function (e) {
  if(e.code === "arrowleft") {
    leftPressed = true;
  }
  if(e.code === "arrowright") {
    rightPressed = true;
  } 
});


// Jedan korak logike
function update() {
}

// Crtanje svega prema trenutnom stanju
function draw() {
  if(state === "START") {
    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
    ctx.fillStyle = "white";
    ctx.font = "bold 36px Helvetica, Verdana, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText("BREAKOUT", CANVAS_W / 2, CANVAS_H / 2);
    ctx.fillStyle = "white";
    ctx.font = "italic bold 18px Helvetica, Verdana, sans-serif";
    ctx.textBaseline = "top";
    ctx.fillText("Press SPACE to begin", CANVAS_W / 2, CANVAS_H / 2 + 10);
  }
  if(state === "PLAYING") {
    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
    for (let r = 0; r < BRICK_ROWS; r++) {
      for (let c = 0; c < BRICK_COLS; c++) {
        let brick = bricks[r * BRICK_COLS + c];
        if (!brick.destroyed) {
          ctx.fillStyle = colors[r];
          ctx.fillRect(brick.x, brick.y, brick.width, brick.height);
        }
      }
    }
  }
}

// Glavna petlja
function loop() {
  update();
  draw();
}

init();
setInterval(loop, 20);