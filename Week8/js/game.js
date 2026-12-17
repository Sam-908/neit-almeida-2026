const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

ctx.imageSmoothingEnabled = true;
ctx.imageSmoothingQuality = "high";

var fps = 1000 / 60;
var timer = setInterval(game, fps);

//setup
var state;
var button = new GameObject();
var avatar = new GameObject();
var wall = new GameObject();
var level = new GameObject();
var sword = new GameObject();
var bad = new GameObject();
var wall = [];

var states = "title"

  // Home screen buttons
    if (states === "title") {
        // START GAME button
        if (
            mouseX >= centerX - 110 &&
            mouseX <= centerX + 110 &&
            mouseY >= canvas.height / 2 + 90 &&
            mouseY <= canvas.height / 2 + 150
        ) {
            startGame();
            //return;
        }

    }

    // Restart buttons on the game-over and win screens
    if (
        (states === "over" || states === "win") &&
        mouseX >= centerX - 100 &&
        mouseX <= centerX + 100 &&
        mouseY >= canvas.height / 2 + 100 &&
        mouseY <= canvas.height / 2 + 180
    ) {
        startGame();
    };
