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

// Priprema igre
function init() {
}

// Tipkovnica
document.addEventListener("keydown", function (e) {
});
document.addEventListener("keyup", function (e) {
});

// Jedan korak logike
function update() {
}

// Crtanje svega prema trenutnom stanju
function draw() {
}

// Glavna petlja
function loop() {
  update();
  draw();
  requestAnimationFrame(loop);
}

init();
loop();