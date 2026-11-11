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
    // bossReached = false;
    canThrow = true;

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

    setWorld() {
        this.character.world = this;
    }

    //#region Game run()
    run() {
        setInterval(() => {
            this.checkCollisions();
            this.checkThrowObjects();
            this.checkEndbossReached();
            this.gameOver();
        }, 1000 / 25);
    }

    checkCollisions() {
        this.checkEnemyCollisions();
        this.checkCoinCollisions();
        this.checkBottleCollisions();
        this.checkThrowableCollisions();
        this.checkEndbossCharacterCollision();
    }

    checkEnemyCollisions() {
        this.level.enemies.forEach((enemy) => {
            if (enemy.isDead()) return;
            if (!(enemy instanceof Endboss)) {
                if (this.handleAboveCollision(enemy)) return;
            }

            this.handleNormalEnemyCollision(enemy);
        });
    }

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

    handleNormalEnemyCollision(enemy) {
        if (this.character.isColliding(enemy) && !this.character.isDead()) {
            this.character.hit();
            this.statusBarHealth.setPercentage(this.character.energy);
        }
    }

    checkCoinCollisions() {
        this.level.coins.forEach((coin, index) => {
            if (this.character.isColliding(coin)) {
                let before = this.coins.length;
                this.collectItem(coin, this.level.coins, index, this.coins);
                if (this.coins.length > before) {
                    let p = (this.coins.length / this.maxItems) * 100;
                    this.statusBarCoins.setPercentage(p);
                }
            }
        });
    }

    checkBottleCollisions() {
        this.level.bottles.forEach((bottle, index) => {
            if (this.character.isColliding(bottle)) {
                let before = this.bottle.length;
                this.collectItem(bottle, this.level.bottles, index, this.bottle);
                if (this.bottle.length > before) {
                    let p = (this.bottle.length / this.maxItems) * 100;
                    this.statusBarBottles.setPercentage(p);
                }
            }
        });
    }

    checkThrowableCollisions() {
        this.throwableObjects.forEach((bottle, bIndex) => {
            this.checkBottleEndbossCollision(bottle, bIndex);
            this.checkBottleNormalEnemyCollision(bottle, bIndex);

            // Boden-Kollision (wenn sie den Boden bei y > 360 verfehlt hat)
            if (bottle.y > 360 && !bottle.isSplash) {
                bottle.isSplash = true;
                bottle.speedY = 0;

                setTimeout(() => {
                    let index = this.throwableObjects.indexOf(bottle);
                    if (index !== -1) {
                        this.throwableObjects.splice(index, 1);
                    }
                }, 300);
            }
        });
    }

    checkBottleEndbossCollision(bottle, bIndex) {
        // WICHTIG: Nur treffen, wenn er lebt, nicht hurt UND die Flasche nicht schon splasht!
        if (this.endboss && this.endboss.isColliding(bottle) && !this.endboss.isDead() && !this.endboss.isHurt() && !bottle.isSplash) {
            this.endboss.hit();
            this.statusBarEndboss.setPercentage(this.endboss.energy);

            // NEU: Auch beim Endboss-Treffer Splash auslösen
            bottle.isSplash = true;
            bottle.speedY = 0;

            setTimeout(() => {
                let index = this.throwableObjects.indexOf(bottle);
                if (index !== -1) {
                    this.throwableObjects.splice(index, 1);
                }
            }, 300);
        }
    }

    checkBottleNormalEnemyCollision(bottle, bIndex) {
        this.level.enemies.forEach((enemy) => {
            if (enemy instanceof Endboss) return;

            // NEU: Auch beim normalen Gegner-Treffer Splash auslösen (zusätzlich mit !bottle.isSplash)
            if (enemy.isColliding(bottle) && !enemy.isDead() && !bottle.isSplash) {
                enemy.kill();

                bottle.isSplash = true;
                bottle.speedY = 0;

                setTimeout(() => {
                    let index = this.throwableObjects.indexOf(bottle);
                    if (index !== -1) {
                        this.throwableObjects.splice(index, 1);
                    }
                }, 300);
            }
        });
    }

    // checkBottleEndbossCollision(bottle, bIndex) {
    //     if (this.endboss && this.endboss.isColliding(bottle) && !this.endboss.isDead()) {
    //         this.endboss.hit();
    //         this.statusBarEndboss.setPercentage(this.endboss.energy);

    //         this.throwableObjects.splice(bIndex, 1);
    //     }
    // }

    checkBottleEndbossCollision(bottle, bIndex) {
        // WICHTIG: Nur treffen, wenn er lebt, nicht hurt UND die Flasche nicht schon splasht!
        if (this.endboss && this.endboss.isColliding(bottle) && !this.endboss.isDead() && !this.endboss.isHurt() && !bottle.isSplash) {
            this.endboss.hit();
            this.statusBarEndboss.setPercentage(this.endboss.energy);

            // NEU: Auch beim Endboss-Treffer Splash auslösen
            bottle.isSplash = true;
            bottle.speedY = 0;

            setTimeout(() => {
                let index = this.throwableObjects.indexOf(bottle);
                if (index !== -1) {
                    this.throwableObjects.splice(index, 1);
                }
            }, 300);
        }
    }

    checkEndbossCharacterCollision() {
        if (this.endboss && this.character.isColliding(this.endboss) && !this.character.isDead() && !this.endboss.isDead()) {
            this.character.hitByBoss(); // Zieht beim Charakter Energie ab (z.B. 20)
            this.statusBarHealth.setPercentage(this.character.energy); // Aktualisiert die Gesundheitsleiste des Charakters
        }
    }

    checkBottleNormalEnemyCollision(bottle, bIndex) {
        this.level.enemies.forEach((enemy) => {
            if (enemy instanceof Endboss) return;

            // NEU: Auch beim normalen Gegner-Treffer Splash auslösen (zusätzlich mit !bottle.isSplash)
            if (enemy.isColliding(bottle) && !enemy.isDead() && !bottle.isSplash) {
                enemy.kill();

                bottle.isSplash = true;
                bottle.speedY = 0;

                setTimeout(() => {
                    let index = this.throwableObjects.indexOf(bottle);
                    if (index !== -1) {
                        this.throwableObjects.splice(index, 1);
                    }
                }, 300);
            }
        });
    }

    // checkEndbossReached() {
    //     // Wenn der Charakter x >= 1800 erreicht UND der Endboss noch keinen Kontakt hatte
    //     if (this.character.x >= 1800) {
    //         // this.endboss.hadFirstContact = true;
    //         this.endboss.showEndbossBar();
    //         this.level.clouds.forEach(cloud => cloud.bossReached = true);
    //     }
    // }

    // checkEndbossReached() {
    //     // // Finde den Endboss im Level, falls noch nicht geschehen
    //     // if (!this.endboss) {
    //     //     this.endboss = this.level.enemies.find(e => e instanceof Endboss);
    //     // }

    //     // Wenn der Charakter x >= 1800 erreicht UND der Endboss wartet
    //     if (this.character.x >= 1800) {
    //         //  if (this.character.x >= 1800 && this.endboss && this.endboss.bossState === 'waiting') {

    //         this.endboss.bossState = 'entering';
    //         this.level.clouds.forEach(cloud => cloud.bossReached = true);
    //     }
    // }

    checkEndbossReached() {
        // Finde den Endboss im Level, falls noch nicht geschehen
        if (!this.endboss) {
            this.endboss = this.level.enemies.find(e => e instanceof Endboss);
        }

        // Wenn kein Endboss im Level existiert, abbrechen
        if (!this.endboss) return;
        if (this.character.x >= 1800 && !this.cloudAnimationTriggered) {
            this.endboss.bossState = 'entering';
            this.cloudAnimationTriggered = true; // Auf true setzen, damit es nur 1x passiert
            this.level.clouds.forEach(cloud => cloud.bossReached = true);
        }
        // Wenn der Charakter x >= 1800 erreicht UND der Endboss noch wartet
        // if (this.character.x >= 1800 && this.endboss.bossState === 'waiting') {
        //     this.endboss.bossState = 'entering';
        //     this.level.clouds.forEach(cloud => cloud.bossReached = true);
        // }
    }

    checkThrowObjects() {
        if (this.keyboard.G && this.character.energy > 0 && this.bottle.length > 0 && this.canThrow) {

            // Prüfen, in welche Richtung der Charakter schaut
            // Wenn otherDirection true ist (schaut links), spawnt sie etwas weiter links und fliegt nach links
            let bottleX = this.character.otherDirection ? this.character.x - 20 : this.character.x + 40;

            let throwable = new ThrowableObject(bottleX, this.character.y + 80, this.character.otherDirection);
            this.throwableObjects.push(throwable);

            this.bottle.pop();
            let p = (this.bottle.length / this.maxItems) * 100;
            this.statusBarBottles.setPercentage(p);

            this.canThrow = false;
            setTimeout(() => { this.canThrow = true; }, 800);
        }
    }

    // checkCollisions() {
    //     this.level.enemies.forEach((enemy) => {
    //         if (enemy.isDead()) return;

    //         if (this.character.isCollidingFromAbove(enemy)) {
    //             this.character.bounce();
    //             enemy.kill();

    //             setTimeout(() => {
    //                 let i = this.level.enemies.indexOf(enemy);
    //                 if (i !== -1) this.level.enemies.splice(i, 1);
    //             }, 1000);

    //             return;
    //         }

    //         if (this.character.isColliding(enemy) && !this.character.isDead()) {
    //             this.character.hit();
    //             this.statusBarHealth.setPercentage(this.character.energy);
    //         }
    //     });

    //     this.level.coins.forEach((coin, index) => {
    //         if (this.character.isColliding(coin)) {
    //             let coinCountBefore = this.coins.length;
    //             this.collectItem(coin, this.level.coins, index, this.coins);
    //             if (this.coins.length > coinCountBefore) {
    //                 let percentage = (this.coins.length / this.maxItems) * 100;
    //                 this.statusBarCoins.setPercentage(percentage);
    //             }
    //         }
    //     });

    //     this.level.bottles.forEach((bottle, index) => {
    //         if (this.character.isColliding(bottle)) {
    //             let bottlesCountBefore = this.bottle.length;
    //             this.collectItem(bottle, this.level.bottles, index, this.bottle);
    //             if (this.bottle.length > bottlesCountBefore) {
    //                 let percentage = (this.bottle.length / this.maxItems) * 100;
    //                 this.statusBarBottles.setPercentage(percentage);
    //             }
    //         }
    //     });
    // }

    // checkThrowObjects() {
    //     if (this.keyboard.G && this.character.energy > 0 && this.bottle.length > 0 && this.canThrow) {
    //         let throwable = new ThrowableObject(this.character.x + 40, this.character.y + 80);
    //         this.throwableObjects.push(throwable);
    //         this.bottle.pop();
    //         let percentage = (this.bottle.length / this.maxItems) * 100;
    //         this.statusBarBottles.setPercentage(percentage);
    //         this.canThrow = false;
    //         setTimeout(() => {
    //             this.canThrow = true;
    //         }, 800);
    //     }
    // }

    collectItem(item, mapArray, index, inventoryArray) {
        // Nur einsammeln, wenn weniger als 5 Items im Inventar sind
        if (inventoryArray.length < this.maxItems) {
            inventoryArray.push(item);   // Ins Inventar packen
            mapArray.splice(index, 1);   // Aus der Welt entfernen
        }
    }

    // checkEndbossReached() {
    //     if (this.character.x >= 1800) {
    //         this.level.clouds.forEach(cloud => cloud.bossReached = true);
    //     }
    // }

    //#endregion

    gameOver() {
        if (this.character.isDead()) {
           
            console.log('Game Over');
            showEndScreen('lost');
        } if (this.endboss.isDead()) {
            showEndScreen('won');
        } else {
            return;
        }
    }

    //#region DRAW Objects
    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        let cameraX = Math.round(this.camera_x);

        this.ctx.translate(cameraX, 0);
        this.addObjectsToMap(this.level.backgroundObjects);

        this.drawClouds();

        this.ctx.translate(-cameraX, 0);
        this.addToMap(this.statusBarHealth);
        this.addToMap(this.statusBarCoins);
        this.addToMap(this.statusBarBottles);
        if (this.endboss && this.endboss.bossState !== 'waiting') {
            this.addToMap(this.statusBarEndboss);
        }
        this.ctx.translate(cameraX, 0);

        this.addObjectsToMap(this.level.enemies);

        this.addObjectsToMap(this.level.bottles);
        this.addObjectsToMap(this.level.coins);
        this.addObjectsToMap(this.throwableObjects);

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