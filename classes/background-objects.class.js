class BackgroundObjects extends MoveableObject {
    /**
     * Creates a background object and loads its image.
     * @param {string} imagePath - Path to the background image.
     * @param {number} x - Horizontal position on the canvas.
     * @param {number} y - Vertical position on the canvas.
     * @param {number} width - Width of the background object.
     * @param {number} height - Height of the background object.
     */
    constructor(imagePath, x, y, width, height) {
        super().loadImage(imagePath);
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
    }
}