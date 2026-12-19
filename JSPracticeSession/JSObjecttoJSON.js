// // let user={

// //     empName:"Nishant",
// //     age:30,
// //     status:"active",
// //     salary:35000.00

// // };

// // console.log(typeof user);

// // ///JS OBJECT TO JSON

// // let JSONVALUE=JSON.stringify(user);
// // console.log(JSONVALUE);
// // console.log(typeof JSONVALUE);

// let user=`{

//     "empName":"Nishant",
//     "age":30,
//     "status":"active",
//     "salary":35000.00

// }`;

// console.log(typeof user)

// let jsObject=JSON.parse(user);
// console.log(jsObject);
// console.log(typeof jsObject);



let userKeys=Object.keys(user);
let userValues=Object.values(user);
console.log(userKeys);
console.log(userValues);

let pairData=Object.entries(user);
console.log(pairData);

//console.log(user["Nishant"]);
let user={

empName:"Nishant",
age:30,
status:"active",
salary:35000.00
}
for(let emp in user)
{
    console.log (emp + "==>" +user[emp]);
}