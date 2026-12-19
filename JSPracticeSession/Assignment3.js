console.log(5 ==5);//true
console.log(7 > 3);//true
console.log(2 < 1);//false

let x=25;
let y=15;
if (x>y){
console.log('x is greater');//will be printed
}
else {
console.log('y is greater');
}

let score=85;
if(score>=90) {
//     console.log('Grade A');
// }
// else{
//     console.log('Grade B');//will be printed
// }

// if (true) {
// console.log('always executed');//this one
// }
// else {
// console.log('never executed');
// }

// if (false) {
// console.log('not reachable v');
// }
// else {
// console.log('always executed');//this one
// }

// let isTestPassed = true;
// if (isTestPassed) {
// console.log('test passed');// this will be printed
// }
// else {
// console.log('test failed');
// }

// let isVisible = false;
// if (isVisible) {
// console.log('element is visible');
// }
// else {
// console.log('element is hidden');//will be printed
// }

// let isLoggedln = true;
// let haspermission = false;
// if (isLoggedln) {
// console.log('user logged in');//this one
// }
// if (haspermission) {
// console.log('access granted');
// }
// else {
// console.log('access denied');//this one
// }

// let numl = 5;
// let num2 = "5";
// console.log(numl== num2);//true
// console.log(numl=== num2);//false

// let value1 = 0;
// let value2 ="0";
// console.log(value1 ==value2);//true
// console.log(value1 ===value2);false

// console.log(true == 1)//true
// console.log(true===1)//false
// console.log(false ==0)//true
// console.log(false ===0)//false

// console.log(""==0);//true
// console.log(""=== 0);//false
// console.log([]==0);//true
// console.log([]=== 0);//false

// console.log(null== undefined);//true
// console.log(null ===undefined);///false

// console.log(typeof null);//objecct
// console.log(typeof undefined);//undefined

// if (null=== undefined) {
// console.log('they are strictly equal');
// }
// else {
// console.log('they are not strictly equal');//this will be printed
// }
// if (null == undefined) {
// console.log('they are loosely equal');//this will be printed
// }
// else {
// console.log('they are not loosely equal');
// }

// let data= null;
// if (data ===null) {
// console.log('data is null');// this will  e printed
// }
// else {
// console.log('data has value');
// }
// let browser='firefox';
// if (browser=== 'chrome') {
// console.log('launch chrome');
// }
// if (browser=== 'firefox') {
// console.log('launch firefox');
// }
// if (browser=== 'edge') {
// console.log('launch edge');
// }
// else {
// console.log('unsupported browser');
// }

let browser = 'firefox';
if (browser=== 'chrome') {
console.log('launch chrome');
}
else if (browser=== 'firefox') {
console.log('launch firefox');
}
else if (browser=== 'edge') {
console.log('launch edge');
}
else {
console.log('unsupported browser');
}

let environment = 'staging';
if (environment=== 'dev') {
console.log('development environment');
}
if (environment=== 'staging') {
console.log('staging environment');
}
if (environment ==='prod') {
console.log('production environment');
}
else {
console.log('unknown environment');
}

let testStatus ='pass';
let executionTime= 5;
if (testStatus ==='pass') {
console.log('test passed');//this will get printed
}
else if (testStatus=== 'fail') {
console.log('test failed');
}
else {
console.log('test skipped');
}
if (executionTime > 10) {
console.log('slow execution');
}
else {
console.log('fast execution');//this will get printed
}

let userName = "";
let userAge = 0;
if (userName ===""){
console.log('empty username');//this will get printed
}
if (userAge=== 0) {
console.log('zero age');//this will get printed
}
if (userName ===userAge) {
console.log('username equals age');
}
if (userName ===userAge) {
console.log('username strictly equals age');
}

let device= 'mobile';
if (device ==='desktop') {
console.log('desktop view');
}
else if (device=== 'mobile') {
console.log('mobile view');//this will be printed
}
else if (device ==='tablet') {
console.log('tablet view');
}
else {
console.log('unknown device')
}