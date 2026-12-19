// // //cocept of loops
// // //baasic loops concet while, for, do while
// // // Advance loops --> for..in, for..off, foreach
// // //Write a Program to print the numbers from 1-10

// // let i=1;
// // while(i<=100)
// // {
// //    console.log(i);
// //    i++;
// // }

// // let flag=true;
// // while(flag)
// // {
// //    console.log("Welcome JS..")
// //    break;
// // }

// let i=1;
// while(i<=10)
// {
//    console.log(i)
//    if(i==5)
//    {
//       console("Hello 5..")
//       break;
//    }
//    i++
// }

let i=1;
while(i<=50)
{
   console.log(i);
   if(i%5==0)
   {
      console.log(i + " is divisible by 5");
         i++;
   }

   break;
}

for(;;)
{
   console.log("b");

}

for(let i=1;i<=10;i++)
{
   console.log(i);
   if(i%2==0)
   {
      console.log(i + " is even number");
   }
      else
      {
         console.log(i +" is a odd number");
      }
   
}

//write a program to print the numbers in reverse order
for(let i=10;i>=1;i--)
{
   console.log(i);
   
   
}