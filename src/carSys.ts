import {type CarPreset, type Direction, type Vector2, type mapInfo} from "./consts"

export default class CarSystem {

    public preset: CarPreset;
    public readonly pos: Vector2;
    public velocity: number;
    public readonly map: mapInfo;
    private readonly FPS: number;

    constructor(carPreset : CarPreset, velocity : number, gameFPS : number, mapInfo : mapInfo) {
        this.preset = carPreset;
        this.FPS = gameFPS;
        this.map = mapInfo;
        this.pos = this.map.mapSpawn;
        this.velocity = velocity;
    }

    public turnCar(d: Direction) : void {
        let deltaX : number = this.pos.x;
        if(d == "right"){
            deltaX += this.preset.angleForce;
        } else {
            deltaX +=  -1 * this.preset.angleForce;
        }

        deltaX /= this.FPS;
        this.pos.x += deltaX;
    }

    public carColisionSafe() : boolean {
        this.map.obstacles.forEach(object => {
            const oX : number = object.pos.x;
            const oY : number = object.pos.y;

            const cX : number = this.pos.x;
            const cY : number = this.pos.y;

            const distance = Math.abs( Math.sqrt( (cX-oX)^2 + (cY - oY)^2 ) );

            if(distance < object.size){return false;}
        })
        return true;
    }
}

