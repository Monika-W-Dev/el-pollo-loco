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
    ];
    IMAGES_THROW_BOTTLE = [
        'img/6_salsa_bottle/bottle_rotation/1_bottle_rotation.png',
        'img/6_salsa_bottle/bottle_rotation/2_bottle_rotation.png',
        'img/6_salsa_bottle/bottle_rotation/3_bottle_rotation.png',
        'img/6_salsa_bottle/bottle_rotation/4_bottle_rotation.png'
    ];

    /**
     * Creates a throwable salsa bottle, loads throw and splash sprites, and starts the throw.
     * @param {number} x - Initial horizontal spawn position.
     * @param {number} y - Initial vertical spawn position.
     * @param {boolean} otherDirection - True if thrown to the left, false if thrown to the right.
     */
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

    /**
     * Starts the upward arc, horizontal flight loop, and sprite animation loop for the bottle.
     */
    throw() {
        this.speedY = 22;
        this.applyGravity();
        this.startFlightLoop();
        this.startAnimationLoop();
    }

    /**
     * Updates vertical arc motion without clamping to the character ground baseline.
     */
    updateVerticalMotion() {
        if (this.isSplash) {
            return;
        }
        this.y -= this.speedY;
        this.speedY -= this.acceleration;
    }

    /**
     * Starts the interval loop moving the bottle horizontally until it splashes.
     */
    startFlightLoop() {
        let moveInterval = setInterval(() => {
            if (this.isSplash) {
                clearInterval(moveInterval);
                return;
            }
            this.x += this.otherDirection ? -12 : 12;
        }, 50);
    }

    /**
     * Starts the interval loop switching between rotation and splash animations.
     */
    startAnimationLoop() {
        setInterval(() => {
            if (this.isSplash) {
                this.playAnimation(this.IMAGES_SPLASH_BOTTLE);
            } else {
                this.playAnimation(this.IMAGES_THROW_BOTTLE);
            }
        }, 100);
    }
}