class Clouds extends MoveableObject {
    width = 280;
    height = 200;

    constructor() {
        super().loadImage('img/5_background/layers/4_clouds/1.png');
        this.y = 0 + Math.random() * 70;
        this.x = 10 + Math.random() * 720;
        this.moveCloudsLeft();
    }

    moveCloudsLeft() {
        setInterval(() => {
            this.x -= 0.15;
            if (this.x < -this.width) {
                this.x = 720 + Math.random() * 200;
                this.y = Math.random() * 70;
            }
        }, 1000 / 60);
    }
}