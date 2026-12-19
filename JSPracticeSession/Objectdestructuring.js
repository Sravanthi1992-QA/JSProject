// // let emp={
// //     empName:"nishant",
// //     age:30,
// //     city:"bangalore"
// // };

// // console.log("empName : ==>" +emp.empName);
// // console.log("age : ==>" +emp.age);
// // console.log("city : ==>" +emp.city);

// // let{empName:eName,city:eCity,age:eAge}=emp; //Object destructuring
// // console.log(eName,eCity,eAge);


// //default values

// let emp={
//     eName:"Nisha"
// }
// let {eName, city="Delhi"}=emp
// console.log(eName,city)
//destructing function parameters
// let employee={
//      empName:"nishant",
//      age:30,
//     city:"bangalore"
//  };
//  function printEmpData(objName)
//  {
//     console.log(objName.age);
//  }
//  printEmpData(employee);

//   function printEmpData2({city})
//  {
//     console.log(city);
//  }
//  printEmpData2(employee);
let employee={
     empName:"nishant",
     age:30,
    city:"bangalore"
 };
 let{empName:eName, age:eAge,city:eCity}=employee;
 console.log({eName, eAge,eCity});