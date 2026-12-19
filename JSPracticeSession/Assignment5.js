// /*Input the 1st number: 25
// Iput the 2nd number: 78
// Input the 3rd number: 87
// Expected Output:
// The greatest: 87*/

// let a=25;
// let b=78;
// let c=87;
// if(a>b>c)
// {
//     console.log(`A is greater ${a}`);
// }
// if(b>a>c)
// {
//      console.log(`B is greater ${b}`);
// }
// else
// {
//     console.log(`C is greater ${c}`)
// }

/*Input the 1st number: 25
Input the 2nd number: 78
Input the 3rd number: 87
Input the 4th number: 97
Expected Output:
The greatest: 97*/
let a=25;
let b=78;
let c=87;
let d=97;
if(a>b>c>d)
{
    console.log(`The Greatest: 25`);
}
if(b>a>c>d)
{
     console.log(`The Greatest: 78`);
}
if(c>a>b>d)
{
    console.log(`The Greatest : 87`)
}
else{
     console.log(`The Greatest : 97`)
}

/* Write a JavaScript program to test whether a number is positive or negative.
Test Data:
Input number: 35
Expected Output: Positive number
Input number: -11
Expected Output: Negative number*/

let x=-23;
if(x>0)
{
    console.log("Positive Number");
}
else{
    console.log("Negative Number");
}

//WAP to check whether a number is odd or even using If-Else.

let z=3;
if(z%2==0)
{
    console.log(`${z} is a even number`);
}
else{
    console.log(`${z} is a odd number`);
}

/*5. WAP to check whether the given alphabet character is a Vowel or Consonant using
Switch-Case.*/

let letter = "D";
switch(letter.toLowerCase().trim())
{
    case "e" :
    console.log("e is a voewl");
    break;
  
    case "i" :
    console.log("i is a voewl");
    break;

     case "o" :
    console.log("o is a voewl");
      break;
   

     case "a" :
    console.log("a is a voewl");
     break;

     case "u" :
    console.log("u is a voewl");
     break;

    default:
        console.log("The Letter is consonant");
    break;

}

/*6. WAP to run your test cases in a specific environment such as QA, Stage, Dev, UAT, or
Prod using Switch-Case.*/

let env = "Prod";
switch(env.toUpperCase().trim())
{
    case "QA" :
    console.log("Run the scripts in QA environment");
    break;
  
    case "STAGE" :
    console.log("Run the scripts in Stage environment");
    break;

     case "DEV" :
    console.log(`Run the scripts in Dev environment`);
      break;
   

     case "PROD" :
    console.log(`Run the scripts in Prod environment`);
     break;

     case "UAT" :
    console.log("Run the scripts in UAT environment");
     break;

    default:
        console.log("The Given Env is not supported to run the scripts");
    break;

}
/*7. WAP to book a specific type of car from the Uber app using Switch-Case.
Car Type:
Mini, Sedan, SUV, Premium

If the user passes the wrong car type, print:
"Please select the right car type."*/

let cartype = "minis";
switch(cartype.toLowerCase().trim())
{
    case "mini" :
    console.log("mini car is booked and 4 mem travel with the booked car");
    break;
  
    case "sedan" :
    console.log("Sedan car is booked and 7 mem travel with the booked car");
    break;

case "suv" :
    console.log(`suv car is booked and 9 mem travel with the booked car`);
      break;

 case "prime" :
    console.log(`Prime car is booked and 5 mem travel with the booked car`);
      break;
    default:
        console.log("Please select the right car type.");
    break;

}