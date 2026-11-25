class MoveableObject extends DrawableObject {

    speed;
    otherDirection = false;
    speedY = 0;
    speedX = 0;
    acceleration = 1.2;
    energy = 100;
    lastHit = 0;


    applyGravity() {
        setInterval(() => {
            if (this.isAboveGround() || this.speedY > 0) {
                this.y -= this.speedY;
                this.speedY -= this.acceleration;
            } else {
                this.speedY = 0;
            }
            if (Math.abs(this.speedX) > 0.1) {
                this.x += this.speedX;
                this.speedX *= 0.85; // Baut die Geschwindigkeit langsam ab (Reibung)
            } else {
                this.speedX = 0;
            }
        }, 1000 / 25);
    }



    //#region Game Controls
    moveRight() {
        this.x += this.speed;
    }

    moveLeft() {
        this.x -= this.speed;
    }

    jump() {
        // this.y -= this.speedY;
        this.speedY = 22;
        playSound(sounds.jump);
    }

    bounce() {
        this.speedY = 15;
    }
    //#endregion

    //#region Status 
    isAboveGround() {
        if (this instanceof ThrowableObject) {
            return true;
        } else {
            return this.y < 180;
        }
    }

    isColliding(mo) {
        return this.x + this.width - this.offset.right > mo.x + mo.offset.left &&
            this.y + this.height - this.offset.bottom > mo.y + mo.offset.top &&
            this.x + this.offset.left < mo.x + mo.width - mo.offset.right &&
            this.y + this.offset.top < mo.y + mo.height - mo.offset.bottom;
    }

    isCollidingFromAbove(mo) {
        let characterBottom = this.y + this.height - this.offset.bottom;
        let enemyTop = mo.y + mo.offset.top + 2;
        return this.isColliding(mo) &&
            this.speedY < 0 &&
            characterBottom <= enemyTop + (mo.height * 0.6);
    }

    hit() {
        if (this.isHurt()) {
            return;
        }
        this.energy -= 10;
        if (this.energy <= 0) {
            this.energy = 0;
            // this.gameOver();
        } else {
            this.lastHit = new Date().getTime();
            this.bounce();
            playSound(sounds.hurt);
            if (this.otherDirection) {
                this.speedX = 12;
            } else {
                this.speedX = -12;
            }
        }
    }

    isHurt() {
        let timepassed = new Date().getTime() - this.lastHit;
        timepassed = timepassed / 1000;
        return timepassed < 1.2;
    }

    isDead() {
        return this.energy == 0;
    }

    kill() {
        playSound(sounds.chicken);
        this.energy = 0;
        this.speed = 0;
    }
    //#endregion
}