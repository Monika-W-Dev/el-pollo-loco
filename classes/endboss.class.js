class Endboss extends MoveableObject {
    y = 90;
    height = 360;
    width = 280;
    energy = 100;
    bossState = 'waiting';
    offset = {
        top: 120,
        right: 34,
        bottom: 36,
        left: 54
    };
    IMAGES_WALKING = [
        'img/4_enemie_boss_chicken/1_walk/G1.png',
        'img/4_enemie_boss_chicken/1_walk/G2.png',
        'img/4_enemie_boss_chicken/1_walk/G3.png',
        'img/4_enemie_boss_chicken/1_walk/G4.png'
    ];
    IMAGES_ALERT = [
        'img/4_enemie_boss_chicken/2_alert/G5.png',
        'img/4_enemie_boss_chicken/2_alert/G6.png',
        'img/4_enemie_boss_chicken/2_alert/G7.png',
        'img/4_enemie_boss_chicken/2_alert/G8.png',
        'img/4_enemie_boss_chicken/2_alert/G9.png',
        'img/4_enemie_boss_chicken/2_alert/G10.png',
        'img/4_enemie_boss_chicken/2_alert/G11.png',
        'img/4_enemie_boss_chicken/2_alert/G12.png'
    ];
    IMAGES_ATTACK = [
        'img/4_enemie_boss_chicken/3_attack/G13.png',
        'img/4_enemie_boss_chicken/3_attack/G14.png',
        'img/4_enemie_boss_chicken/3_attack/G15.png',
        'img/4_enemie_boss_chicken/3_attack/G16.png',
        'img/4_enemie_boss_chicken/3_attack/G17.png',
        'img/4_enemie_boss_chicken/3_attack/G18.png',
        'img/4_enemie_boss_chicken/3_attack/G19.png',
        'img/4_enemie_boss_chicken/3_attack/G20.png'
    ];
    IMAGES_HURT = [
        'img/4_enemie_boss_chicken/4_hurt/G21.png',
        'img/4_enemie_boss_chicken/4_hurt/G22.png',
        'img/4_enemie_boss_chicken/4_hurt/G23.png'
    ];
    IMAGES_DEAD = [
        'img/4_enemie_boss_chicken/5_dead/G24.png',
        'img/4_enemie_boss_chicken/5_dead/G25.png',
        'img/4_enemie_boss_chicken/5_dead/G26.png'
    ];

    /**
     * Creates the endboss, loads all animation sprites, sets initial position, and starts loops.
     */
    constructor() {
        super().loadImage(this.IMAGES_ALERT[0]);
        this.loadImages(this.IMAGES_ALERT);
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_ATTACK);
        this.loadImages(this.IMAGES_HURT);
        this.loadImages(this.IMAGES_DEAD);
        this.x = 2500;
        this.lastHit = 0;
        this.animate();
    }

    /**
     * Reduces boss energy when hit and records the hit timestamp if not currently hurt.
     */
    hit() {
        if (this.isHurt()) {
            return;
        }
        this.energy -= 20;
        if (this.energy < 0) {
            this.energy = 0;
        }
        this.lastHit = new Date().getTime();
    }

    /**
     * Checks whether the endboss is still within its post-hit invulnerability window.
     * @returns {boolean} True if less than 1.2 seconds have passed since the last hit.
     */
    isHurt() {
        let timePassed = new Date().getTime() - this.lastHit;
        timePassed = timePassed / 1000;
        return timePassed < 1.2;
    }

    /**
     * Checks whether the endboss has no energy remaining.
     * @returns {boolean} True if energy is zero.
     */
    isDead() {
        return this.energy == 0;
    }

    /**
     * Starts both the animation and movement loops for the endboss.
     */
    animate() {
        this.startAnimationLoop();
        this.startMovementLoop();
    }

    /**
     * Starts the interval loop that updates the endboss sprite animation.
     */
    startAnimationLoop() {
        setInterval(() => {
            this.updateBossAnimation();
        }, 200);
    }

    /**
     * Plays the sprite animation matching the current boss state.
     */
    updateBossAnimation() {
        if (this.isDead()) {
            this.playAnimation(this.IMAGES_DEAD);
        } else if (this.isHurt()) {
            this.playAnimation(this.IMAGES_HURT);
        } else if (this.bossState === 'attacking_forward') {
            this.playAnimation(this.IMAGES_ATTACK);
        } else if (this.bossState === 'entering' || this.bossState === 'returning') {
            this.playAnimation(this.IMAGES_WALKING);
        } else {
            this.playAnimation(this.IMAGES_ALERT);
        }
    }

    /**
     * Starts the interval loop that triggers and updates endboss movement.
     */
    startMovementLoop() {
        setInterval(() => {
            if (this.bossState === 'waiting' && window.world && window.world.character.x >= 1800) {
                this.bossState = 'entering';
            }
            if (!this.isDead() && !this.isHurt()) {
                this.updateBossMovement();
            }
        }, 1000 / 60);
    }

    /**
     * Executes the movement step for the active boss phase.
     */
    updateBossMovement() {
        if (this.bossState === 'entering') {
            this.moveEntering();
        } else if (this.bossState === 'attacking_forward') {
            this.moveAttackingForward();
        } else if (this.bossState === 'returning') {
            this.moveReturning();
        }
    }

    /**
     * Moves the endboss leftward until reaching the arena entry position.
     */
    moveEntering() {
        this.x -= 5;
        this.otherDirection = false;
        if (this.x <= 2400) {
            this.bossState = 'attacking_forward';
        }
    }

    /**
     * Advances the endboss forward to the left until reaching the attack limit.
     */
    moveAttackingForward() {
        this.x -= 4;
        this.otherDirection = false;
        if (this.x <= 2100) {
            this.bossState = 'returning';
        }
    }

    /**
     * Moves the endboss back rightward to the starting patrol position.
     */
    moveReturning() {
        this.x += 2;
        this.otherDirection = true;
        if (this.x >= 2400) {
            this.bossState = 'attacking_forward';
        }
    }
}