// //3 ways to declare the Arrays
// //In JS there is no concept of Static Arrays
// let a=[];// --> empty Array declafration
// let arr=[3,8,9];
// console.log(arr.length);
// console.log(arr[1]);
// console.log(arr[0]);
// console.log(arr[2]);
// arr[10]=100;
// console.log(arr);

// let b=[100,200,300,400];
// console.log(b.length);

// //we can add elements to the Array at the run time
// b.push(100);// appends new element to the end of an array, and returns the new
// b.length();
// //Quick Imp methods to apply arrays..

// let empName=["Nishant", "Priya", "Ravi", "Raghu"];
// console.log(empName);
// empName.reverse();
// console.log(empName);

let arr1=[1,2,3,4];
let arr2=[8,9,6,5]
let arr3=[...arr1,...arr2];
console.log(arr3);

let number=[1,2,4,4,5,6,8,9];
let number1=number.slice(2,5);
console.log(number1)
let number2=number.slice(-5);
let number3=number.slice(3);
console.log(number2);
console.log(number3);

//let message = ["hi","this","is","javascript"]
//let reverse =["ih", "siht", "si", "tpircsavaj"]

let message = ["hi","this","is","javascript"];
console.log(message[0]);









