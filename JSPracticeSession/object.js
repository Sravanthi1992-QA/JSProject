4
console.log(typeof user);//user is a obj reference variable and right side one is object

console.log(user);
console.log(user.empName + ":" + user.age);
console.log(user['empName'] + ":" + user['age']);
console.log(`${user.status} : ${user.salary}`);

user.city="Hyd";
user.pincode=456789;
console.log(user);
delete user.salary;
console.log(user);


for(let emp in user)
{
   // console.log(emp + "==>" + user[emp]);
    console.log(user[emp]);
}
