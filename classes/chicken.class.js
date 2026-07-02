class Chicken extends MoveableObject {
    height = 60;
    width = 50;
    y = 360;

    constructor() {
        super().loadImage('img/3_enemies_chicken/chicken_normal/1_walk/1_w.png');

        this.x = 210 + Math.random() * 500;
    }
}