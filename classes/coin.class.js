class Coin extends DrawableObject { 

    img;
    height = 40;
    width = 40;

    IMAGES_COIN = [
        'img/8_coin/coin_1.png',
        'img/8_coin/coin_2.png'
    ]

    constructor() {
        super();
        this.loadImages(this.IMAGES_COIN);
    }
}