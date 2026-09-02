class Coin extends DrawableObject { 

    img;
    height = 80;
    width = 80;

    IMAGES_COIN = [
        'img/8_coin/coin_1.png',
        'img/8_coin/coin_2.png'
    ]

    constructor() {
        super();
        this.loadImage('img/8_coin/coin_1.png');
        this.loadImages(this.IMAGES_COIN);
        this.x = 120 + Math.random() * 2000;
        this.y = 200 + Math.random() * 100;
        this.animate();
    }


    animate() {
        setInterval(() =>{
            this.playAnimation(this.IMAGES_COIN);
        }, 440)
    }
}