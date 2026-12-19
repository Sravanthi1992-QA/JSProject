// /*8. WAP to launch browsers using If-ElseIf and Switch-Case.
// Browser:
// Chrome, Firefox, Edge, Safari
// If the user passes the wrong browser, print:
// "Please pass the right browser name."*/

// let browser='wrong'
// switch(browser.toLowerCase().trim())
// {
//     case "chrome":
//           console.log("Launch browser chrome and run the scripts on chrome")
//         break;
//      case "firefox":
//           console.log("Launch browser firefox and run the scripts on firefox")
//         break;
//      case "edge":
//           console.log("Launch browser edge and run the scripts on edge")
//         break;
//      case "safari":
//           console.log("Launch browser safari and run the scripts on safari")
//         break;l
//     default:
//         console.log("Please pass the right browser name.");
// }

// let browser1="Safari";
		
// 		if(browser1==="chrome");
// 		{
// 			console.log("Launch the chrome browser and run the scripts on Chrome browser");
// 		}
// 		if(browser1=="Safari");
// 		{
// 			console.log("Launch the Safari browser and run the scripts on Safari browser");
// 		}
// 		if(browser=="Edge")
// 		{
// 			console.log("Launch the Edge browser and run the scripts on Edge browser");
// 		}
// 		if(browser=="chrome")
// 		{
// 			console.log("Launch the chrome browser and run the scripts on Chrome browser");
// 		}
// 		else
// 		{
// 		console.log("Please pass the right browser name.");
// 		}
		
// /*9. WAP to define the interest rate based on the Loan Type using Switch-Case.
// Loan Type:
// Car Loan, Housing Loan, Personal Loan, Education Loan
// For Housing Loan, if the user's salary is less than 35000 USD, print:
// "NOT APPLICABLE FOR Housing Loan"*/
// let LoanType="Housing Loan";
// let Salary = 35000;
// switch(LoanType)
// {
//     case "Car Loan":
//     console.log("The interest rate will be 15% for Car Loan");
//     break;
//     case "Housing Loan":
//         if(Salary>=35000)
//         {
//             console.log("Your Salary is applicable for Housing Loan and the interest rate will be 25% for Housing Loan");
//         }
//         else
//     console.log("NOT APPLICABLE FOR Housing Loan");
//     break;
//       case "Personal Loan":
//     console.log("The interest rate will be 10% for Personal Loan");
//     break;
//       case "Education Loan":
//     console.log("The interest rate will be 12% for Education Loan");
//     break;
// }

// /*10. Check whether a given year is a Leap Year using If-Else.
// Test Data:
// 2024 -> 2024 is a Leap Year
// 2023 -> 2023 is not a Leap Year*/

// let year=2024;
// if(year%4==0){
// console.log(`${year} --> ${year} is a Leap Year`);
// }
// else{
//     console.log(`${year} --> ${year} is not a Leap Year`);
// }

/*11. Find the Smallest Number Out of Three Numbers using If-Else.
Input 1: 45
Input 2: 12
Input 3: 78
Expected Output:
The smallest: 12*/

let i1=4;
let i2=12;
let i3=78;

if(i1<i2 && i1<i3)
{
    console.log(`The Smallest: ${i1}`);
}
if(i2<i1 && i2<i3)
{
    console.log(`The Smallest: ${i2}`);
}
else{
     console.log(`The Smallest: ${i3}`);
}

let a = 25;
let b = 78;
let c = 87;

if (a < b && a < c) {
    console.log(`A is smaller ${a}`);
} 
else if (b < a && b < c) {
    console.log(`B is smaller ${b}`);
} 
else {
    console.log(`C is smaller ${c}`);
}

/*12. Check Whether a Number is Divisible by Both 5 and 11 using If-Else.
Input: 55
Expected Output: 55 is divisible by both 5 and 11
Input: 25
Expected Output: 25 is not divisible by both 5 and 11*/

let number=25;
if(number%5==0 && number%11==0)
{
    console.log(`${number} is divisible by both 5 and 11`);
}
else
{
    console.log(`${number} is not divisible by both 5 and 11`);
}
/*13. Find Whether a Number is Positive, Negative, or Zero using If-Else-If.

25 -> Positive Number
-15 -> Negative Number
0 -> Zero*/

let num=25;
if(num>0)
{
    console.log(`${num} is a positive number`);
}
else if(num<0)
{
    console.log(`${num} is a negative number`);
}
else{
    console.log(`${num} is zero`);
}



