// //What will be the output of the following code? 
// // let arr = [10, 20, 30]; 
// // console.log(arr.length); //3

// // let arr = [1, 2, 3];
// // let arr2 = [...arr]; 
// // console.log(arr2); 
// // console.log(typeof arr2);//[1,2,3]--... spread opeartor copies the array elements to another

// // let numbers = [5, 10, 15, 20]; 
// // console.log(numbers[1]); //10
// // console.log(numbers[4]); //undefined


// // let array=[1,2,3,4,5];
// // console.log(array.length);
// // array.unshift(10);// add one element at the starting of the array
// // console.log(array);
// // console.log(array.length);
// // array.shift();// removes 1 element at the end of the array
// // console.log(array);
// // console.log(array.length);

// //Write code to create an array using the Array constructor with values 100, 200, 300
// // let b=new Array(100,200,300);
// // console.log(b);

// //Write the output: 
// // let fruits = ['apple', 'banana', 'orange']; 
// // fruits.reverse(); 
// // console.log(fruits); //[ 'orange', 'banana', 'apple' ]

// // let c=Array.of("naresh", "ravi", "raj", "raghu","ravesh");
// // c.unshift("janaki");
// // console.log(c);

// //“Write code to remove the last two elements from this array: [['HTML', 'CSS', 'JavaScript', 'React', 'Node']”

// // let arr1=['HTML', 'CSS', 'JavaScript', 'React', 'Node'];
// // let c=arr1.pop();
// // let d=arr1.pop();
// // console.log(arr1);
// // console.log(c);
// // console.groupCollapsed(d);

// //Create two arrays and combine them using: 
// // Spread operator 
// // • concat() method 

// // let arr1=[1,2,3];
// // let arr2=[4,5,6];
// // let arr3=[...arr1,...arr2];
// // console.log(arr3)
// // let arr4=arr1.concat(arr2);
// // console.log(arr4)

// // Create an array of numbers and write code to: 
// // • Add 100 at the end 
// // • Add O at the beginning 
// // • Remove the first element 
// // • Print the final array 

// let array=[1,2,3,4,5];
// array.push(100);
// array.unshift('O');
// array.shift();
// console.log(array);

// // //. Write a program that: 
// // • Creates an array of 5 browser names 
// // • Uses a for...of loop to find if 'Chrome' exists 
// // • If found, print "Chrome browser found!" and stop the loop 


// let browser=['edge','opera','chrome','safari','ie'];
// for(let value of browser)
// {
//     if(value=="chrome")
//     {
//         console.log("Chrome browser found!");
//             break;
//     }

// }
// for(let index in browser)
// {
//  console.log(index)

// }
// //Create a function that takes an array of words and returns a sentence by joining them with spaces. Test with: (['I', 'love', 'JavaScript'] 


// // function test(arr)
// // {
// // //let arr=['I', 'love', 'JavaScript'];
// // let s=arr.join(" ");
// // console.log(s);
// // console.log(typeof s)
// // }
// // test(['I', 'love', 'JavaScript']);

// //3. Write a program that: 
// // • Creates an array of employee data with mixed data types (name, age, salary, isActive) • Prints each element with its index using for...in loop 
// // • Format: "Index 0: John" 

// let emp=[
// ["john",30,35000,true],
// ["sav",30,45666,true],
// ["bhab",30,12345,false]

// ]
// for(let index in emp)
// {
//     console.log("index " + index + "==>" + emp[index])
// };
// // //Create a shopping cart system:
// // • Start with an empty array 
// // • Add 3 items using push() 
// // • Remove the last item 
// // • Add an item at the beginning 
// // • Join all items with commas and print as "Shopping List: item1, item2, item3" 

// let shoppingCart=[];
// shoppingCart.push("Apple", "box","pen");
// shoppingCart.pop();
// shoppingCart.unshift("rag");
// console.log("Shopping Cart : "+ shoppingCart);

// //Name: Rahul 
// //Age: 25 
// //Course: Playwright Automation 
// //City: Delhi //

// // let Student={
// //     Name: "Rahul",
// //     Age: 25,
// //     Course:"Playwright Automation",
// //     City: "Delhi"
// // };
// // console.log(Student);
// // console.log(typeof Student);









let employee = { 
name: "John", 
age: 30, 
department: "QA", 
salary: 75000 
}; 

console.log("Employee Name: " + employee.name);
console.log("Employee Age: " + employee.age);
console.log("Employee department: " + employee.department);
console.log("Employee salary: " + employee.salary);
//console.log("Employee Name: " + name);

// let Student={
// Name: "Rahul",
// Age: 25,
// Course: "Playwright Automation",
// City: "Delhi"}

// console.log(Student)

//Print all the property values using console.log().

// 4.Add New Properties
// Given:
// let employee = {
// name: "John",
// age: 30,
// department: "QA"
// };
// Add the following properties:
// company: "ABC Technologies"
// experience: 6
// location: "Bangalore"
// Print the updated object.

let employee1 = {
name: "John",
age: 30,
department: "QA"
};
employee1.company="ABC Technologies";
employee1.experience=6;
employee1.location="Bangalore";
console.log(employee1);

// 5. Modify Object Properties
// Given:
// let employee = {
// name: "John",
// age: 30,
// salary: 60000

// };
// Perform the following:
// 1. Change age to 31.
// 2. Change salary to 75000.
// 3. Add designation: "Automation Tester".
// Print the updated object.

let employee2 = {
name: "John",
age: 30,
salary: 60000

};
employee2.age=31;
employee2.salary=75000;
employee2.desination="Automation Tester";
console.log(employee2);
// 6. Delete Object Properties
// Given:
let employee3 = {
name: "John",
age: 30,
department: "QA",
salary: 75000
};
delete employee3.salary;
console.log(employee3)


































