class Endboss extends MoveableObject {
    y = 90;
    height = 360;
    width = 280;
    energy = 100;
    hadFirstContact = false;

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

        this.x = 2500; // Startet rechts außerhalb des Bildes
        this.animate();
    }

    hit() {
        this.energy -= 20;
        if (this.energy < 0) {
            this.energy = 0;
        } else {
            this.lastHit = new Date().getTime();
        }
    }

    isHurt() {
        let timepassed = new Date().getTime() - this.lastHit;
        timepassed = timepassed / 1000;
        return timepassed < 0.5; // Verkürzt auf 0.5 Sekunden, damit er schneller wieder reagiert
    }

    isDead() {
        return this.energy == 0;
    }

    animate() {
        let i = 0;

        // 1. Animations-Loop
        setInterval(() => {
            if (this.isDead()) {
                this.playAnimation(this.IMAGES_DEAD);
                return;
            }

            // NEU: Wenn er gerade getroffen wurde, spiele Hurt-Animation!
            if (this.isHurt()) {
                this.playAnimation(this.IMAGES_HURT);
            }
            else if (this.hadFirstContact) {
                if (i > 10 && i < 25) {
                    this.playAnimation(this.IMAGES_ATTACK);
                } else {
                    this.playAnimation(this.IMAGES_WALKING);
                }
            } else {
                if (i < 8) {
                    this.playAnimation(this.IMAGES_ALERT);
                }
            }
        }, 200);

        // 2. Bewegungs- und Logik-Loop
        // 2. Bewegungs- und Logik-Loop
        setInterval(() => {
            if (this.hadFirstContact && !this.isDead()) {
                // 1. Phase: Er läuft von rechts (2500) in den Bildschirm rein bis 2240
                if (this.x > 2240) {
                    this.x -= 5;
                }
                // 2. Phase: Sobald er an Position 2240 ist, greift er den Spieler an (läuft z.B. auf ihn zu oder pendelt)
                else {
                    // Beispiel: Er läuft stetig ein Stück auf den Character zu (oder zieht sich zurück)
                    // Wenn der Character links vom Boss ist, läuft der Boss nach links:
                    if (world && world.character) {
                        if (this.x > world.character.x + 100) {
                            this.x -= 2; // Geht auf den Spieler zu
                            this.otherDirection = false;
                        } else if (this.x < world.character.x - 100) {
                            this.x += 2; // Geht zurück
                            this.otherDirection = true;
                        }
                    }
                }
            }
        }, 1000 / 60);
    }



    showEndbossBar() {
        let endbossBar = document.getElementById('endboss-bar');
        if (endbossBar) {
            endbossBar.style.display = 'block'; // Erzwingt das Einblenden
        }
    }
}