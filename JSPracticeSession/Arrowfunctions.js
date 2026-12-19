// let arrowFunc=()=>
// {
//     console.log("This is a normal arrow function");
// }
// arrowFunc();

//if  we want to write in single line
let arrowFunc=()=> console.log("This is a normal arrow function");
arrowFunc();

let returnNum=((num)=>
{
    return num*2;
    //return num;
})
let res=returnNum(10);
console.log(res);

// let addition=((a,b)=>
// {
//     let sum=a+b;
//     return sum;
// })
// let result=addition(10,20);
// console.log(result);

let addition=(a,b)=>a+b
let res1=addition(10,20);
console.log(res1);