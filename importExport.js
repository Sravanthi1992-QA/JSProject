import {days,add,a,func} from "./importandExport.js"
console.log(days);
let d=add(3,4)
console.log(d);
let b=a(9,1);
func();

import * as user from "./importandExport.js"
console.log(user.days)
console.log(user.add(6,9));
console.log(user.a(8,8));
let c=a(9,1);
user.func();


