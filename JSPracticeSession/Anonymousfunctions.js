let print=function()
{
    console.log("This is a print function");
}
print();

let sum1=function(a,b)
{
    console.log("This is a addition function");
    let sum=a+b;
    return sum;
}
let sum2=sum1(10,20);
console.log(sum2);