let canvas;
let world;
let keyboard = new Keyboard();
let gameContainer = document.getElementById('game-container');
let intervalIds = [];

function setStoppableInterval(fn, time) {
    let id = setInterval(fn, time);
    intervalIds.push(id);
    return id;
}

function clearAllIntervals() {
    intervalIds.forEach((id) => clearInterval(id));
    intervalIds = [];
}

function init() {
    canvas = document.getElementById('canvas');
    showScreen('start');
}

function startGame() {
    clearAllIntervals();
    if (world) {
        world.stop();
        world = null;
    }

    document.getElementById('game-screen').classList.add('d-none');
    canvas.classList.remove('d-none');

    document.getElementById('imprint').classList.add('d-none');
    document.getElementById('instruction').classList.add('d-none');
    document.getElementById('home-btn').classList.remove('d-none');

    initLevel();
    world = new World(canvas, keyboard);
}

function showScreen(type) {
    let screen = document.getElementById('game-screen');
    let btn = document.getElementById('screen-btn');

    canvas.classList.add('d-none');
    screen.classList.remove('d-none');
    screen.classList.remove('bg-start', 'bg-won', 'bg-lost');

    if (type === 'start') {
        screen.classList.add('bg-start');
        btn.innerHTML = 'Start Game';
    } else if (type === 'won') {
        screen.classList.add('bg-won');
        btn.innerHTML = 'Play Again';
    } else if (type === 'lost') {
        screen.classList.add('bg-lost');
        btn.innerHTML = 'Try Again';
    }
}

function showEndScreen(status) {
    clearAllIntervals();
    if (world) {
        world.stop();
        world = null;
    }

    document.getElementById('imprint').classList.remove('d-none');
    document.getElementById('instruction').classList.remove('d-none');
    document.getElementById('home-btn').classList.add('d-none');

    showScreen(status);
}

function returnToStart() {
    clearAllIntervals();
    if (world) {
        world.stop();
        world = null;
    }

    showScreen('start');

    document.getElementById('imprint').classList.remove('d-none');
    document.getElementById('instruction').classList.remove('d-none');
    document.getElementById('home-btn').classList.add('d-none');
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
});

function toggleFullscreen() {
    let elem = document.getElementById("game-container");

    if (!document.fullscreenElement) {
        if (elem.requestFullscreen) {
            elem.requestFullscreen();
        } else if (elem.webkitRequestFullscreen) {
            elem.webkitRequestFullscreen();
        } else if (elem.msRequestFullscreen) {
            elem.msRequestFullscreen();
        }
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }
    }
}

document.addEventListener("fullscreenchange", () => {
    let btn = document.getElementById("fullscreen-btn");

    if (document.fullscreenElement) {
        btn.innerHTML = "🗗";
    } else {
        btn.innerHTML = "⛶";
    }
});

if (gameContainer) {
    gameContainer.addEventListener('click', (event) => {
        if (event.target.id === 'imprint') {
            openDialog('imprint-dialog');
        } else if (event.target.id === 'instruction') {
            openDialog('instruction-dialog');
        }
    });
}

function openDialog(dialogId) {
    let dialogRef = document.getElementById(dialogId);
    dialogRef.showModal();
    dialogRef.scrollTop = 0;
}

function closeDialog(dialogId) {
    let dialogRef = document.getElementById(dialogId);
    dialogRef.close();
}

