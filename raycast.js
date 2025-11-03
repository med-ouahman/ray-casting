const TILE_SIZE = 32;
const MAP_ROWS = 11;
const MAP_COLS = 15;
const WINDOW_WIDTH = MAP_COLS * TILE_SIZE;
const WINDOW_HEIGHT = MAP_ROWS * TILE_SIZE;
const FOV_ANGLE = 60 * (Math.PI / 180);
const WALL_STRIP_WIDTH = 30;
const NUM_RAYS = Math.floor(WINDOW_WIDTH / WALL_STRIP_WIDTH);

class Map {
    constructor() {
        this.grid = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1],
            [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 1],
            [1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
        ];
    }
    render() {
        let tileX, tileY;
        let tileColor;
        for ( let i = 0; i < MAP_ROWS; i++ ) {
            for ( let j = 0; j < MAP_COLS; j++ ) {
                tileX = j * TILE_SIZE;
                tileY = i * TILE_SIZE;
                tileColor = this.grid[i][j] === 1 ? "#222": "#fff";
                stroke("#222");
                fill(tileColor);
                rect(tileX, tileY, TILE_SIZE, TILE_SIZE);
            }
        }
    }
    hasWallAt(x, y) {
        if (x < 0 || y < 0 || x > WINDOW_WIDTH || y > WINDOW_HEIGHT) {
            return true;
        }
        const gridX = Math.floor(x / TILE_SIZE);
        const gridY = Math.floor(y / TILE_SIZE);     
        return this.grid[gridX][gridY] === 1;
    }
}

class Player {
    constructor() {
        this.x = WINDOW_WIDTH / 2;
        this.y = WINDOW_HEIGHT / 2;
        this.radius = 3;
        this.turnDirection = 0; // -1 left, +1 right
        this.walkDirection = 0; // -1 back, +1 forward
        this.rotationAngle = Math.PI / 2;
        this.moveSpeed = 2;
        this.rotationSpeed = 2 * (Math.PI / 180);
    }
    render() {
        noStroke();
        fill("red");
        circle(this.x, this.y, this.radius);
        stroke("red");
        line(this.x, this.y,
            this.x + Math.cos(this.rotationAngle) * 20,
            this.y + Math.sin(this.rotationAngle) * 30);
    }
    update() {
        const moveStep = this.walkDirection * this.moveSpeed;
        this.rotationAngle += this.turnDirection * this.rotationSpeed;
        const newX = this.x + Math.cos(this.rotationAngle) * moveStep;
        const newY = this.y + Math.sin(this.rotationAngle) * moveStep;
        if (!grid.hasWallAt(newX, newY)) {
            this.x = newX;
            this.y = newY;
        }
    }
}

class Ray {
    constructor(rayAngle) {
        this.rayAngle = rayAngle;
    }
    render() {
        stroke("rgba(255, 0, 0, .3)");
        line(player.x,
            player.y,
            player.x + Math.cos(this.rayAngle) * 30,
            player.y + Math.sin(this.rayAngle) * 30);
    }
    cast() {

    }
}

const grid = new Map();
const player = new Player();
const rays = [];

function keyPressed() {
    if (keyCode == UP_ARROW) {
        player.walkDirection = +1;
    } else if (keyCode == DOWN_ARROW) {
        player.walkDirection = -1;
    } else if (keyCode == RIGHT_ARROW) {
        player.turnDirection = +1;
    } else if (keyCode == LEFT_ARROW) {
        player.turnDirection = -1;
    }
}

function keyReleased() {
    if (keyCode == UP_ARROW) {
        player.walkDirection = 0;
    } else if (keyCode == DOWN_ARROW) {
        player.walkDirection = 0;
    } else if (keyCode == RIGHT_ARROW) {
        player.turnDirection = 0;
    } else if (keyCode == LEFT_ARROW) {
        player.turnDirection = 0;
    }
}

function castAllRays() {
    let columnID = 0;
    let rayAngle = player.rotationAngle - (FOV_ANGLE / 2);
    rays.length = 0;
    for ( let i = 0; i < NUM_RAYS*0+1; i++ ) {
        const ray = new Ray(rayAngle);
        ray.cast();
        rays.push(ray);
        rayAngle += FOV_ANGLE / NUM_RAYS;
        columnID++;
    }
}

function setup() {
    createCanvas(WINDOW_WIDTH, WINDOW_HEIGHT);
}

function update() {
    player.update();
    castAllRays();
}

function draw() {
    update();
    grid.render();
    for ( const ray of rays ) {
        ray.render();
    }
    player.render();
}

draw();