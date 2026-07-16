class MoveableObject {
    x = 100;
    y = 200;
    img;
    height = 150;
    width = 100;
    imageCache = {};
    currentImage = 0;
    speed;
    otherDirection = false;

    loadImage(path) {
        this.img = new Image();
        this.img.src = path;
    }

    /**
     * Loads multiple images into the imageCache array.
     * @param {Array} arr - An array of image paths to load.
     */

    loadImages(arr) {
        arr.forEach((path) => {
            let img = new Image();
            img.src = path;
            this.imageCache[path] = img;
        });
    }

    moveRight() {
        console.log("moving right");
    }

    moveLeft() {
        setInterval(() => {
            this.x -= this.speed;
            // if (this.x < -this.width) {
            //     // this.x = 720 + Math.random() * 200;
            //     this.y = Math.random() * 70;
            // }
        }, 1000 / 60);
    }

    playAnimation(images) {
    let i = this.currentImage % this.IMAGES_WALKING.length;
                let path = images[i];
                this.img = this.imageCache[path];
                this.currentImage++;
    }
}