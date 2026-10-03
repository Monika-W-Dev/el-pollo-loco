let canvas;
let world;
let keyboard = new Keyboard();

function init() {
    
    console.log("Seite geladen. Warte auf Start...");
}

function startGame() {
    // 1. Startbildschirm ausblenden
    document.getElementById('start-screen').style.display = 'none';

    // 2. Canvas sichtbar machen
    canvas = document.getElementById("canvas");
    canvas.style.display = 'block';

    // 3. Erst JETZT wird das Spiel / die Welt erzeugt!
    world = new World(canvas, keyboard);
    window.world = world;

    console.log("My Character is: ", world.character);
    console.log("My Enemies are: ", world.level.enemies);
}

window.addEventListener("keydown", (event) => {
    if (event.key == "ArrowRight") {
        keyboard.RIGHT = true;
    }
    if (event.key == "ArrowLeft") {
        keyboard.LEFT = true;
    }
    if (event.key == "ArrowUp") {
        keyboard.UP = true;
    }
    if (event.key == "ArrowDown") {
        keyboard.DOWN = true;
    }
    if (event.key == " ") {
        keyboard.SPACE = true;
    }
    if (event.key == "g") {
        keyboard.G = true;
    }
    // console.log(event);
});

window.addEventListener("keyup", (event) => {
    if (event.key == "ArrowRight") {
        keyboard.RIGHT = false;
    }
    if (event.key == "ArrowLeft") {
        keyboard.LEFT = false;
    }
    if (event.key == "ArrowUp") {
        keyboard.UP = false;
    }
    if (event.key == "ArrowDown") {
        keyboard.DOWN = false;
    }
    if (event.key == " ") {
        keyboard.SPACE = false;
    }
    if (event.key == "g") {
        keyboard.G = false;
    }
    // console.log(event);
});