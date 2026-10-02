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
    }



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

    // hit() {
    //     this.energy -= 20;
    //     if (this.energy < 0) {
    //         this.energy = 0;
    //     }
    //     this.lastHit = new Date().getTime();
    // }
    hit() {
        // Wenn er gerade schon hurt/unverwundbar ist, brich sofort ab!
        if (this.isHurt()) {
            return;
        }

        this.energy -= 20;
        if (this.energy < 0) {
            this.energy = 0;
        }
        this.lastHit = new Date().getTime(); // Neuer Zeitstempel für den Cooldown
    }
    
    isHurt() {
        let timepassed = new Date().getTime() - this.lastHit;
        timepassed = timepassed / 1000;
        return timepassed < 1.2;
    }

    isDead() {
        return this.energy == 0;
    }

animate() {
        // 1. Animations-Loop (Bilder tauschen basierend auf dem Zustand)
        setInterval(() => {
            if (this.isDead()) {
                this.playAnimation(this.IMAGES_DEAD);
            } 
            else if (this.isHurt()) {
                this.playAnimation(this.IMAGES_HURT);
            } 
            else if (this.bossState === 'attacking_forward') {
                this.playAnimation(this.IMAGES_ATTACK);
            } 
            else if (this.bossState === 'entering' || this.bossState === 'returning') {
                this.playAnimation(this.IMAGES_WALKING);
            } 
            else {
                this.playAnimation(this.IMAGES_ALERT);
            }
        }, 200);

        // 2. Bewegungs-Loop (Logik und Koordinaten)
        setInterval(() => {
            // Auslöser: Startet den Endboss, wenn x >= 1800
            if (this.bossState === 'waiting' && window.world && window.world.character.x >= 1800) {
                this.bossState = 'entering';
            }

            // WICHTIG: Solange er tot ist ODER gerade getroffen wurde (Hurt), bewegt er sich nicht!
            if (!this.isDead() && !this.isHurt()) {

                // Phase 1: Reinlaufen bis x = 2400
                if (this.bossState === 'entering') {
                    this.x -= 5;
                    this.otherDirection = false;
                    if (this.x <= 2400) {
                        this.bossState = 'attacking_forward';
                    }
                }
                // Phase 2: Angriffs-Sprint nach links
                else if (this.bossState === 'attacking_forward') {
                    this.x -= 4;
                    this.otherDirection = false;
                    if (this.x <= 2100) {
                        this.bossState = 'returning';
                    }
                }
                // Phase 3: Zurückgehen zur Startposition 2400
                else if (this.bossState === 'returning') {
                    this.x += 2;
                    this.otherDirection = true;
                    if (this.x >= 2400) {
                        this.bossState = 'attacking_forward';
                    }
                }
            }
        }, 1000 / 60);
    }
}