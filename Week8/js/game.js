const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

ctx.imageSmoothingEnabled = true;
ctx.imageSmoothingQuality = "high";

var fps = 1000 / 60;
var timer = setInterval(game, fps);

//setup
var button = new GameObject();
var avatar = new GameObject('#chicken');
var ground = new GameObject();
var platform = new GameObject();
var wall = new GameObject();
var level = new GameObject();
var states = ["title" ,"game"];
states = "title";


function init()
{
    state = menu

    avatar.color = `green`;

    level.x = 0; 
    level.y = 0;

    ground.color = `brown`;
    ground.w = canvas.width;
    ground.h = canvas.height*.25;
    ground.y = canvas.height - ground.h/2;
    ground.world = level

   
    platform.w = 200;
    platform.h = 34;
    platform.color = `tan`
    platform.world = level
    

    wall.h = 200;
    wall.w = 34;
    wall.color = `purple`
    wall.x = 600;
    wall.world = level
}


init();

/*---------------Game Screens (states)----------------*/
function menu()
{
    ctx.fillStyle = "black";
    ctx.font = "50px Arial";
    let titleText = "Chicken Jump";
    ctx.fillText(titleText, canvas.width/2 - (ctx.measureText(titleText).width/2), canvas.height/2 -20);
    ctx.font = "16px Arial";
    let instructionText = "(Click to start)";
    ctx.fillText(instructionText, canvas.width/2 - (ctx.measureText(instructionText).width/2), canvas.height/2 + 40);

    //Draws the button
    ctx.fillStyle = "red";
    ctx.fillRect(canvas.width/2 - 100, canvas.height/2 + 100, 200, 80);

    //Draws the text on the button
    ctx.fillStyle = "black";
    ctx.font = "24px Arial";
    let buttonText = "Start Game";
    ctx.fillText(buttonText,canvas.width/2 - (ctx.measureText(buttonText).width/2), canvas.height/2 + 100 + 45);

    if(clicked(button))
    {
        state = game;
    }
    button.render()
}

function win()
{

}
function lose()
{

}

function game()
{
    if(sp == true && avatar.canJump == true)
    {
        avatar.canJump = false;
        avatar.vy = -25;
    }

    if(a == true)
    {
        avatar.vx += -1;
    }
    if(d == true)
    {
        avatar.vx += 1;
    }

    avatar.vx *= .85;
    avatar.vy += 1;
    avatar.move();

    //used to move the level. 
    var offset = {x:avatar.vx, y:avatar.vy}

   

    while(ground.isOverPoint(avatar.bottom()))
    {
        avatar.vy = 0;
        avatar.y--;
        offset.y--;
        avatar.canJump = true;
    }
    while(platform.isOverPoint(avatar.bottom()) && avatar.vy >= 0)
    {
        avatar.vy = 0;
        avatar.y--;
        offset.y--;
        avatar.canJump = true;
    }
    while(wall.isOverPoint(avatar.right()) && avatar.vx >= 0)
    {
        avatar.vx = 0;
        avatar.x--;
        offset.x--;
    }


    ground.render();
    platform.render();
    wall.render();
    avatar.render();
    
}