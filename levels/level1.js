let level1;

/**
 * Initializes `level1` with enemies, clouds, background layers, bottles, and coins.
 */
function initLevel() {
    level1 = new Level(
        createLevelEnemies(),
        createLevelClouds(),
        [],
        createLevelBottles(),
        createLevelCoins()
    );
}

/**
 * Creates the enemy list for `level1`, including chickens, chicks, and the endboss.
 * @returns {MoveableObject[]} Array of enemy instances.
 */
function createLevelEnemies() {
    return [
        new Chicken(),
        new Chicken(),
        new Chicken(),
        new Chicken(),
        new Chicken(),
        new Chicken(),
        new Chick(),
        new Chick(),
        new Chick(),
        new Chick(),
        new Endboss()
    ];
}

/**
 * Creates the cloud instances for `level1`.
 * @returns {Clouds[]} Array of cloud objects.
 */
function createLevelClouds() {
    return [
        new Clouds(),
        new Clouds(),
        new Clouds(),
        new Clouds(),
        new Clouds(),
        new Clouds(),
        new Clouds(),
        new Clouds(),
        new Clouds(),
        new Clouds(),
        new Clouds()
    ];
}

/**
 * Creates collectible salsa bottle instances for `level1`.
 * @returns {Bottle[]} Array of bottle collectibles.
 */
function createLevelBottles() {
    return [
        new Bottle(),
        new Bottle(),
        new Bottle(),
        new Bottle(),
        new Bottle(),
        new Bottle(),
        new Bottle(),
        new Bottle(),
        new Bottle(),
        new Bottle(),
        new Bottle()
    ];
}

/**
 * Creates collectible coin instances for `level1`.
 * @returns {Coin[]} Array of coin collectibles.
 */
function createLevelCoins() {
    return [
        new Coin(),
        new Coin(),
        new Coin(),
        new Coin(),
        new Coin(),
        new Coin()
    ];
}