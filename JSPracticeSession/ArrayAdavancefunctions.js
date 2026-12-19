// // // // //const numbers = [2, 4, 6, 8, 10];
// // // // const numbers1=numbers.map((ele)=>ele*ele)
// // // // console.log(numbers1);

// // // // const names = ["nishant", "rahul", "amit", "priya"];
// // // // const names1=names.map((ele)=>ele.toUpperCase());
// // // // console.log(names1);

// // // // const numbers = [10, 20, 30, 40, 50];
// // // // const num1=numbers.map((ele)=>ele+10);
// // // // console.log(num1);

// // // // const employees = [
// // // // { name: "John", salary: 50000 },
// // // // { name: "David", salary: 60000 },

// // // // { name: "Sarah", salary: 70000 }
// // // // ];

// // // // let a=employees.map((ele)=>ele.name);

// // // // console.log(a);
// // // // console.log(JSON.stringify(a));
// // // /*Find Even Numbers
// // // Given:
// // // const numbers = [10, 15, 20, 25, 30, 35, 40];
// // // Use filter() to return only even numbers.
// // // Expected Output:
// // // [10, 20, 30, 40]*/
// // // // const numbers = [10, 15, 20, 25, 30, 35, 40];
// // // // let a=numbers.filter((ele)=>
// // // // {
// // // //     if(ele%2==0)
// // // //     {
// // // //         return ele;
// // // //     }
// // // // })
// // // // console.log(a);
// // // /*Find Numbers Greater Than 50
// // // Given:
// // // const numbers = [25, 60, 45, 80, 30, 90, 55];
// // // Return numbers greater than 50.
// // // Expected Output:
// // // [60, 80, 90, 55]*/
// // // // const numbers = [25, 60, 45, 80, 30, 90, 55];
// // // // let a=numbers.filter((ele)=>ele>50);
// // // // console.log(a);
// // // // const users = [
// // // // { name: "John", active: true },
// // // // { name: "David", active: false },
// // // // { name: "Sarah", active: true },
// // // // { name: "Mike", active: false }
// // // // ];
// // // // let a=users.filter((ele)=>
// // // // {
// // // //     if(ele.active==true)
// // // //     {
// // // //         return ele.name;
// // // //     }
// // // // });
// // // // console.log(a);

// // // const employees = [
// // // { name: "John", salary: 50000 },
// // // { name: "David", salary: 75000 },
// // // { name: "Sarah", salary: 90000 },
// // // { name: "Mike", salary: 55000 }
// // // ];
// // // let b=employees.filter((ele)=>ele.salary>60000);
// // // console.log(b);

// // // const numbers = [10, 20, 30, 40, 50];
// // // let a=numbers.reduce((total,ele)=>(total=total+ele),0);
// // // console.log(a);

// // // const numbers = [45, 78, 23, 90, 56, 12];
// // // let c=numbers.reduce((max, current)=>Math.max(max,current));
// // // console.log(c);

// // // const employees = [
// // // { name: "John", salary: 50000 },
// // // { name: "David", salary: 60000 },
// // // { name: "Sarah", salary: 70000 }
// // // ];
// // // let c=employees.reduce((total,ele)=>total=(total+ele.salary),0);
// // // console.log(c);

// // const numbers = [1, 2, 2, 3, 1, 4, 2, 3, 3];
// // let count = {};

// // for (let current of numbers) {
// //     count[current] = (count[current] || 0) + 1;
// // }

// // console.log(count);








































const employees = [
{ name: "John", salary: 50000 },
{ name: "David", salary: 80000 },
{ name: "Sarah", salary: 95000 },
{ name: "Mike", salary: 45000 }
];

let total= employees.filter((ele)=>ele.salary>60000).reduce((total,ele)=>(total=ele.salary+total),0)
console.log(total);






// const numbers = [1, 2, 3, 4, 5, 6, 7, 8];
// let a=numbers.filter((ele)=>ele%2==0).map((ele)=>ele*ele);
// console.log(a);








