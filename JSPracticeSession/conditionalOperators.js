// >,<,<=,>=

let a=10;
let b=20;

//console.log(a==b);

if(10)
{
    console.log("A is greater than B");
}
else{
    console.log(`B is greater than A`)
}


if(true)
{
    console.log("A is greater than B");
}
else{
    console.log(`B is greater than A`)
}

let flag=false;
if(flag)
{
       console.log("Hello.........")
}
else
{
    console.log("Bye......")
}

let a1=10;
let a2='10';
console.log(a1==a2);//true
console.log(a1===a2);//false
console.log(true==1); //true
console.log(true===1); //false
console.log(typeof false);

//special case
console.log(""==0); //blank string also considered as 0 --> True
console.log(""===0);// string and number --> false