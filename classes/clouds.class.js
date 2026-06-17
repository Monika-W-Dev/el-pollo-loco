class Clouds extends MoveableObject {
    width = 210;
    height = 180;

    constructor() {
        super().loadImage('img/5_background/layers/4_clouds/1.png');
        this.y = 0 + Math.random() * 80;
        this.x = 10 + Math.random() * 700;

    }
}