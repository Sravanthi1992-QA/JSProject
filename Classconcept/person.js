class Employee
    {
        constructor(empName, age)
        {
            this.empName=empName;
            this.age=age;
        }

    printSalary()
    {
        console.log("Nishant earning 5l");
    }
    idValue=function()//anonymous function
    {
        console.log("This is an ananymous function");
    }
   a= (()=>
    {
        console.log("This is a Arrow function");
    })
    }
let emp1=new Employee("nishant", 38);
console.log(emp1.empName);
console.log(emp1.age);
emp1.printSalary();
emp1.idValue();//You can't have let variable inside class
emp1.a();

