let canvas;
let world;
let keyboard = new Keyboard();
let gameContainer = document.getElementById('game-container')

function init() {
    document.getElementById('won-screen').style.display = 'none';
    document.getElementById('lost-screen').style.display = 'none';
    console.log("Seite geladen. Warte auf Start...");
}

function startGame() {
    // 1. Startbildschirm ausblenden, Canvas einblenden
    document.getElementById('start-screen').style.display = 'none';
    
    document.getElementById(`won-screen`).style.display = 'none';
    document.getElementById(`lost-screen`).style.display = 'none';
    document.getElementById('canvas').style.display = 'block';
    // 2. Footer-Buttons umschalten
    document.getElementById('imprint').style.display = 'none';
    document.getElementById('instruction').style.display = 'none';
    document.getElementById('home-btn').style.display = 'block';

    // 3. WICHTIG: Level initialisieren und die Spielwelt starten!
    initLevel(); // Erstellt das Level mit allen Objekten

    let canvas = document.getElementById('canvas');
    world = new World(canvas, keyboard); // Startet die Grafik-Engine & Spiel-Loop
}

function returnToStart() {
    // 1. Spiel abbrechen / Timer stoppen (je nachdem wie dein Code aufgebaut ist, z.B. clearIntervals)
    // clearAllIntervals(); // Falls du sowas nutzt

    // 2. Canvas verstecken
    document.getElementById('canvas').style.display = 'none';
    document.getElementById(`won-screen`).style.display = 'none';
    document.getElementById(`lost-screen`).style.display = 'none';
    // 3. Startbildschirm wieder einblenden
    document.getElementById('start-screen').style.display = 'flex';

    // 4. Footer-Elemente zurücksetzen
    document.getElementById('imprint').style.display = 'block';
    document.getElementById('instruction').style.display = 'block';
    document.getElementById('home-btn').style.display = 'none';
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

function toggleFullscreen() {
    let elem = document.getElementById("game-container");

    if (!document.fullscreenElement) {
        // In den Vollbildmodus wechseln (mit Fallbacks für verschiedene Browser)
        if (elem.requestFullscreen) {
            elem.requestFullscreen();
        } else if (elem.webkitRequestFullscreen) { /* Safari */
            elem.webkitRequestFullscreen();
        } else if (elem.msRequestFullscreen) { /* IE11 */
            elem.msRequestFullscreen();
        }
    } else {
        // Aus dem Vollbildmodus herauswechseln
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) { /* Safari */
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) { /* IE11 */
            document.msExitFullscreen();
        }
    }
}


document.addEventListener("fullscreenchange", () => {
    let btn = document.getElementById("fullscreen-btn");

    if (document.fullscreenElement) {
        // Wenn im Vollbild: Symbol zum Verkleinern anzeigen
        btn.innerHTML = "🗗";
    } else {
        // Wenn normal: Symbol für Vollbild anzeigen
        btn.innerHTML = "⛶";
    }
});

gameContainer.addEventListener('click', (event) => {
    if (event.target.id === 'imprint') {
        openDialog('imprint-dialog');
    } else if (event.target.id === 'instruction') {
        openDialog('instruction-dialog');
    }
});

function openDialog(dialogId) {
    let dialogRef = document.getElementById(dialogId);
    dialogRef.showModal();
    dialogRef.scrollTop = 0;
}

function closeDialog(dialogId) {
    let dialogRef = document.getElementById(dialogId);
    dialogRef.close();
}

function preventCloseDialogOnDialog(event) {
    event.stopPropagation();
}

function showEndScreen(status) {
    document.getElementById('canvas').style.display = 'none';
    document.getElementById(`${status}-screen`).style.display = 'flex';

}