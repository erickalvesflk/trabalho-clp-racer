import {type mapInfo, defaultCar, defaultObstacle} from "./consts"
import "./carSys"
import CarSystem from "./carSys";

let app = document.querySelector("div#app");
const map : mapInfo = {
  mapWidth: 500,
  mapSpawn: {x: 0, y: 20},
  obstacles: [defaultObstacle]
}
let car = new CarSystem(defaultCar, 20, 30, map);
