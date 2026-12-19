let user={

    empName:"Nishant",
    age:30,
    status:"active",
    salary:35000.00

};

// console.log(user);
// user.empName ="Nisha";
// console.log(user);
// Object.freeze(user);
// user.city="Pune";
// user.empName="Ravi";
// delete user.age;
// console.log(user);

Object.seal(user);
//user.city="Pune";
console.log(user);
user.empName="Nirmal";
console.log(user);