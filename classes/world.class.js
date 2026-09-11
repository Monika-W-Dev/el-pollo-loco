class World {

    character = new Character();
    level = level1;
    ctx;
    canvas;
    keyboard;
    camera_x = 0;
    statusBar = new Statusbar();
    bottle = [];
    coins = [];
    throwableObjects = [];
    maxItems = 5;
    bossReached = false;
    canThrow = true; 

    constructor(canvas, keyboard) {
        this.ctx = canvas.getContext("2d");
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.draw();
        this.setWorld();
        this.initBackground(10);
        this.run();
    }

    setWorld() {
        this.character.world = this;
    }

    //#region Game run()
    run() {
        setInterval(() => {
            this.checkCollisions();
            this.checkThrowObjects();
            this.checkEndbossReached();
        }, 1000 / 25);
    }

    checkCollisions() {
        this.level.enemies.forEach((enemy) => {
            if (enemy.isDead()) return;

            if (this.character.isCollidingFromAbove(enemy)) {
                this.character.bounce();
                enemy.kill();

                setTimeout(() => {
                    let i = this.level.enemies.indexOf(enemy);
                    if (i !== -1) this.level.enemies.splice(i, 1);
                }, 1000);

                return;
            }

            if (this.character.isColliding(enemy) && !this.character.isDead()) {
                this.character.hit();
                this.statusBar.setPercentage(this.character.energy);
            }
        });
        // this.level.enemies.forEach((enemy) => {
        //     if (enemy.isDead()) {
        //         return;
        //     }
        //     if (this.character.isCollidingFromAbove(enemy)) {
        //         this.character.bounce();
        //         enemy.kill();
        //         // let i = this.level.enemies.indexOf(enemy);
        //         // this.level.enemies[i].killed();
        //         setTimeout(() => {
        //             let i = this.level.enemies.indexOf(enemy);
        //             if (i !== -1) {
        //                 this.level.enemies.splice(i, 1);
        //             }
        //         }, 1000);
        //     } else if (this.character.isColliding(enemy) && this.character.energy > 0) {
        //         this.character.hit();
        //         this.statusBar.setPercentage(this.character.energy);
        //         console.log(this.character.energy);
        //     }
        // });
        this.level.coins.forEach((coin, index) => {
            if (this.character.isColliding(coin)) {
                this.collectItem(coin, this.level.coins, index, this.coins);
            }
        });

        // Kollision mit Flaschen prüfen
        this.level.bottles.forEach((bottle, index) => {
            if (this.character.isColliding(bottle)) {
                this.collectItem(bottle, this.level.bottles, index, this.bottle);
            }
        });
    }

    checkThrowObjects() {
        if (this.keyboard.G && this.character.energy > 0 && this.bottle.length > 0 && this.canThrow) {
            let throwable = new ThrowableObject(this.character.x + 40, this.character.y + 80);
            this.throwableObjects.push(throwable);
            this.bottle.pop();
            this.canThrow = false;
            setTimeout(() => {
                this.canThrow = true;
            }, 800);
        }
    }

    collectItem(item, mapArray, index, inventoryArray) {
        // Nur einsammeln, wenn weniger als 5 Items im Inventar sind
        if (inventoryArray.length < this.maxItems) {
            inventoryArray.push(item);   // Ins Inventar packen
            mapArray.splice(index, 1);   // Aus der Welt entfernen
        }
    }

    checkEndbossReached() {
        if (this.character.x >= 1800) {
            this.level.clouds.forEach(cloud => cloud.bossReached = true);
        }
    }

    //#endregion

    gameOver() {
        if (this.character.energy <= 0) {
            this.character.isDead = true;
            console.log('Game Over');
        }
    }

    //#region DRAW Objects
  draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    let cameraX = Math.round(this.camera_x); // Lokale Variable erstellen

    this.ctx.translate(cameraX, 0); // Korrekt: nutze cameraX ohne "this."
    this.addObjectsToMap(this.level.backgroundObjects);

    this.drawClouds();

    this.ctx.translate(-cameraX, 0); // Korrekt
    this.addToMap(this.statusBar);
    this.ctx.translate(cameraX, 0);  // Korrekt

    this.addObjectsToMap(this.level.bottles);
    this.addObjectsToMap(this.level.coins);
    this.addObjectsToMap(this.throwableObjects);

    this.addObjectsToMap(this.level.enemies);

    this.addToMap(this.character);

    this.ctx.translate(-cameraX, 0); // Korrekt

    requestAnimationFrame(() => this.draw());
}

    addObjectsToMap(objects) {
        objects.forEach(object => {
            this.addToMap(object);
        });
    }

    addToMap(mo) {
        if (mo.otherDirection) {
            this.flipImage(mo);
        }

        mo.draw(this.ctx);
        mo.drawFrame(this.ctx);

        if (mo.otherDirection) {
            this.flipImageReverse(mo);
        }
    }

    flipImage(mo) {
        this.ctx.save();
        this.ctx.translate(mo.width, 0);
        this.ctx.scale(-1, 1);
        mo.x = mo.x * -1;
    }

    flipImageReverse(mo) {
        mo.x = mo.x * -1;
        this.ctx.restore();
    }


    drawClouds(cloud) {
        this.level.clouds.forEach(cloud => {
            this.ctx.filter = `brightness(${cloud.brightness}%)`;
            this.addToMap(cloud);
            this.ctx.filter = 'none'; // Wichtig: Filter für nächste Objekte zurücksetzen!
        });
    }


    initBackground(numSegments) {
        const width = 719; // Breite eines einzelnen Hintergrund-Abschnitts
        const height = 480;
        const drawWidth = width + 1;

        for (let i = -1; i < numSegments; i++) {
            let x = i * width;
            let imgIndex = (Math.abs(i) % 2 === 0) ? 1 : 2;

            this.level.backgroundObjects.push(
                new BackgroundObjects('img/5_background/layers/air.png', x, 0, drawWidth, height)
            );
            this.level.backgroundObjects.push(
                new BackgroundObjects(`img/5_background/layers/3_third_layer/${imgIndex}.png`, x, 0, drawWidth, height),
                new BackgroundObjects(`img/5_background/layers/2_second_layer/${imgIndex}.png`, x, 0, drawWidth, height),
                new BackgroundObjects(`img/5_background/layers/1_first_layer/${imgIndex}.png`, x, 0, drawWidth, height)
            );
        }
    }
    //#endregion
}