class World {

    character = new Character();
    enemies = level1.enemies;
    ctx;
    canvas;
    keyboard;
    camera_x = 0;

    clouds = level1.clouds;

    backgroundObjects = level1.backgroundObjects;


    constructor(canvas, keyboard) {
        this.ctx = canvas.getContext("2d");
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.draw();
        this.setWorld();
        this.initBackground(10);
    }

    setWorld() {
        this.character.world = this;
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.translate(this.camera_x, 0);

        this.addObjectsToMap(this.backgroundObjects);
        this.addObjectsToMap(this.enemies);
        this.addObjectsToMap(this.clouds);
        this.addToMap(this.character);

        this.ctx.translate(-this.camera_x, 0);

        requestAnimationFrame(() => this.draw());

    }
    addObjectsToMap(objects) {
        objects.forEach(object => {
            this.addToMap(object);
        });
    }

    addToMap(mo) {
        if (mo.otherDirection) {
            this.ctx.save();
            this.ctx.translate(mo.width, 0);
            this.ctx.scale(-1, 1);
            mo.x = mo.x * -1;
        }
        this.ctx.drawImage(mo.img, mo.x, mo.y, mo.width, mo.height);


        if (mo.otherDirection) {
            mo.x = mo.x * -1;
            this.ctx.restore();

        }
    }

    initBackground(numSegments) {
        const width = 719; // Breite eines einzelnen Hintergrund-Abschnitts
        const height = 480;

        for (let i = -1; i < numSegments; i++) {
            let x = i * width;
            let imgIndex = (Math.abs(i) % 2 === 0) ? 1 : 2;

            this.backgroundObjects.push(
                new BackgroundObjects('img/5_background/layers/air.png', x, 0, width, height)
            );
            this.backgroundObjects.push(
                new BackgroundObjects(`img/5_background/layers/3_third_layer/${imgIndex}.png`, x, 0, width, height),
                new BackgroundObjects(`img/5_background/layers/2_second_layer/${imgIndex}.png`, x, 0, width, height),
                new BackgroundObjects(`img/5_background/layers/1_first_layer/${imgIndex}.png`, x, 0, width, height)
            );
        }
    }
}