// let employee = {
// name: "John",
// age: 30,
// address: {
// city: "Bangalore",
// state: "Karnataka",
// country: "India"
// }
// };

// //Print:
// //Employee Name
// //City
// //State
// //Country
// console.log("EmpName : " + employee.name);
// console.log("City : " + employee.address.city);
// console.log("State : " + employee.address.state);
// console.log("Country : " + employee.address.country);

// let student = {
// name: "Rahul",
// course: {
// name: "Playwright Automation",
// duration: "3 Months",
// mode: "Online"
// }
// };
// console.log("Studentname : " + student.name);
// console.log("name : " + student.course.name);
// console.log("Duration : " + student.course.duration);
// console.log("mode : " + student.course.mode);
// console.log(student)

// // let employee3 = {
// // name: "John",
// // address: {
// // city: "Delhi",
// // state: "Delhi"
// // }

// // };
// // //Change: city → Mumbai state → Maharashtra Print the updated object.
// // //console.log(employee3);
// // employee3.address.city='Mumbai';
// // employee3.address.state="Maharashtra";
// // console.log(employee3);
// let employee1 = {
// name: "John",
// address: {
// city: "Delhi"
// }
// };
// employee1.address.state="Delhi";
// employee1.address.country="India";
// employee1.address.pincode=110001;
// console.log(employee1);

// let employee1 = {
// name: "John",
// company: {
// name: "ABC Technologies",
// location: {
// city: "Bangalore",

// state: "Karnataka",
// country: "India"
// }
// }
// };
// //Print:
// console.log("Employee Name ==> " + employee1.name);
// console.log("Company Name ==>  " + employee1.company.name);
// console.log("City ==>  " + employee1.company.location.city);
// console.log("State ==>  " + employee1.company.location.state);
// console.log("Country ==>  " + employee1.company.location.country);

// // let employee4= {
// // name: "John",
// // personalDetails: {
// // age: 30,
// // gender: "Male"
// // },
// // professionalDetails: {
// // designation: "Automation Tester",
// // experience: 6
// // }
// // };
// // console.log(employee4)

let employee = {
"name": "John",
"age": 30
}
console.log(typeof employee)

let jsonData = '{"name":"John","age":30,"department":"QA"}';
let Object=JSON.parse(jsonData);
console.log(Object);
console.log(Object.name);
console.log(Object.age);
console.log(Object.department);

let emp = {
name: "John",
age: 30,
department: "QA"

};

let String=JSON.stringify(emp);
console.log(String);








