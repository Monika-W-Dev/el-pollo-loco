class Clouds extends MoveableObject {
    width = 300;
    height = 210;
    speed = 0.15;
    brightness = 100;
    targetBrightness = 30;
    bossReached = false;

    /**
     * Creates a cloud object with a random position and starts its animation loop.
     */
    constructor() {
        super().loadImage('img/5_background/layers/4_clouds/1.png');
        this.y = 0 + Math.random() * 70;
        this.x = 10 + Math.random() * 3000;
        this.animate();
    }

    /**
     * Starts the interval loop moving the cloud left and updating brightness.
     */
    animate() {
        setInterval(() => {
            this.moveLeft();
            this.updateBrightness(this.bossReached);
        }, 1000 / 60);
    }

    /**
     * Gradually darkens and enlarges the cloud once the boss is reached.
     */
    updateBrightness() {
        if (this.bossReached && this.brightness > this.targetBrightness && this.height < 360 && this.width < 460) {
            this.brightness -= 0.5;
            this.height += 0.5;
            this.width += 0.5;
        }
    }
}