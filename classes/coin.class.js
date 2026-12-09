class Coin extends DrawableObject {
    img;
    height = 80;
    width = 80;
    offset = {
        top: 10,
        right: 10,
        bottom: 10,
        left: 10
    };
    IMAGES_COIN = [
        'img/8_coin/coin_1.png',
        'img/8_coin/coin_2.png'
    ];

    /**
     * Creates a coin collectible at a random position and starts its animation loop.
     */
    constructor() {
        super();
        this.loadImage('img/8_coin/coin_1.png');
        this.loadImages(this.IMAGES_COIN);
        this.x = 200 + Math.random() * 1800;
        this.y = 200 + Math.random() * 100;
        this.animate();
    }

    /**
     * Starts the interval loop cycling through the coin animation frames.
     */
    animate() {
        setInterval(() => {
            this.playAnimation(this.IMAGES_COIN);
        }, 440);
    }
}