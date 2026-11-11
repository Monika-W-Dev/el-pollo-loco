class ThrowableObject extends MoveableObject {
    height = 60;
    width = 60;
    isSplash = false;
    otherDirection = false;

    IMAGES_SPLASH_BOTTLE = [
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/1_bottle_splash.png',
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/2_bottle_splash.png',
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/3_bottle_splash.png',
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/4_bottle_splash.png'
    ]

    IMAGES_THROW_BOTTLE = [
        'img/6_salsa_bottle/bottle_rotation/1_bottle_rotation.png',
        'img/6_salsa_bottle/bottle_rotation/2_bottle_rotation.png',
        'img/6_salsa_bottle/bottle_rotation/3_bottle_rotation.png',
        'img/6_salsa_bottle/bottle_rotation/4_bottle_rotation.png'
    ]

    constructor(x, y, otherDirection) {
        super();
        this.loadImage('img/6_salsa_bottle/bottle_rotation/1_bottle_rotation.png');
        this.loadImages(this.IMAGES_THROW_BOTTLE);
        this.loadImages(this.IMAGES_SPLASH_BOTTLE);
        this.x = x;
        this.y = y;
        this.otherDirection = otherDirection;
        this.throw();
    }

    throw() {
        this.speedY = 22;
        this.applyGravity();
        
        let moveInterval = setInterval(() => {
            if (this.isSplash) {
                clearInterval(moveInterval);
                return;
            }
            
            // Richtungsabhängige Bewegung: Entweder nach links oder rechts fliegen
            if (this.otherDirection) {
                this.x -= 12; // Nach links fliegen
            } else {
                this.x += 12; // Nach rechts fliegen
            }
        }, 50);

        setInterval(() => {
            if (this.isSplash) {
                this.playAnimation(this.IMAGES_SPLASH_BOTTLE);
            } else {
                this.playAnimation(this.IMAGES_THROW_BOTTLE);
            }
        }, 100);
    }
}