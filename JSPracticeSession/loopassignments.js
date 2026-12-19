// //let m=1;
// for(let m=1;m<=10;m++)
// {
//     console.log(m);
//     //m++;
//     if(m==7)
//     {
//         console.log("Bye, See you tomorrow");
//         break;
//     }
// }
// let m=1;
// while(m<=10)
// {
//     console.log(m);
//      m++;
//      if(m==7)
//      {
//         console.log("Bye, See you tomorrow");
//         break;
//      }
  
// }
// /*12. Print Numbers from 1 to 100
// Write a JavaScript program to print numbers from 1 to 100 using a for loop.*/

// for(let i=1;i<=100;i++)
// {
//     console.log(i);
    
// }

// /*13. Print Numbers Divisible by 3
// Write a JavaScript program to print all numbers between 1 and 100 that are divisible
// by 3.
// Expected Output:
// 3
// 6
// 9
// 12
// ...
// 99*/

// // for(let i=1;i<=100;i++)
// // {
// //     if(i%3==0 && i%5==0)
// //     {
// //         console.log(i);
// //     }
// // }

// let i=1;
// let sum=0;
// for(let i=1;i<=100;i++)
// {
//   sum=sum+i;
//    //console.log(j);
    
// }
// console.log(sum);


let m=1;
for(let j=1;j<=5;j++)
{
    //let m=1;
   m=m*j;
   
    
}
console.log(m);

/*17. Reverse a Number
Write a JavaScript program to reverse a given number using a loop.
Test Data:
Input: 12345
Expected Output:
54321*/

// let x=12345;
// for(c=0;i<=x.)
// console.log("12345".charAt(5))

// let x=12345;
// let rev=0;
// let str=x.toString();
// console.log(str);
// let y=console.log(str.length);
// //console.log(y);

// for(let i=str.length-1;i>0;i--)
// {
//     let digit=i%10;
//     rev=rev+digit
// }
// console.log(rev);

// //x=console.log(countdigits(12345));
// // for(let i<x.digit
// // let digit=x%10;
// // rev=rev+digit;
// // console.log(rev);

// let n = 12345;
// //let count = 0;
// let reverse='';

// for (let i = n.toString().length;i>=1; i--){
//    // count++;
//  reverse=reverse+i.toString();


// }
// console.log(reverse);
// n.valueOf(12345);

let n = 12345;
let reverse = 0;

while (n > 0) {
    let digit = n % 10;
    //console.log(digit);
    reverse = reverse * 10 + digit;
   n = parseInt(n / 10);
   console.log(n);
}

console.log(reverse);


/*18. Count the Number of Digits
Write a JavaScript program to count the number of digits in a given number.
Test Data:
Input: 123456*/


let input=123456;
console.log(input.toString().length);
let rev=0;
while(input>0)
{
    let digit=input%10;
    rev=rev*10+digit;
    input=parseInt(input/10);
}
console.log(rev);

/*19. Print a Multiplication Table
Write a JavaScript program to print the multiplication table of a given number.
Test Data:
Input: 7
Expected Output:
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
7 x 6 = 42
7 x 7 = 49
7 x 8 = 56
7 x 9 = 63
7 x 10 = 70*/









let num=7;
let i=1;
while(i<=10)
{
    console.log(`${num} * ${i} = ${num*i}`);
    i++
}

let num1=7;
for(let i=1;i<=10;i++)
{
    console.log(`${num1} * ${i} = ${num1*i}`);
  
}