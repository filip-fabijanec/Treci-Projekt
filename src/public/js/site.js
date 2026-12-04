// Konstante
const CANVAS_W = 910;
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
const PADDLE_SPEED = 15;
const BRICK_X_OFFSET = 20;
const BRICK_Y_OFFSET = 50;
const MAX_BALL_SPEED = 10;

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

function drawRect3D(x, y, width, height, color) {
    const BORDER = 3;

    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);

    ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
    ctx.fillRect(x, y, width, BORDER);
    ctx.fillRect(x, y, BORDER, height);
    
    ctx.fillStyle = "rgba(0, 0, 0, 0.4)";
    ctx.fillRect(x, y + height - BORDER, width, BORDER);
    ctx.fillRect(x + width - BORDER, y, BORDER, height);
}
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
    x: PADDLE_X + PADDLE_WIDTH / 2,
    y: PADDLE_Y - BALL_RADIUS,
    radius: BALL_RADIUS,
    speedX: Math.random() < 0.5 ? BALL_SPEED : -BALL_SPEED,
    speedY: -BALL_SPEED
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
    if(score === BRICK_ROWS * BRICK_COLS) {
      state = "WON";
      highScore = score;
      localStorage.setItem("highScore", highScore);
    }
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
    }
    if(ball.y - ball.radius < 0) {
      ball.speedY = -ball.speedY;
    }
    if(ball.y + ball.radius >= paddle.y && ball.y - ball.radius <= paddle.y + paddle.height && ball.x + ball.radius >= paddle.x && ball.x - ball.radius <= paddle.x + paddle.width && ball.speedY > 0) {
      ball.speedY = -Math.abs(ball.speedY);
      if(ball.x < paddle.x + paddle.width / 2) {
        ball.speedX = -Math.abs(ball.speedX);
      }
      else {
        ball.speedX = Math.abs(ball.speedX);
      }
    }
    for(let brick of bricks) {
      if(!brick.destroyed) {
        if(ball.x + ball.radius > brick.x && ball.x - ball.radius < brick.x + brick.width &&
          ball.y + ball.radius > brick.y && ball.y - ball.radius < brick.y + brick.height) {
          let outsideX = ball.x < brick.x || ball.x > brick.x + brick.width;
          let outsideY = ball.y < brick.y || ball.y > brick.y + brick.height;

          if(outsideX && outsideY) {
            if(ball.speedX > 0) {
              ball.speedX = -Math.min(ball.speedX + 1, MAX_BALL_SPEED);
            }
            else {
              ball.speedX = -Math.max(ball.speedX - 1, -MAX_BALL_SPEED);
            }
            if(ball.speedY > 0) {
              ball.speedY = -Math.min(ball.speedY + 1, MAX_BALL_SPEED);
            }
            else {
              ball.speedY = -Math.max(ball.speedY - 1, -MAX_BALL_SPEED);
            }
          }
          else if(outsideX) {
            ball.speedX = -ball.speedX;
          }
          else {
            ball.speedY = -ball.speedY;
          }
          brick.destroyed = true;
          score += 1;
          break;
        }
      }
    }
  }
}

// Crtanje svega prema trenutnom stanju
// Crtanje svih objekata i poruka ovisno o stanju igre
function draw() {
    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

    // Crtanje cigli
    for (let r = 0; r < BRICK_ROWS; r++) {
        for (let c = 0; c < BRICK_COLS; c++) {
            let brick = bricks[r * BRICK_COLS + c];

            if (!brick.destroyed) {
                drawRect3D(brick.x, brick.y, brick.width, brick.height, colors[r]);
            }
        }
    }

    // Crtanje bodova
    ctx.fillStyle = "white";
    ctx.textAlign = "left";
    ctx.font = "bold 18px Helvetica, Verdana, sans-serif";
    ctx.textBaseline = "top";
    ctx.fillText("Score: " + score, 20, 20);

    ctx.textAlign = "right";
    ctx.fillText("High Score: " + highScore, CANVAS_W - 100, 20);

    // Crtanje palice
    drawRect3D(paddle.x, paddle.y, paddle.width, paddle.height, "gray");

    // Crtanje loptice
    drawRect3D(
        ball.x - ball.radius,
        ball.y - ball.radius,
        ball.radius * 2,
        ball.radius * 2,
        "white"
    );

    // Početni ekran
    if (state === "START") {
        ctx.fillStyle = "white";
        ctx.font = "bold 36px Helvetica, Verdana, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";
        ctx.fillText("BREAKOUT", CANVAS_W / 2, CANVAS_H / 2);

        ctx.font = "italic bold 18px Helvetica, Verdana, sans-serif";
        ctx.textBaseline = "top";
        ctx.fillText("Press SPACE to begin", CANVAS_W / 2, CANVAS_H / 2 + 10);
    }

    // Poruka nakon gubitka
    if (state === "GAME_OVER") {
        ctx.fillStyle = "yellow";
        ctx.font = "bold 40px Helvetica, Verdana, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("GAME OVER", CANVAS_W / 2, CANVAS_H / 2);
    }

    // Poruka nakon pobjede
    if (state === "WON") {
        ctx.fillStyle = "yellow";
        ctx.font = "bold 40px Helvetica, Verdana, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("WIN", CANVAS_W / 2, CANVAS_H / 2);
    }
}


// Glavna petlja
function loop() {
  update();
  draw();
}

init();
setInterval(loop, 20);