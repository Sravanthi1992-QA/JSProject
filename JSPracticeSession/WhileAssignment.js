// /*1. Print a Message 5 Times
// Write a JavaScript program to print the following output 5 times using a for loop:
// I am Batman
// I am Batman
// I am Batman
// I am Batman
// I am Batman*/
// let i=0;
// while(i<=4)
// {
//   console.log("I am Batman");
//   i++;
// }

// /*2. Print a Message with Counter
// Write a JavaScript program to print the following output using a loop:
// I am Batman 1
// I am Batman 2
// I am Batman 3
// I am Batman 4
// I am Batman 5
// I am Batman 6
// I am Batman 7
// I am Batman 8
// I am Batman 9*/

// let i1=1;
// while(i1<=9)
// {
//   console.log(`I am a Batman ${i1}`);
//   i1++;
// }
// /*3. Print Numbers from 10 to 1
// Write a JavaScript program to print numbers from 10 to 1 using:
// - for loop
// - while loop
// - do...while loop
// Expected Output:
// 10
// 9
// 8
// 7
// 6*/

// // let j=10;
// // for(j=10;j>0;j--)
// // {
// //     console.log(`${j}`);
// // }

// // let j=10;
// // while(j>0)
// // {
// //     console.log(`${j}`);
// //     j--;
// // }

// let j=10;
// do
// {
//     console.log(`${j}`);
//     j--;
// }
// while(j>0);

// /*4. Print "Hello World" 10 Times
// Write a JavaScript program to print:
// Hello World
// 10 times using a while loop.*/

// let k=0;
// while(k<10)
// {
//   console.log("Hello World");
//   k++;
// }

// /*5. Print Multiples of 5
// Write a JavaScript program to print all the multiples of 5 between 1 and 100.
// Implement the solution using:
// - for loop
// - while loop
// - do...while loop
// Expected Output:
// 5
// 10
// 15
// 20
// 25..100*/

// //let x=1;
// // // for(x=1;x<=20;x++)
// // // {
// // //   console.log(x*5);
// // // }

// // while(x<=20)
// // {
// //   console.log(x*5);
// //   x++;
// // }
// let x=1;
// do{
//   console.log(x*5);
//   x++;
// }
// while(x<=20);

// /*
// 6. Print Odd and Even Numbers
// Write a JavaScript program to print all odd and even numbers between 1 and 100.
// Expected Output:
// Even Numbers:

// 2
// 4
// 6
// ...
// 100
// Odd Numbers:
// 1
// 3
// 5
// ...
// 99*/

// let y=1;
//   console.log("Even Numbers:");
// for(y=1;y<=100;y++)
// { 

//   if(y%2==0)
//   {
    
//     console.log(y);
   
//   }
// }
// console.log("Odd Numbers :");
// for(y=1;y<=100;y++)
// {

//   if(y%2!=0)
//     {
    
//      console.log(y);
//   }
// }

/*7. What Will Be the Output?
What will happen when the following JavaScript program is executed?
let i = 1;
while (i <= 1) {
console.log("Hi Java");
}
Answer the following:
1. What will be the output?//Hi Java will be printed infinite times
2. How many times will "Hi Java" be printed?
3. Will the program terminate?//no
4. If not, why?*/ ///there is no increment

// let i = 1;
// while (i <= 1) {
// console.log("Hi Java");
// }