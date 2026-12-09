class World {
    character = new Character();
    level = level1;
    ctx;
    canvas;
    keyboard;
    camera_x = 0;
    statusBarHealth = new Statusbar(Statusbar.IMAGES_HEALTH, 20, 0, 100);
    statusBarCoins = new Statusbar(Statusbar.IMAGES_COINS, 20, 48, 0);
    statusBarBottles = new Statusbar(Statusbar.IMAGES_BOTTLES, 20, 96, 0);
    statusBarEndboss = new Statusbar(Statusbar.IMAGES_ENDBOSS, 500, 12, 100);
    bottle = [];
    coins = [];
    throwableObjects = [];
    maxItems = 5;
    endboss;
    canThrow = true;
    animationFrameId = null;
    isStopped = false;
    reachedEndboss = false;

    /**
     * Creates the game world, initializes rendering and level entities, and starts the game loops.
     * @param {HTMLCanvasElement} canvas - Target canvas element for rendering.
     * @param {Keyboard} keyboard - Keyboard input state object.
     */
    constructor(canvas, keyboard) {
        this.ctx = canvas.getContext("2d");
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.endboss = this.level.enemies.find(e => e instanceof Endboss);
        this.draw();
        this.setWorld();
        this.initBackground(10);
        this.run();
    }

    /**
     * Links the world instance to the main character.
     */
    setWorld() {
        this.character.world = this;
    }

    /**
     * Starts the main game logic interval loop.
     */
    run() {
        setStoppableInterval(() => {
            this.checkCollisions();
            this.checkThrowObjects();
            this.checkEndbossReached();
            this.gameOver();
        }, 1000 / 25);
    }

    /**
     * Runs all collision and item pickup checks for the current tick.
     */
    checkCollisions() {
        this.checkEnemyCollisions();
        this.checkCoinCollisions();
        this.checkBottleCollisions();
        this.checkThrowableCollisions();
        this.checkEndbossCharacterCollision();
    }

    /**
     * Checks collisions between the character and active enemies.
     */
    checkEnemyCollisions() {
        this.level.enemies.forEach((enemy) => {
            if (enemy.isDead()) return;
            if (!(enemy instanceof Endboss) && this.handleAboveCollision(enemy)) {
                return;
            }
            this.handleNormalEnemyCollision(enemy);
        });
    }

    /**
     * Handles stomping an enemy from above and removes it after a short delay.
     * @param {MoveableObject} enemy - Enemy hit from above.
     * @returns {boolean} True if an above-collision occurred.
     */
    handleAboveCollision(enemy) {
        if (this.character.isCollidingFromAbove(enemy)) {
            this.character.bounce();
            enemy.kill();
            setTimeout(() => {
                let i = this.level.enemies.indexOf(enemy);
                if (i !== -1) this.level.enemies.splice(i, 1);
            }, 1000);
            return true;
        }
        return false;
    }

    /**
     * Applies damage to the character on a side or body collision with an enemy.
     * @param {MoveableObject} enemy - Colliding enemy instance.
     */
    handleNormalEnemyCollision(enemy) {
        if (this.character.isColliding(enemy) && !this.character.isDead()) {
            this.character.hit();
            this.statusBarHealth.setPercentage(this.character.energy);
        }
    }

    /**
     * Checks and processes collisions between the character and collectible coins.
     */
    checkCoinCollisions() {
        this.level.coins.forEach((coin, index) => {
            if (this.character.isColliding(coin)) {
                let before = this.coins.length;
                this.collectItem(coin, this.level.coins, index, this.coins);
                if (this.coins.length > before) {
                    playSound(SOUNDS.coin);
                    let percentage = (this.coins.length / this.maxItems) * 100;
                    this.statusBarCoins.setPercentage(percentage);
                }
            }
        });
    }

    /**
     * Checks and processes collisions between the character and collectible bottles.
     */
    checkBottleCollisions() {
        this.level.bottles.forEach((bottle, index) => {
            if (this.character.isColliding(bottle)) {
                let before = this.bottle.length;
                this.collectItem(bottle, this.level.bottles, index, this.bottle);
                if (this.bottle.length > before) {
                    playSound(SOUNDS.bottle);
                    let percentage = (this.bottle.length / this.maxItems) * 100;
                    this.statusBarBottles.setPercentage(percentage);
                }
            }
        });
    }

    /**
     * Checks collisions of thrown bottles and splashes bottles that hit the ground.
     */
    checkThrowableCollisions() {
        this.throwableObjects.forEach((bottle) => {
            this.checkBottleEndbossCollision(bottle);
            this.checkBottleNormalEnemyCollision(bottle);
            if (bottle.y > 360 && !bottle.isSplash) {
                this.splashBottle(bottle);
            }
        });
    }

    /**
     * Triggers splash state, sound, and delayed removal for a bottle.
     * @param {ThrowableObject} bottle - Bottle to splash and remove.
     */
    splashBottle(bottle) {
        bottle.isSplash = true;
        bottle.speedY = 0;
        playSound(SOUNDS.splash);
        setTimeout(() => {
            let index = this.throwableObjects.indexOf(bottle);
            if (index !== -1) this.throwableObjects.splice(index, 1);
        }, 300);
    }

    /**
     * Handles a thrown bottle hitting the endboss and updates the boss health bar.
     * @param {ThrowableObject} bottle - Thrown bottle instance.
     */
    checkBottleEndbossCollision(bottle) {
        if (this.endboss && this.endboss.isColliding(bottle) && !this.endboss.isDead() && !this.endboss.isHurt() && !bottle.isSplash) {
            this.endboss.hit();
            this.statusBarEndboss.setPercentage(this.endboss.energy);
            playSound(SOUNDS.chicken);
            this.splashBottle(bottle);
        }
    }

    /**
     * Applies direct contact damage when the character collides with the endboss.
     */
    checkEndbossCharacterCollision() {
        if (this.endboss && this.character.isColliding(this.endboss) && !this.character.isDead() && !this.endboss.isDead()) {
            this.character.hitByBoss();
            this.statusBarHealth.setPercentage(this.character.energy);
        }
    }

    /**
     * Defeats normal enemies hit by a thrown bottle and splashes the bottle.
     * @param {ThrowableObject} bottle - Thrown bottle instance.
     */
    checkBottleNormalEnemyCollision(bottle) {
        this.level.enemies.forEach((enemy) => {
            if (enemy instanceof Endboss) return;
            if (enemy.isColliding(bottle) && !enemy.isDead() && !bottle.isSplash) {
                enemy.kill();
                this.splashBottle(bottle);
            }
        });
    }

    /**
     * Activates the endboss and darkens clouds once the character reaches the boss zone.
     */
    checkEndbossReached() {
        if (!this.endboss) {
            this.endboss = this.level.enemies.find(e => e instanceof Endboss);
        }
        if (!this.endboss) return;
        if (this.character.x >= 1800 && !this.reachedEndboss) {
            this.endboss.bossState = 'entering';
            this.reachedEndboss = true;
            this.level.clouds.forEach(cloud => cloud.bossReached = true);
            playSound(SOUNDS.endbossReached);
        }
    }

    /**
     * Spawns a new throwable bottle when the throw key is pressed and cooldown allows.
     */
    checkThrowObjects() {
        if (this.keyboard.G && this.character.energy > 0 && this.bottle.length > 0 && this.canThrow) {
            let bottleX = this.character.otherDirection ? this.character.x - 20 : this.character.x + 40;
            let throwable = new ThrowableObject(bottleX, this.character.y + 80, this.character.otherDirection);
            this.throwableObjects.push(throwable);
            this.bottle.pop();
            let percentage = (this.bottle.length / this.maxItems) * 100;
            this.statusBarBottles.setPercentage(percentage);
            this.canThrow = false;
            setTimeout(() => { this.canThrow = true; }, 800);
        }
    }

    /**
     * Moves a world item into the player inventory up to `maxItems`.
     * @param {DrawableObject} item - Collectible item instance.
     * @param {DrawableObject[]} mapArray - Source array in the level.
     * @param {number} index - Item index within `mapArray`.
     * @param {DrawableObject[]} inventoryArray - Target inventory array.
     */
    collectItem(item, mapArray, index, inventoryArray) {
        if (inventoryArray.length < this.maxItems) {
            inventoryArray.push(item);
            mapArray.splice(index, 1);
        }
    }

    /**
     * Checks win and loss conditions and triggers the end screen once.
     */
    gameOver() {
        if (this.isStopped) return;
        if (this.character.isDead()) {
            playSound(SOUNDS.lost);
            showEndScreen('lost');
        } else if (this.endboss && this.endboss.isDead()) {
            playSound(SOUNDS.won);
            showEndScreen('won');
        }
    }

    /**
     * Renders the world layers, HUD status bars, and active entities on the canvas.
     */
    draw() {
        if (this.isStopped) return;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        let cameraX = Math.round(this.camera_x);
        this.ctx.translate(cameraX, 0);
        this.addObjectsToMap(this.level.backgroundObjects);
        this.drawClouds();
        this.drawStatusBars(cameraX);
        this.addObjectsToMap(this.level.enemies);
        this.addObjectsToMap(this.level.bottles);
        this.addObjectsToMap(this.level.coins);
        this.addObjectsToMap(this.throwableObjects);
        this.addToMap(this.character);
        this.ctx.translate(-cameraX, 0);
        this.animationFrameId = requestAnimationFrame(() => this.draw());
    }

    /**
     * Draws fixed HUD status bars while temporarily resetting camera translation.
     * @param {number} cameraX - Current rounded horizontal camera offset.
     */
    drawStatusBars(cameraX) {
        this.ctx.translate(-cameraX, 0);
        this.addToMap(this.statusBarHealth);
        this.addToMap(this.statusBarCoins);
        this.addToMap(this.statusBarBottles);
        if (this.endboss && this.endboss.bossState !== 'waiting') {
            this.addToMap(this.statusBarEndboss);
        }
        this.ctx.translate(cameraX, 0);
    }

    /**
     * Stops rendering and cancels the active animation frame.
     */
    stop() {
        this.isStopped = true;
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
        }
    }

    /**
     * Draws an array of drawable objects onto the canvas.
     * @param {DrawableObject[]} objects - Objects to render.
     */
    addObjectsToMap(objects) {
        objects.forEach((object) => {
            this.addToMap(object);
        });
    }

    /**
     * Draws a single object, flipping it horizontally when facing left.
     * @param {DrawableObject} mo - Object to render.
     */
    addToMap(mo) {
        if (mo.otherDirection) {
            this.flipImage(mo);
        }
        mo.draw(this.ctx);
        if (mo.otherDirection) {
            this.flipImageReverse(mo);
        }
    }

    /**
     * Flips the canvas horizontally around the object's width for left-facing sprites.
     * @param {DrawableObject} mo - Object being flipped.
     */
    flipImage(mo) {
        this.ctx.save();
        this.ctx.translate(mo.width, 0);
        this.ctx.scale(-1, 1);
        mo.x = mo.x * -1;
    }

    /**
     * Restores the canvas state and un-flips the object's x coordinate.
     * @param {DrawableObject} mo - Object being restored.
     */
    flipImageReverse(mo) {
        mo.x = mo.x * -1;
        this.ctx.restore();
    }

    /**
     * Renders clouds with their individual brightness filter applied.
     */
    drawClouds() {
        this.level.clouds.forEach((cloud) => {
            this.ctx.filter = `brightness(${cloud.brightness}%)`;
            this.addToMap(cloud);
            this.ctx.filter = 'none';
        });
    }

    /**
     * Populates background layer segments across the level width.
     * @param {number} numSegments - Number of background segments to generate.
     */
    initBackground(numSegments) {
        const SEGMENT_WIDTH = 719;
        const SEGMENT_HEIGHT = 480;
        const DRAW_WIDTH = SEGMENT_WIDTH + 1;
        for (let i = -1; i < numSegments; i++) {
            this.addBackgroundSegment(i, SEGMENT_WIDTH, SEGMENT_HEIGHT, DRAW_WIDTH);
        }
    }

    /**
     * Appends one parallax background set for a given segment index.
     * @param {number} index - Segment index used for position and image alternation.
     * @param {number} width - Base width of a single segment.
     * @param {number} height - Height of a background layer.
     * @param {number} drawWidth - Overlapping draw width to prevent seams.
     */
    addBackgroundSegment(index, width, height, drawWidth) {
        let x = index * width;
        let imgIndex = (Math.abs(index) % 2 === 0) ? 1 : 2;
        this.level.backgroundObjects.push(
            new BackgroundObjects('img/5_background/layers/air.png', x, 0, drawWidth, height),
            new BackgroundObjects(`img/5_background/layers/3_third_layer/${imgIndex}.png`, x, 0, drawWidth, height),
            new BackgroundObjects(`img/5_background/layers/2_second_layer/${imgIndex}.png`, x, 0, drawWidth, height),
            new BackgroundObjects(`img/5_background/layers/1_first_layer/${imgIndex}.png`, x, 0, drawWidth, height)
        );
    }
}