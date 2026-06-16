class Clouds extends MoveableObject {

    constructor() {
        super().loadImage('img/5_background/layers/4_clouds/1.png');
        this.y = 20 + Math.random() * 100;
        this.x = 210 + Math.random() * 500;
    }
}