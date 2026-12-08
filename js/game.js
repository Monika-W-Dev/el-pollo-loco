let canvas;
let world;
let keyboard = new Keyboard();
let gameContainer = document.getElementById('game-container');
let intervalIds = [];

const bgMusic = new Audio('audio/background.mp3');
const sounds = {
    jump: new Audio('audio/jump.mp3'),
    coin: new Audio('audio/coin.mp3'),
    bottle: new Audio('audio/bottle.mp3'),
    chicken: new Audio('audio/chicken.mp3'),
    endbossReached: new Audio('audio/endboss_reached.mp3'),
    hurt: new Audio('audio/hurt.mp3'),
    splash: new Audio('audio/splash.mp3'),
    won: new Audio('audio/won.mp3'),
    lost: new Audio('audio/lost.mp3')
};

bgMusic.loop = true;
bgMusic.volume = 0.2;
sounds.jump.volume = 0.4;
sounds.coin.volume = 0.5;

let isMuted = false;

function setStoppableInterval(fn, time) {
    let id = setInterval(fn, time);
    intervalIds.push(id);
    return id;
}

function clearAllIntervals() {
    intervalIds.forEach((id) => clearInterval(id));
    intervalIds = [];
}

function resetKeyboard() {
    keyboard.LEFT = false;
    keyboard.RIGHT = false;
    keyboard.UP = false;
    keyboard.DOWN = false;
    keyboard.SPACE = false;
    keyboard.G = false;
}

function stopWorld() {
    clearAllIntervals();
    resetKeyboard();
    if (world) {
        world.stop();
        world = null;
    }
}

function init() {
    canvas = document.getElementById('canvas');
    if (!gameContainer) {
        gameContainer = document.getElementById('game-container');
    }
    bindTouchButtons();
    setTouchControlsVisible(false);
    showScreen('start');
}

function startGame() {
    stopWorld();

    document.getElementById('game-screen').classList.add('d-none');
    canvas.classList.remove('d-none');

    document.getElementById('imprint').classList.add('d-none');
    document.getElementById('instruction').classList.add('d-none');
    document.getElementById('home-btn').classList.remove('d-none');
    setTouchControlsVisible(true);

    initLevel();
    world = new World(canvas, keyboard);
    startMusic();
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
    stopWorld();
    stopMusic();
    setTouchControlsVisible(false);

    document.getElementById('imprint').classList.remove('d-none');
    document.getElementById('instruction').classList.remove('d-none');
    document.getElementById('home-btn').classList.add('d-none');

    if (status === 'won') {
        playSound(sounds.won);
    } else if (status === 'lost') {
        playSound(sounds.lost);
    }

    showScreen(status);
}

function returnToStart() {
    stopWorld();
    stopMusic();
    setTouchControlsVisible(false);
    showScreen('start');

    document.getElementById('imprint').classList.remove('d-none');
    document.getElementById('instruction').classList.remove('d-none');
    document.getElementById('home-btn').classList.add('d-none');
}

window.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
        keyboard.RIGHT = true;
    }
    if (event.key === "ArrowLeft") {
        keyboard.LEFT = true;
    }
    if (event.key === "ArrowUp") {
        keyboard.UP = true;
    }
    if (event.key === "ArrowDown") {
        keyboard.DOWN = true;
    }
    if (event.key === " ") {
        keyboard.SPACE = true;
    }
    if (event.key.toLowerCase() === "g") {
        keyboard.G = true;
    }
});

window.addEventListener("keyup", (event) => {
    if (event.key === "ArrowRight") {
        keyboard.RIGHT = false;
    }
    if (event.key === "ArrowLeft") {
        keyboard.LEFT = false;
    }
    if (event.key === "ArrowUp") {
        keyboard.UP = false;
    }
    if (event.key === "ArrowDown") {
        keyboard.DOWN = false;
    }
    if (event.key === " ") {
        keyboard.SPACE = false;
    }
    if (event.key.toLowerCase() === "g") {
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
    if (!btn) return;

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
    if (!dialogRef) return;
    dialogRef.showModal();
    dialogRef.scrollTop = 0;
}

function closeDialog(dialogId) {
    let dialogRef = document.getElementById(dialogId);
    if (!dialogRef) return;
    dialogRef.close();
}

function bindTouchButton(id, keyName) {
    const btn = document.getElementById(id);
    if (!btn) return;

    const setKey = (state, e) => {
        if (e) e.preventDefault();
        keyboard[keyName] = state;
    };

    btn.addEventListener('touchstart', (e) => setKey(true, e), { passive: false });
    btn.addEventListener('touchend', (e) => setKey(false, e), { passive: false });
    btn.addEventListener('touchcancel', () => { keyboard[keyName] = false; });

    btn.addEventListener('mousedown', (e) => setKey(true, e));
    btn.addEventListener('mouseup', (e) => setKey(false, e));
    btn.addEventListener('mouseleave', () => { keyboard[keyName] = false; });
}

function bindTouchButtons() {
    bindTouchButton('btn-left', 'LEFT');
    bindTouchButton('btn-right', 'RIGHT');
    bindTouchButton('btn-jump', 'SPACE');
    bindTouchButton('btn-throw', 'G');
}

function setTouchControlsVisible(visible) {
    const touchControls = document.getElementById('touch-controls');
    if (!touchControls) return;
    touchControls.classList.toggle('d-none', !visible);
}

//#region Sound
function playSound(sound) {
    if (isMuted || !sound) return;
    sound.currentTime = 0;
    sound.play().catch(() => { });
}

function startMusic() {
    if (isMuted) return;
    bgMusic.currentTime = 0;
    bgMusic.play().catch(() => { });
}

function stopMusic() {
    bgMusic.pause();
    bgMusic.currentTime = 0;
}

function toggleMute() {
    isMuted = !isMuted;
    updateMuteButton();

    if (isMuted) {
        bgMusic.pause();
        Object.values(sounds).forEach((sound) => {
            sound.pause();
            sound.currentTime = 0;
        });
    } else if (world && !world.isStopped) {
        bgMusic.play().catch(() => { });
    }
}

function updateMuteButton() {
    let btn = document.getElementById('mute-btn');
    if (!btn) return;
    btn.innerHTML = isMuted ? '🔇' : '🔊';
}
//#endregion