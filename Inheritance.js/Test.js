import {BMW, car} from "./car.js";
let b=new BMW();
b.start();
b.autoParking();
b.stop();
console.log(b.speed);


let c=new car();
console.log(c.speed);
c.start();
c.stop();
c.refuel();
