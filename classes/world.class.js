class World {

    character = new Character();
    enemies = [
        new Chicken(),
        new Chicken(),
        new Chicken()
    ]
    ctx;
    canvas;

    clouds = [
        new Clouds(),
        new Clouds(),
        new Clouds()
    ]

    backgroundObjects = [
        new BackgroundObjects('img/5_background/layers/air.png', 0, 0, 720, 480),
        new BackgroundObjects('img/5_background/layers/3_third_layer/1.png', 0, 0, 720, 480),
        new BackgroundObjects('img/5_background/layers/2_second_layer/1.png', 0, 0, 720, 480),
        new BackgroundObjects('img/5_background/layers/1_first_layer/1.png', 0, 0, 720, 480)
    ]


    constructor(canvas) {
        this.ctx = canvas.getContext("2d");
        this.canvas = canvas;
        this.draw();
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.addObjectsToMap(this.backgroundObjects);

        this.addObjectsToMap(this.enemies);

        this.addObjectsToMap(this.clouds);

        this.addToMap(this.character);

        requestAnimationFrame(() => this.draw());

    }
    addToMap(mo) {
        this.ctx.drawImage(mo.img, mo.x, mo.y, mo.width, mo.height);
    }

    addObjectsToMap(objects) {
        objects.forEach(object => {
            this.ctx.drawImage(object.img, object.x, object.y, object.width, object.height);
        });
    }
}