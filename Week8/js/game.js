const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

ctx.imageSmoothingEnabled = true;
ctx.imageSmoothingQuality = "high";

var fps = 1000 / 60;
var timer = setInterval(game, fps);

//SETUP
var player = {image:document.getElementById("chicken"),x:1,y:1,moveX:0,moveY:0};
var car = {image:document.getElementById("car"),x:1,y:1,moveX:0,moveY:0};

var acceleration = 0.35;
var friction = 0.9;

var a = false;
var d = false;
var w = false;
var s = false;
var space = false;
var enter = false;

var score = 0;

//DISPLAY SCREENS
var states = ["title" ,"game" , "over" , "win"];
states = "title";

//ALLOWS CONTROLS TO WORK
document.addEventListener("keydown", function(e){
    console.log(e.key);
    if(e.key == "a"){
        a = true;
    }
    if(e.key == "d"){
        d = true;
    }
    if(e.key == "w"){
        w = true;
    }
    if(e.key == "s"){
        s = true;
    }
    if (e.key === "Enter") {
        enter = true;
    }
});

document.addEventListener("keyup", function(e){
    console.log(e.key);
    if(e.key == "a"){
        a = false;
    }
    if(e.key == "d"){
        d = false;
    }
    if(e.key == "w"){
        w = false;
    }
    if(e.key == "s"){
        s = false;
    }
    if(e.key == "Enter"){
        enter = false;
    }
});

function game(){
  //clear the screen
    ctx.clearRect(0,0,canvas.width,canvas.height);
    switch(states){
        case "title":
                ctx.fillStyle = "black";
                ctx.font = "50px Arial";
                let titleText = "Road Bird";
                ctx.fillText(titleText, canvas.width/2 - (ctx.measureText(titleText).width/2), canvas.height/2 -20);
                ctx.font = "16px Arial";
                let instructionText = "(Press enter to start)";
                ctx.fillText(instructionText, canvas.width/2 - (ctx.measureText(instructionText).width/2), canvas.height/2 + 40);

                //Draws the button
                ctx.fillStyle = "red";
                ctx.fillRect(canvas.width/2 - 100, canvas.height/2 + 100, 200, 80);

                //Draws the text on the button
                ctx.fillStyle = "black";
                ctx.font = "24px Arial";
                let buttonText = "Start Game";
                ctx.fillText(buttonText,canvas.width/2 - (ctx.measureText(buttonText).width/2), canvas.height/2 + 100 + 45);

                if(enter){
                    switchScenes("game");
                }
        break;

        case "game":
        
        car.x += car.moveX;
        car.y += car.moveY;

        var hitBox = player.x < car.x + 25 &&
                player.x + 25 > car.x &&
                player.y  < car.y + 25 &&
                player.y  + 25 > car.y;

        //ALLOW PLAYER TO MOVE
        if(a == true){
        player.moveX -= acceleration;
        }

        if(d == true){
        player.moveX += acceleration;
        }

        if(w == true){
        player.moveY -= acceleration;
        }

        if(s == true){
        player.moveY += acceleration;
        }

        // if player is off the right side of the screen make it come out the other side
        if(player.x >  canvas.width){
        player.x = -25;
        }

        if(player.x < -25){
        player.x = 800;
        }

        //Multiply by friction
        player.moveX *= friction;
        player.moveY *= friction;

        player.x += player.moveX;
        player.y += player.moveY;
            }
    
        //DRAWS BACKGROUND
        ctx.fillStyle = "gray";
        ctx.fillRect(0,0,canvas.width,canvas.height);

        //CREATE PLAYER
        ctx.drawImage(player.image, player.x, player.y, 70,70);
        
    }


    function switchScenes(nameOfScene){
    states = nameOfScene;
}