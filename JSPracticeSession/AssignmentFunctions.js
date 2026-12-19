// function getSum(num1,num2)
// {
//     let sum=num1+num2;
//     return sum;
// }
// console.log(getSum(24,86));

// /**
//  * 
//  * @param {string} browser 
//  * @returns 
//  */
// function getBrowserName(browser)
// {
//        return browser.toUpperCase();
// }
// console.log(getBrowserName("chrome"));

// /**
//  * 
//  * @param {string} firstName 
//  * @param {string} lastName 
//  * @returns 
//  */

// function getFullName(firstName, lastName)
// {
//     return firstName.concat(" ", lastName);
// }
// console.log(getFullName("Nishant", "Goel"));


// // Create a function named findGreatestNumber(num1, num2, num3) that
// // returns
// // the greatest of three numbers.
// // Example:
// // console.log(findGreatestNumber(25, 78, 87));
// // Expected Output:
// // 87

// function findGreatestNumber(num1, num2, num3)
// {
//     if(num1>num2>num3)
//     {
//         return num1;

//     }
//      if(num2>num3>num1)
//     {
//        return num2;

       
//     }
//      else{
//              return num3;
//         }
// }

// let greatest =console.log(findGreatestNumber(25, 78, 87));

// //Convert the following requirement into a function expression:
// //Create a function that accepts two numbers and returns their multiplication.
// let mul=function multiplication(a,b)
// {
//     return a*b;
// }
// //let result=console.log(mul(2,3));

// /*Create a function expression named checkPositiveOrNegative that
// accepts
// a number and prints whether it is:
// Positive
// Negative
// or Zero*/

// let result=function checkPositiveOrNegative(a)
// {
//      if(a>0)
//      {
//         return "positive";
//      }
//      if(a<0)
//      {
//         return "negative";
//      }
//      else{
//         return "zero";
//      }
// }
// let res=console.log(result(0));