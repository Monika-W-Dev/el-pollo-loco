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

    getWorld() {
        return this.world || window.world;
    }

    getMaxSpeed() {
        let world = this.getWorld();
        return world && world.character && typeof world.character.speed === 'number'
            ? world.character.speed
            : 4;
    }

    getRageFactor() {
        if (this.energy <= 40) return 1.55;
        if (this.energy <= 60) return 1.25;
        return 1;
    }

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

    isHurt() {
        let timePassed = new Date().getTime() - this.lastHit;
        timePassed = timePassed / 1000;
        return timePassed < 1.2;
    }

    isDead() {
        return this.energy == 0;
    }

    animate() {
        this.startAnimationLoop();
        this.startMovementLoop();
    }

    startAnimationLoop() {
        setInterval(() => {
            this.updateBossAnimation();
        }, 200);
    }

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

    startMovementLoop() {
        setInterval(() => {
            let world = this.getWorld();
            if (this.bossState === 'waiting' && world && world.character.x >= 1800) {
                this.bossState = 'entering';
            }
            if (!this.isDead() && !this.isHurt()) {
                this.updateBossMovement();
            }
        }, 1000 / 60);
    }

    updateBossMovement() {
        if (this.bossState === 'entering') {
            this.moveEntering();
        } else if (this.bossState === 'attacking_forward') {
            this.moveAttackingForward();
        } else if (this.bossState === 'returning') {
            this.moveReturning();
        }
    }

    moveEntering() {
        let speed = Math.min(4, this.getMaxSpeed());
        this.x -= speed;
        this.otherDirection = false;
        if (this.x <= 2350) {
            this.bossState = 'attacking_forward';
        }
    }

    moveAttackingForward() {
        let world = this.getWorld();
        let charX = world ? world.character.x : 1800;
        let minLimit = Math.max(1200, charX - 80);
        let speed = Math.min(4.2 * this.getRageFactor(), this.getMaxSpeed());

        this.x -= speed;
        this.otherDirection = false;

        if (this.x <= minLimit) {
            this.bossState = 'returning';
        }
    }

    moveReturning() {
        let world = this.getWorld();
        let charX = world ? world.character.x : 1800;
        let levelEnd = world?.level?.level_end_x ?? 2550;
        let maxLimit = Math.min(levelEnd - this.width, charX + 380);
        let speed = Math.min(2.6 * this.getRageFactor(), this.getMaxSpeed());

        this.x += speed;
        this.otherDirection = true;

        if (this.x >= maxLimit || this.x >= levelEnd - this.width) {
            this.bossState = 'attacking_forward';
        }
    }
}