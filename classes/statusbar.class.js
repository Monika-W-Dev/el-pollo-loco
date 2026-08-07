class Statusbar extends DrawableObject {



    IMAGES_HEALTH = [
        'img/7_statusbars/1_statusbar/2_statusbar_health/green/0.png',
        'img/7_statusbars/1_statusbar/2_statusbar_health/green/20.png',
        'img/7_statusbars/1_statusbar/2_statusbar_health/green/40.png',
        'img/7_statusbars/1_statusbar/2_statusbar_health/green/60.png',
        'img/7_statusbars/1_statusbar/2_statusbar_health/green/80.png',
        'img/7_statusbars/1_statusbar/2_statusbar_health/green/100.png'
    ];

    healthPercentage = 100;

    constructor() {
        super();
        this.loadImages(this.IMAGES_HEALTH);
        this.x = 60;
        this.y = 20;
        this.height = 60;
        this.width = 200;
        this.setPercentage(100);
    }

    setPercentage(percentage) {
        this.healthPercentage = percentage;
        let path = this.IMAGES_HEALTH[this.resolveImageIndex()];
        this.img = this.imageCache[path];
    }

    resolveImageIndex() {
            if (this.healthPercentage == 100) {
                return 5;
            } else if (this.healthPercentage >= 80) {
                return 4;
            } else if (this.healthPercentage >= 60) {
                return 3;
            } else if (this.healthPercentage >= 40) {
                return 2;
            } else if (this.healthPercentage >= 5) {
                return 1;
            } else {
                return 0;
            }
    }


}