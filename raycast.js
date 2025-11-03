const TILE_SIZE = 32;
const MAP_ROWS = 11;
const MAP_COLS = 15;
const WINDOW_WIDTH = MAP_COLS * TILE_SIZE;
const WINDOW_HEIGHT = MAP_ROWS * TILE_SIZE;
const FOV_ANGLE = 60 * (Math.PI / 180);
const WALL_STRIP_WIDTH = 1;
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
        if (x < 0 || y < 0 || x >= WINDOW_WIDTH || y >= WINDOW_HEIGHT) {
            return true;
        }
        const gridX = Math.floor(x / TILE_SIZE);
        const gridY = Math.floor(y / TILE_SIZE);
        if (gridX >= MAP_ROWS || gridY >= MAP_COLS)
            return true;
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
        return ;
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
        this.wallHitX = 0;
        this.wallHitY = 0;
        this.distance = 0;
        let wasHitVertical = false;
        this.isRayFacingDown = this.rayAngle > 0 && this.rayAngle < Math.PI;
        this.isRayFacingUp = !this.isRayFacingUp;
        this.isRayFacingRight = this.rayAngle < .5 * Math.PI || this.rayAngle > 1.5 * Math.PI;
        this.isRayFacingLeft = !this.isRayFacingRight;
    }
    render() {
        stroke("rgba(255, 0, 0, .3)");
        line(player.x,
            player.y,
            this.wallHitX,
            this.wallHitY);
    }
    cast(columnID) {
        let xIntersept, yIntersept;
        let xStep, yStep;
        let foundHorzWallHit = false;
        let horzWallHitX = 0, horztWallHitY = 0;
        yIntersept = Math.floor(player.x / TILE_SIZE) * TILE_SIZE + +this.isRayFacingDown * TILE_SIZE;
        xIntersept =
            player.x + (yIntersept - player.y) / Math.tan(this.rayAngle);
        yStep = TILE_SIZE * (1 - +this.isRayFacingUp * 2);
        xStep = TILE_SIZE / Math.tan(this.rayAngle);
        xStep = (1 - +(this.isRayFacingRight && xStep < 0) * 2) * (1 - +(this.isRayFacingLeft && xStep > 0)*2);
        let nextHorzTouchX = xIntersept;
        let nextHorzTouchY = yIntersept;
    
        while (nextHorzTouchX >= 0 && nextHorzTouchX <=  WINDOW_WIDTH && nextHorzTouchY >= 0 && nextHorzTouchY <= WINDOW_HEIGHT) {
            if (grid.hasWallAt(nextHorzTouchX, nextHorzTouchY - +this.isRayFacingUp)) {
                foundHorzWallHit = true;
                horzWallHitX = nextHorzTouchX;
                horztWallHitY = nextHorzTouchY;
                stroke("red");
                line(player.x, player.y, horzWallHitX, horztWallHitY);
                break;
            } else {
                nextHorzTouchX += xStep;
                nextHorzTouchY += yStep;
            }
        }

        let foundVertWallHit = false;
        let vertWallHitX = 0, vertWallHitY = 0;
        xIntersept = Math.floor(player.x / TILE_SIZE) * TILE_SIZE + +this.isRayFacingRight * TILE_SIZE;
        yIntersept =
            player.y + (xIntersept - player.y) * Math.tan(this.rayAngle);
        xStep = TILE_SIZE * (1 - +this.isRayFacingLeft * 2);
        yStep = TILE_SIZE * Math.tan(this.rayAngle);
        yStep = (1 - +(this.isRayFacingUp && yStep > 0) * 2) * (1- +(this.isRayFacingDown && yStep < 0)*2);

        let nextVertTouchX = xIntersept;
        let nextVertTouchY = yIntersept;
     
        while (nextVertTouchX >= 0 && nextVertTouchX <=  WINDOW_WIDTH && nextVertTouchY >= 0 && nextVertTouchY <= WINDOW_HEIGHT) {
            if (grid.hasWallAt(nextVertTouchX- +this.isRayFacingLeft, nextVertTouchY)) {
                foundVertWallHit = true;
                vertWallHitX = nextVertTouchX;
                vertWallHitY = nextVertTouchY;
                stroke("red");
                line(player.x, player.y, vertWallHitX, vertWallHitY);
                break;
            } else {
                nextVertTouchX += xStep;
                nextVertTouchY += yStep;
            }
        }
        const horzHitDistance = foundHorzWallHit ? distanceBetweenPoints(player.x, player.y, horzWallHitX, horztWallHitY): Number.MAX_VALUE;
        const vertHitDistance = foundVertWallHit ? distanceBetweenPoints(player.x, player.y, vertWallHitX, vertWallHitY): Number.MAX_VALUE;
        this.wasHitVertical = (horzHitDistance < vertHitDistance);
        this.wallHitX = this.wasHitVertical ? horzWallHitX: vertWallHitX;
        this.wallHitY = this.wasHitVertical ? horzWallHitX: horztWallHitY;
        this.distance = this.wasHitVertical ? horzHitDistance: vertHitDistance;
        this.wasHitVertical = !this.wasHitVertical;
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

function distanceBetweenPoints(x1, y1, x2, y2) {
    return Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1));
}

function castAllRays() {
    let columnID = 0;
    let rayAngle = player.rotationAngle - (FOV_ANGLE / 2);
    rays.length = 0;
    for ( let i = 0; i < NUM_RAYS; i++ ) {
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

function normalizeAngle(angle) {
    angle = angle % (Math.PI * 2);
    if (angle < 0)
        angle += Math.PI * 2;
    return angle;
}

draw();