class ThrowableObject extends MoveableObject {
   
    IMAGES_THROW_BOTTLE = [
        'img/6_salsa_bottle/bottle_rotation/1_bottle_rotation.png',
        'img/6_salsa_bottle/bottle_rotation/2_bottle_rotation.png',
        'img/6_salsa_bottle/bottle_rotation/3_bottle_rotation.png',
        'img/6_salsa_bottle/bottle_rotation/4_bottle_rotation.png'
    ]

    IMAGES_SPLASH_BOTTLE = [
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/1_bottle_splash.png',
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/2_bottle_splash.png',
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/3_bottle_splash.png',
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/4_bottle_splash.png'
    ]

    IMAGES_ON_GROUND_BOTTLE = [
        'img/6_salsa_bottle/1_salsa_bottle_on_ground.png',
        'img/6_salsa_bottle/2_salsa_bottle_on_ground.png'
    ]

    constructor(x, y) {
        super().loadImage('img/6_salsa_bottle/1_salsa_bottle_on_ground.png');
        this.loadImages(this.IMAGES_ON_GROUND_BOTTLE);
        this.loadImages(this.IMAGES_THROW_BOTTLE);
         this.loadImages(this.IMAGES_SPLASH_BOTTLE);
         this.x = x;
         this.y = y;
         this.height = 60;
         this.width = 60;
        //  this.throw(100, 150);
    }

    throw(x, y) {
        this.x = x;
        this.y = y;
        this.speedY = 22;
        this.applyGravity();
        setInterval(() => {
            this.x += 12;
        }, 50);
    }

}