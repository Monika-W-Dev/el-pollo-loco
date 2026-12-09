class Level {
    enemies;
    clouds;
    backgroundObjects;
    bottles;
    coins;
    level_end_x = 2800;

    /**
     * Creates a game level with its entities, background layers, and collectibles.
     * @param {MoveableObject[]} enemies - Enemy instances present in the level.
     * @param {Clouds[]} clouds - Cloud instances in the level.
     * @param {BackgroundObjects[]} backgroundObjects - Background layer objects in the level.
     * @param {Bottle[]} bottles - Collectible salsa bottles in the level.
     * @param {Coin[]} coins - Collectible coins in the level.
     */
    constructor(enemies, clouds, backgroundObjects, bottles, coins) {
        this.enemies = enemies;
        this.clouds = clouds;
        this.backgroundObjects = backgroundObjects;
        this.bottles = bottles;
        this.coins = coins;
    }
}