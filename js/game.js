let canvas;
let world;
let keyboard = new Keyboard();
let gameContainer = document.getElementById('game-container');
let intervalIds = [];
let isMuted = false;

const MUTE_STORAGE_KEY = 'elPolloLocoMuted';
const BG_MUSIC = new Audio('audio/background.mp3');
const SOUNDS = {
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
const KEY_MAP = {
    ArrowRight: 'RIGHT',
    ArrowLeft: 'LEFT',
    ArrowUp: 'UP',
    ArrowDown: 'DOWN',
    ' ': 'SPACE',
    g: 'G'
};

BG_MUSIC.loop = true;
BG_MUSIC.volume = 0.2;
SOUNDS.jump.volume = 0.4;
SOUNDS.coin.volume = 0.5;

/**
- Registers an interval ID so it can be cleared when stopping the world.
- @param {Function} fn - Callback executed on each interval tick.
- @param {number} time - Interval delay in milliseconds.
- @returns {number} Created interval identifier.
 */
function setStoppableInterval(fn, time) {
    let id = setInterval(fn, time);
    intervalIds.push(id);
    return id;
}

/**
- Clears all active tracked intervals and resets the tracking list.
 */
function clearAllIntervals() {
    intervalIds.forEach((id) => clearInterval(id));
    intervalIds = [];
}

/**
- Resets all keyboard input flags to false.
 */
function resetKeyboard() {
    keyboard.LEFT = false;
    keyboard.RIGHT = false;
    keyboard.UP = false;
    keyboard.DOWN = false;
    keyboard.SPACE = false;
    keyboard.G = false;
}

/**
- Stops active game loops, resets input states, and disposes the current world.
 */
function stopWorld() {
    clearAllIntervals();
    resetKeyboard();
    if (world) {
        world.stop();
        world = null;
    }
}

/**
- Initializes DOM references, mute state, touch controls, and the start screen.
 */
function init() {
    canvas = document.getElementById('canvas');
    if (!gameContainer) {
        gameContainer = document.getElementById('game-container');
    }
    loadMuteState();
    bindTouchButtons();
    setTouchControlsVisible(false);
    showScreen('start');
}

/**
- Starts a new game session, resets the world, and begins background music.
 */
function startGame() {
    stopWorld();
    document.getElementById('game-screen').classList.add('d-none');
    canvas.classList.remove('d-none');
    toggleStartFooterItems(false);
    setTouchControlsVisible(true);
    initLevel();
    world = new World(canvas, keyboard);
    startMusic();
}

/**
- Returns the background class and button label for a given screen state.
- @param {string} type - Screen type ('start', 'won', or 'lost').
- @returns {{bgClass: string, label: string}} Screen styling and button label.
 */
function getScreenConfig(type) {
    if (type === 'start') return { bgClass: 'bg-start', label: 'Start Game' };
    if (type === 'won') return { bgClass: 'bg-won', label: 'Play Again' };
    return { bgClass: 'bg-lost', label: 'Try Again' };
}

/**
- Displays the requested overlay screen and updates its background and label.
- @param {string} type - Screen type ('start', 'won', or 'lost').
 */
function showScreen(type) {
    let screen = document.getElementById('game-screen');
    let btn = document.getElementById('screen-btn');
    let config = getScreenConfig(type);
    canvas.classList.add('d-none');
    screen.classList.remove('d-none', 'bg-start', 'bg-won', 'bg-lost');
    screen.classList.add(config.bgClass);
    btn.innerHTML = config.label;
}

/**
- Toggles visibility of start footer links versus the in-game home button.
- @param {boolean} show - True to show start footer links, false to show the home button.
 */
function toggleStartFooterItems(show) {
    document.getElementById('imprint').classList.toggle('d-none', !show);
    document.getElementById('instruction').classList.toggle('d-none', !show);
    document.getElementById('home-btn').classList.toggle('d-none', show);
}

/**
- Stops the active game, plays the outcome sound, and shows the result screen.
- @param {string} status - Game outcome ('won' or 'lost').
 */
function showEndScreen(status) {
    stopWorld();
    stopMusic();
    setTouchControlsVisible(false);
    toggleStartFooterItems(true);
    if (status === 'won' || status === 'lost') playSound(SOUNDS[status]);
    showScreen(status);
}

/**
- Returns from an active game or end screen back to the start screen.
 */
function returnToStart() {
    stopWorld();
    stopMusic();
    setTouchControlsVisible(false);
    showScreen('start');
    toggleStartFooterItems(true);
}

/**
- Updates keyboard state flags for supported key press or release events.
- @param {KeyboardEvent} event - Triggered keyboard event.
- @param {boolean} isPressed - True on keydown, false on keyup.
 */
function updateKeyStateFromEvent(event, isPressed) {
    let keyName = KEY_MAP[event.key] || KEY_MAP[event.key.toLowerCase()];
    if (keyName) keyboard[keyName] = isPressed;
}

window.addEventListener('keydown', (event) => updateKeyStateFromEvent(event, true));
window.addEventListener('keyup', (event) => updateKeyStateFromEvent(event, false));

/**
- Requests fullscreen mode on the target container element across browser prefixes.
- @param {HTMLElement} elem - Container element to enter fullscreen.
 */
function requestContainerFullscreen(elem) {
    let requestFn = elem.requestFullscreen || elem.webkitRequestFullscreen || elem.msRequestFullscreen;
    if (requestFn) requestFn.call(elem);
}

/**
- Exits fullscreen mode across browser prefixes if available.
 */
function exitContainerFullscreen() {
    let exitFn = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
    if (exitFn) exitFn.call(document);
}

/**
- Toggles fullscreen state for the game container.
 */
function toggleFullscreen() {
    let elem = document.getElementById('game-container');
    if (!document.fullscreenElement) requestContainerFullscreen(elem);
    else exitContainerFullscreen();
}

document.addEventListener('fullscreenchange', () => {
    let btn = document.getElementById('fullscreen-btn');
    if (btn) btn.innerHTML = document.fullscreenElement ? '🗗' : '⛶';
});

if (gameContainer) {
    gameContainer.addEventListener('click', (event) => {
        if (event.target.id === 'imprint') openDialog('imprint-dialog');
        else if (event.target.id === 'instruction') openDialog('instruction-dialog');
    });
}

/**
- Opens a modal dialog by ID and resets its scroll position.
- @param {string} dialogId - ID of the `<dialog>` element to open.
 */
function openDialog(dialogId) {
    let dialogRef = document.getElementById(dialogId);
    if (!dialogRef) return;
    dialogRef.showModal();
    dialogRef.scrollTop = 0;
}

/**
- Closes a modal dialog by ID if it exists.
- @param {string} dialogId - ID of the `<dialog>` element to close.
 */
function closeDialog(dialogId) {
    let dialogRef = document.getElementById(dialogId);
    if (dialogRef) dialogRef.close();
}

/**
- Sets a specific keyboard flag while optionally preventing default browser behavior.
- @param {string} keyName - Property name on `keyboard`.
- @param {boolean} state - Target boolean state for the key.
- @param {Event} [event] - Optional DOM input event.
 */
function setKeyState(keyName, state, event) {
    if (event) event.preventDefault();
    keyboard[keyName] = state;
}

/**
- Attaches touch, mouse, and context-menu listeners to an on-screen control button.
- @param {HTMLElement} btn - Button element to bind.
- @param {string} keyName - Keyboard flag controlled by the button.
 */
function attachButtonEvents(btn, keyName) {
    btn.addEventListener('touchstart', (e) => setKeyState(keyName, true, e), { passive: false });
    btn.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
    btn.addEventListener('touchend', (e) => setKeyState(keyName, false, e), { passive: false });
    btn.addEventListener('touchcancel', () => setKeyState(keyName, false));
    btn.addEventListener('mousedown', (e) => setKeyState(keyName, true, e));
    btn.addEventListener('mouseup', (e) => setKeyState(keyName, false, e));
    btn.addEventListener('mouseleave', () => setKeyState(keyName, false));
    btn.addEventListener('contextmenu', (e) => e.preventDefault());
    btn.addEventListener('selectstart', (e) => e.preventDefault());
}

/**
- Binds touch and mouse controls to a button element by ID if present.
- @param {string} id - DOM element ID of the control button.
- @param {string} keyName - Keyboard flag controlled by the button.
 */
function bindTouchButton(id, keyName) {
    const BTN = document.getElementById(id);
    if (BTN) attachButtonEvents(BTN, keyName);
}

/**
- Binds all on-screen touch control buttons for movement, jumping, and throwing.
 */
function bindTouchButtons() {
    bindTouchButton('btn-left', 'LEFT');
    bindTouchButton('btn-right', 'RIGHT');
    bindTouchButton('btn-jump', 'SPACE');
    bindTouchButton('btn-throw', 'G');
}

/**
- Shows or hides the on-screen touch controls container.
- @param {boolean} visible - True to display touch controls, false to hide them.
 */
function setTouchControlsVisible(visible) {
    const TOUCH_CONTROLS = document.getElementById('touch-controls');
    if (TOUCH_CONTROLS) TOUCH_CONTROLS.classList.toggle('d-none', !visible);
}

/**
- Plays a sound effect from the start if audio is not muted.
- @param {HTMLAudioElement} sound - Audio instance to play.
 */
function playSound(sound) {
    if (isMuted || !sound) return;
    sound.currentTime = 0;
    sound.play().catch(() => { });
}

/**
- Starts looping background music from the beginning if not muted.
 */
function startMusic() {
    if (isMuted) return;
    BG_MUSIC.currentTime = 0;
    BG_MUSIC.play().catch(() => { });
}

/**
- Pauses background music and resets its playback position.
 */
function stopMusic() {
    BG_MUSIC.pause();
    BG_MUSIC.currentTime = 0;
}

/**
- Pauses or resumes audio playback according to the current mute state.
 */
function applyMuteAudioState() {
    if (isMuted) {
        BG_MUSIC.pause();
        Object.values(SOUNDS).forEach((sound) => { sound.pause(); sound.currentTime = 0; });
    } else if (world && !world.isStopped) {
        BG_MUSIC.play().catch(() => { });
    }
}

/**
- Loads the persisted mute setting from local storage and syncs the UI button.
 */
function loadMuteState() {
    let savedMute = localStorage.getItem(MUTE_STORAGE_KEY);
    isMuted = savedMute === 'true';
    updateMuteButton();
    applyMuteAudioState();
}

/**
- Saves the current mute state to local storage.
 */
function saveMuteState() {
    localStorage.setItem(MUTE_STORAGE_KEY, String(isMuted));
}

/**
- Toggles global audio mute state, persists it, updates the button icon, and applies audio changes.
 */
function toggleMute() {
    isMuted = !isMuted;
    saveMuteState();
    updateMuteButton();
    applyMuteAudioState();
}

/**
- Updates the mute button icon to reflect the current mute state.
 */
function updateMuteButton() {
    let btn = document.getElementById('mute-btn');
    if (btn) btn.innerHTML = isMuted ? '🔇' : '🔊';
}