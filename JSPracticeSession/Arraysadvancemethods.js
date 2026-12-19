// //map(), filter(), reduce()
// //map() ==> used for transformation
// // let arr=[1,2,3,4,5,6];//op as [1,4,9]

// // let transform= arr.map((ele)=>
// // {
// //     ele=ele+5;
// //     return ele;
// // })
// // console.log(transform);

// // let transform1= arr.map((ele)=> ele+5)

// // console.log(transform1);

// let languages=["java","javascript","python"];
// let lanUp=languages.map((ele)=>ele.toUpperCase());
// console.log(lanUp);

// let firstChar=languages.map((char)=> char.charAt(0));
// console.log(firstChar);



// let num=[1,2,3,4,5,6];
// let even=num.filter((ele)=>ele%2==0);
// console.log(even);

let num=[1,2,3,4,5,6];
let num1=num.reduce((total,ele)=>total=total+ele,0); //initializing 2 params as total and ele.. then total =0; total=total+elelet 
console.log(num1);
let num2=num.reduce((avg,lengthofele)=> avg=num1/num.length);
console.log(num2);
let score=[90,89,50,49,70,83];
//fetch only those numbers which are >70,add 5 to each and every number, and after that do the total of all those numbers and also print the avg of those values

let arr=score.filter((ele)=>ele>70).map((ele)=>ele+5).reduce((total,ele)=>total=total+ele,0);
let avg1=arr/score.filter((ele)=>ele>70).length;
console.log(avg1);







