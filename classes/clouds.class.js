class Clouds extends MoveableObject {
    width = 280;
    height = 200;
    speed = 0.15;

    constructor() {
        super().loadImage('img/5_background/layers/4_clouds/1.png');
        this.y = 0 + Math.random() * 70;
        this.x = 10 + Math.random() * 720;
        this.animate();
    }

    animate() {
        setInterval(() => {
            this.moveLeft();
        }, 1000 / 60);
    }

}