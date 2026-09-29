class Clouds extends MoveableObject {
    width = 300;
    height = 210;
    speed = 0.15;
    brightness = 100;
    targetBrightness = 30;
    bossReached = false;

    constructor() {
        super().loadImage('img/5_background/layers/4_clouds/1.png');
        this.y = 0 + Math.random() * 70;
        this.x = 10 + Math.random() * 3000;
        this.animate();

    }

    animate() {
        setInterval(() => {
            this.moveLeft();
            this.updateBrightness(this.bossReached);
            // console.log('Brightness:', this.brightness);
        }, 1000 / 60);
    }

    updateBrightness() {
        if (this.bossReached && this.brightness > this.targetBrightness && this.height < 360 && this.width < 460) {
            this.brightness -= 0.5;
            this.height += 0.5;
            this.width += 0.5;
        }
    }


}