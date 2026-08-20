class MoveableObject extends DrawableObject {

    speed;
    otherDirection = false;
    speedY = 0;
    acceleration = 1.2;
    energy = 100;
    lastHit = 0;


    applyGravity() {
        setInterval(() => {
            if (this.isAboveGround() || this.speedY > 0) {
                this.y -= this.speedY;
                this.speedY -= this.acceleration;
            }
        }, 1000 / 25);
    }

    playAnimation(images) {
        let i = this.currentImage % images.length;
        let path = images[i];
        this.img = this.imageCache[path];
        this.currentImage++;
    }

    //#region Game Controls
    moveRight() {
        this.x += this.speed;
    }

    moveLeft() {
        this.x -= this.speed;
    }

    jump() {
        this.y -= this.speedY;
        this.speedY = 22;
    }

    bounce() {
        this.speedY = 15;
        this.x += this.speed;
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
        let isColliding = this.isColliding(mo);
        let isFalling = this.speedY < -2;
        let characterBottom = this.y + this.height - this.offset.bottom;
        let enemyTop = mo.y + mo.offset.top;
        let isAboveEnemy = characterBottom <= enemyTop +20;

        return isColliding && isFalling && isAboveEnemy;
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

    killed() {
        this.isDead = true;
        this.speed = 0;
    }
    //#endregion
}