import defaultCarSprite from "./assets/car.png"

export type Direction = "left" | "right";

export type Vector2 = {
    x: number,
    y: number
}

export interface CarPreset {
    sprite: string,
    angleForce: number,
    brakeForce: number
}

interface objectPreset {
    sprite: string,
    velocityMultiplier: number,
    pos: Vector2;
    size: number
}

export interface mapInfo {
    mapWidth: number,
    mapSpawn: Vector2,
    obstacles: [objectPreset] 
}

export const directionKeys = {
    left: "KeyA",
    right: "KeyD"
}

export const defaultCar : CarPreset = {
    sprite: defaultCarSprite,
    angleForce: 20,
    brakeForce: 20
}

export const defaultObstacle : objectPreset = {
    sprite: '<div class="block"></div>',
    velocityMultiplier: 0,
    pos: {x:0,y:0},
    size: 10
}