// // // const products = [
// // // { name: "Laptop", price: 80000 },
// // // { name: "Mouse", price: 1500 },
// // // { name: "Keyboard", price: 3000 },
// // // { name: "Monitor", price: 20000 }
// // // ];
// // // let a=products.reduce((total,ele)=>(total=ele.price+total),0);
// // // console.log(a);
// // const employees = [
// // { name: "John", salary: 55000 },
// // { name: "David", salary: 85000 },
// // { name: "Sarah", salary: 95000 },
// // { name: "Mike", salary: 65000 }
// // ];
// // let a=employees.reduce((total,ele)=>(total=total+ele.salary),0);
// // let b=a/employees.length;


// // console.log(a);
// // console.log(b);
// // // let a=employees.reduce((current,max)=>
// // // {
// // //     return current.salary>max.salary ? current:max
// // // });
// // // console.log(a);

// const employees = [
// { name: "John", department: "IT", salary: 60000 },
// { name: "David", department: "HR", salary: 50000 },
// { name: "Sarah", department: "IT", salary: 90000 },
// { name: "Mike", department: "HR", salary: 70000 },
// { name: "Alex", department: "IT", salary: 80000 }
// ];

// let a= employees.filter((ele)=> ele.department=="IT").reduce((total,ele)=>(total+ele.salary),0);
// console.log(a);

const employees = [
{ name: "John", age: 28, department: "IT", salary: 60000 },
{ name: "David", age: 35, department: "HR", salary: 50000 },
{ name: "Sarah", age: 30, department: "IT", salary: 90000 },
{ name: "Mike", age: 25, department: "Finance", salary: 70000 },
{ name: "Alex", age: 32, department: "IT", salary: 80000 }
];

let a=employees.filter((ele)=> ele.age>30).reduce((total,ele)=>(total+ele.salary),0);
console.log(a);
let e= employees.map((ele)=>ele.name.toUpperCase());
console.log(e);

// let a=employees.map((ele)=>ele.name);
// console.log(a);
// let b=employees.filter((ele)=>ele.salary>70000);
// console.log(b);
// let c=employees.filter((ele)=>ele.department=="IT").reduce((total,ele)=>(total+ele.salary),0);
// console.log(c);
// let d=employees.reduce((max,current)=>Math.max(max,current.salary));
// console.log(d);
// let e=employees.reduce((max,current)=>
// {
//     return current.salary>max.salary ? current:max
// });
// console.log(e);

// let c=employees.reduce((total,ele)=>(total+ele.salary),0);
// let d=c/employees.length;
// console.log(d);



