class Bottle extends DrawableObject {
    height = 60;
    width = 60;
    offset = {
        top: 10,
        right: 10,
        bottom: 12,
        left: 12
    };
    IMAGES_ON_GROUND_BOTTLE = [
        'img/6_salsa_bottle/1_salsa_bottle_on_ground.png',
        'img/6_salsa_bottle/2_salsa_bottle_on_ground.png'
    ];

    /**
     * Creates a salsa bottle object at a random ground position.
     */
    constructor() {
        super();
        let randomIndex = Math.floor(Math.random() * this.IMAGES_ON_GROUND_BOTTLE.length);
        this.loadImage(this.IMAGES_ON_GROUND_BOTTLE[randomIndex]);
        this.x = 200 + Math.random() * 1800;
        this.y = 360 + Math.random() * 10;
    }
}