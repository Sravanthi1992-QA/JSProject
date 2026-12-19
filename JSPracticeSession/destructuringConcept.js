//concept of destructing in traditional way
let arr=["nishant", 30, "Active"];
console.log(arr[0]);
console.log(arr[1]);
console.log(arr[2]);
console.log(arr[3]);

//destructuring with modern way
// let[empName,age,country]=arr
// console.log(empName,age,country);

//with rest parameters
let arr2=["nnish", 30, "bang"," india"];
let[empName,...others]=arr2;
console.log(empName);
console.log(others);