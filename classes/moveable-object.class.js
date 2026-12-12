class MoveableObject extends DrawableObject {
    speed;
    otherDirection = false;
    speedY = 0;
    speedX = 0;
    acceleration = 1.2;
    energy = 100;
    lastHit = 0;

    /**
     * Starts the gravity and horizontal friction loop for the object.
     */
    applyGravity() {
        setInterval(() => {
            this.updateVerticalMotion();
            this.updateHorizontalFriction();
        }, 1000 / 25);
    }

    /**
     * Updates vertical position and downward velocity while above ground.
     */
    updateVerticalMotion() {
        if (this.isAboveGround() || this.speedY > 0) {
            this.y -= this.speedY;
            this.speedY -= this.acceleration;
            if (this.y >= 188 && this.speedY < 0) {
                this.y = 188;
                this.speedY = 0;
            }
        } else {
            this.y = 188;
            this.speedY = 0;
        }
    }

    /**
     * Applies horizontal damping until horizontal speed settles to zero.
     */
    updateHorizontalFriction() {
        if (Math.abs(this.speedX) > 0.1) {
            this.x += this.speedX;
            this.speedX *= 0.85;
        } else {
            this.speedX = 0;
        }
    }

    /**
     * Moves the object to the right by its movement speed.
     */
    moveRight() {
        this.x += this.speed;
    }

    /**
     * Moves the object to the left by its movement speed.
     */
    moveLeft() {
        this.x -= this.speed;
    }

    /**
     * Initiates an upward jump and plays the jump sound effect.
     */
    jump() {
        this.speedY = 22;
        playSound(SOUNDS.jump);
    }

    /**
     * Applies a short upward bounce velocity.
     */
    bounce() {
        this.speedY = 15;
    }

    /**
     * Checks whether the object is currently above its ground baseline.
     * @returns {boolean} True if airborne or a throwable object.
     */
    isAboveGround() {
        if (this instanceof ThrowableObject) {
            return true;
        } else {
            return this.y < 188;
        }
    }

    /**
     * Checks axis-aligned bounding box collision with another moveable object.
     * @param {MoveableObject} mo - Target moveable object to test against.
     * @returns {boolean} True if the offset hitboxes overlap.
     */
    isColliding(mo) {
        return this.x + this.width - this.offset.right > mo.x + mo.offset.left &&
            this.y + this.height - this.offset.bottom > mo.y + mo.offset.top &&
            this.x + this.offset.left < mo.x + mo.width - mo.offset.right &&
            this.y + this.offset.top < mo.y + mo.height - mo.offset.bottom;
    }

    /**
     * Checks whether this object lands on top of another moveable object.
     * @param {MoveableObject} mo - Target moveable object underneath.
     * @returns {boolean} True if colliding from above while descending.
     */
    isCollidingFromAbove(mo) {
        let characterBottom = this.y + this.height - this.offset.bottom;
        let enemyTop = mo.y + mo.offset.top + 2;
        return this.isColliding(mo) &&
            this.speedY < 0 &&
            characterBottom <= enemyTop + (mo.height * 0.6);
    }

    /**
     * Applies damage, knockback, and sound feedback when hit if not invulnerable.
     */
    hit() {
        if (this.isHurt()) {
            return;
        }
        this.energy -= 10;
        if (this.energy <= 0) {
            this.energy = 0;
        } else {
            this.applyKnockback();
        }
    }

    /**
     * Records the hit timestamp, triggers bounce and hurt sound, and sets knockback speed.
     */
    applyKnockback() {
        this.lastHit = new Date().getTime();
        this.bounce();
        playSound(SOUNDS.hurt);
        this.speedX = this.otherDirection ? 12 : -12;
    }

    /**
     * Checks whether the object is still in its post-hit invulnerability window.
     * @returns {boolean} True if less than 1.2 seconds have elapsed since the last hit.
     */
    isHurt() {
        let timePassed = new Date().getTime() - this.lastHit;
        timePassed = timePassed / 1000;
        return timePassed < 1.2;
    }

    /**
     * Checks whether the object has zero energy remaining.
     * @returns {boolean} True if energy equals zero.
     */
    isDead() {
        return this.energy == 0;
    }

    /**
     * Marks the object as defeated, stops movement, and plays the defeat sound.
     */
    kill() {
        playSound(SOUNDS.chicken);
        this.energy = 0;
        this.speed = 0;
    }
}