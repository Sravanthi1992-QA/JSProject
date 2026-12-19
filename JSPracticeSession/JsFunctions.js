// // // //Create a function expression named getMessage that returns:
// // // //Welcome to JavaScript Functions

// // // let message=function getMessage()
// // // {
// // //     return "Welcome to JavaScript Functions";
// // // }
// // // let mes=console.log(message());

// // // What will happen if you try to call a function expression before it is
// // // initialized?
// // // Try the following code and observe the result:
// // console.log(addNumbers(10, 20));

// // let addNumbers = function(a, b) {
// // return a + b;
// // };
// // // Convert the following normal function into an arrow function:
// // // function add(a, b) {
// // // return a + b;
// // // }
// // // Call the function with different values.

// // let res=((a,b)=>a+b);
// // console.log(res(2,3));


// // let res1=((a)=>a*a);
// // console.log(res1(66));

// // let res2=((ele)=>
// // {
// //     if(ele%2==0)
// //     {
// // //         console.log("true")
// // //     }
// // //     else{
// // //         console.log("false")
// // //     }
// // // })
// // // res2(6);
// // // /**
// // //  * 
// // //  * @param {string} ele 
// // //  * @returns 
// // //  */
// // // let convertToUpperCase=((ele)=>
// // // {
// // //     return ele.toUpperCase();
// // // })
// // // let convertToUpperCase1=console.log(convertToUpperCase("javascript"));


// // /*Create a function named greetUser(name = "Guest") that prints:
// // Hello <name>
// // Call it in the following ways:
// // greetUser("Nishant");
// // greetUser();
// // Expected Output:
// // Hello Nishant
// // Hello Guest*/

// // function greetUser(name = "Guest")
// // {
// //     console.log("Hello "+name);
// // }
// // greetUser("Nishant");
// // greetUser();

// function calculateInterest(principal, rate = 10)
// {
//     let interest=(principal * rate) / 100;
//     console.log(interest);
// }
// calculateInterest(8,90);
// calculateInterest(8);

// /*Create a function named processUser(name, callback).
// The function should first print:
// Processing user: <name>
// Then execute the callback.
// Example:
// processUser("Nishant", function() {
// console.log("User processed successfully");
// });*/

// // function processUser(name, callback)
// // {
// //     console.log("Processing User :" +name)
// //     callback();
// // }
// //  processUser("Nishant", (()=>
// //  {
// //  console.log("User processed successfully");
// // }));
// /*Create a function named .
// Pass another function as a callback to perform an operation.
// Test it for:
// Addition
// Subtraction
// Multiplication*/

// let sum=((num1,num2)=>num1+num2);
// let sub=((num1,num2)=>num1-num2);
// let mul=((num1,num2)=>num1*num2);
// //let div=((num1,num2)=>num1/num2);
// function calculate(num1, num2, functionaName)
// {
//    let res= functionaName(num1, num2);
//    return res;
// }
// let sum1= console.log(calculate(50,29, sub));

/*Create a function named greet(name, callback).
The function should print:
Hello <name>

After that, execute the callback which prints:
Welcome to NLTECH Trainings*/
function greet(name, callback)
{
    console.log("Hello :"+name );
    callback();
}
greet("Nishant", (()=>
{
    console.log("Welcome to NLTECH Trainings");
}));

function loginUser(callback)
{
    console.log("User Logged In Successfully");
    callback();
}
loginUser(function openDashboard()
{
        console.log("Dashboard Opened Successfully");
})


function startTest()
{
    
}

