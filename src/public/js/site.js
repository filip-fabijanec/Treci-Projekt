// Konstante
const CANVAS_W = 920;
const CANVAS_H = 700;
const BRICK_ROWS = 5;
const BRICK_COLS = 10;
const BALL_SPEED = 5;
const BRICK_WIDTH = 60;
const BRICK_HEIGHT = 30;
const BRICK_X = 90;
const BRICK_Y = 45;
const PADDLE_X = CANVAS_W / 2 - 60;
const PADDLE_Y = CANVAS_H - 40;
const PADDLE_WIDTH = 120;
const PADDLE_HEIGHT = 30;
const BALL_RADIUS = 10;
const BALL_X = CANVAS_W / 2;
const BALL_Y = CANVAS_H / 2;
const PADDLE_SPEED = 10;
const BRICK_X_OFFSET = 20;
const BRICK_Y_OFFSET = 50;


// Canvas i kontekst
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// Stanje igre 
let state = "START";     // START, PLAYING, GAME_OVER, WON
let score = 0;
let highScore = localStorage.getItem("highScore") || 0;
let leftPressed = false;
let rightPressed = false;

// Objekti
let paddle = {};
let ball = {};
let bricks = [];

let colors = ["rgb(153,51,0)","rgb(255,0,0)", "rgb(255,153,204)", "rgb(0,255,0)", "rgb(255,255,153)"];

// Priprema igre
function init() {
  canvas.width = CANVAS_W;
  canvas.height = CANVAS_H;
  for (let r = 0; r < BRICK_ROWS; r++) {
    for (let c = 0; c < BRICK_COLS; c++) {
      bricks.push({
        x: c * BRICK_X + BRICK_X_OFFSET,
        y: r * BRICK_Y + BRICK_Y_OFFSET,
        width: BRICK_WIDTH,
        height: BRICK_HEIGHT,
        destroyed: false
      });
    }
  }
  paddle = {
    x: PADDLE_X,
    y: PADDLE_Y,
    width: PADDLE_WIDTH,
    height: PADDLE_HEIGHT,
    speed: PADDLE_SPEED
  };
  ball = {
    x: BALL_X,
    y: BALL_Y,
    radius: BALL_RADIUS,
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
  if(e.code === "ArrowLeft") {
    leftPressed = false;
  }
  if(e.code === "ArrowRight") {
    rightPressed = false;
  }
});

document.addEventListener("keydown", function (e) {
  if(e.code === "ArrowLeft") {
    leftPressed = true;
  }
  if(e.code === "ArrowRight") {
    rightPressed = true;
  } 
});


// Jedan korak logike
function update() {
  if(state === "PLAYING") {
    if(leftPressed) {
      paddle.x -= paddle.speed;
      if(paddle.x < 0) {
        paddle.x = 0;
      }
    }
    if(rightPressed) {
      paddle.x += paddle.speed;
      if(paddle.x + paddle.width > CANVAS_W) {
        paddle.x = CANVAS_W - paddle.width;
      }
    }
    ball.x += ball.speedX;
    ball.y += ball.speedY;
    if(ball.x - ball.radius < 0 || ball.x + ball.radius > CANVAS_W) {
      ball.speedX = -ball.speedX;
    }
    if(ball.y + ball.radius > CANVAS_H) {
      state = "GAME_OVER";
      if(score > highScore) {
        highScore = score;
        localStorage.setItem("highScore", highScore);
      }
      score = 0;
    }
    if(ball.y - ball.radius < 0 || ball.y + ball.radius > CANVAS_H) {
      ball.speedY = -ball.speedY;
    }
    if(ball.y + ball.radius > paddle.y && ball.x > paddle.x && ball.x < paddle.x + paddle.width) {
      ball.speedY = -ball.speedY;
    }
    for (let r = 0; r < BRICK_ROWS; r++) {
      for (let c = 0; c < BRICK_COLS; c++) {
        let brick = bricks[r * BRICK_COLS + c];
        if (!brick.destroyed) {
          if(ball.x + ball.radius > brick.x && ball.x - ball.radius < brick.x + brick.width &&
             ball.y + ball.radius > brick.y && ball.y - ball.radius < brick.y + brick.height) {
            brick.destroyed = true;
            score += 1;
            ball.speedY = -ball.speedY;
          }
        }
      }
    }
  }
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
          ctx.shadowBlur = 10;
          ctx.shadowColor = "white";
          ctx.fillRect(brick.x, brick.y, brick.width, brick.height);
        }
      }
    }
    ctx.fillStyle = "white";
    ctx.textAlign = "left";
    ctx.font = "bold 18px Helvetica, Verdana, sans-serif";
    ctx.textBaseline = "top";
    ctx.fillText("Score: " + score, 20, 20);
    ctx.textAlign = "right";
    ctx.fillText("High Score: " + highScore, CANVAS_W - 100, 20);
    ctx.fillStyle = "gray";
    ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);
    ctx.fillStyle = "white";
    ctx.fillRect(ball.x - ball.radius, ball.y - ball.radius, ball.radius * 2, ball.radius * 2);
  }
}

// Glavna petlja
function loop() {
  update();
  draw();
}

init();
setInterval(loop, 20);