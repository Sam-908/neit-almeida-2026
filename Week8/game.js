const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

ctx.imageSmoothingEnabled = true;
ctx.imageSmoothingQuality = "high";

var fps = 1000 / 60;
var timer = setInterval(game, fps);

//SETUP
var states = "title";
var button = new GameObject();
var chicken = document.getElementById("chicken");
var wall = new GameObject();
var level = new GameObject();
var bad = new GameObject();
var wall = [];

// MAIN GAME FUNCTION
function game()
{
    avatar.vx *= .85;
    avatar.vy *= .85;
    avatar.move();
}

//used to move the level. 
    var offset = {x:avatar.vx, y:avatar.vy}

    for(let i=0; i<wall.length; i++)
    {
        while(wall[i].isOverPoint(avatar.bottom()))
        {
            avatar.vy = 0;
            avatar.y--;
            offset.y--;
        }
        while(wall[i].isOverPoint(avatar.top()))
        {
            avatar.vy = 0;
            avatar.y++;
            offset.y++;
        }
        while(wall[i].isOverPoint(avatar.left()))
        {
            avatar.vx = 0;
            avatar.x++;
            offset.x++;
        }
        while(wall[i].isOverPoint(avatar.right()))
        {
            avatar.vx = 0;
            avatar.x--;
            offset.x--;
        }
      
    }

// HOME SCREEN
function displayTitleScreen() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "white";
    ctx.font = "50px Arial";

    var titleText = "Road Bird";

    ctx.fillText(
        titleText,
        canvas.width / 2 - ctx.measureText(titleText).width / 2,
        canvas.height / 2 - 90
    );

    ctx.font = "16px Arial";

    var instructionText = "Cross the road without getting hit. Best of cluck!";

    ctx.fillText(
        instructionText,
        canvas.width / 2 - ctx.measureText(instructionText).width / 2,
        canvas.height / 2 - 35
    );

    drawMenuButton("START GAME", canvas.height / 2 + 90);

    if (enter) {
        enter = false;
        startGame();
    }
}

function switchScenes(nameOfScene) {
    states = nameOfScene;
}