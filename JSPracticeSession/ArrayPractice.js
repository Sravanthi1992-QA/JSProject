// // // ///direct way of declaration
// // // let a=[];
// // // console.log(a.length);
// // // let arr=[10,20,30,50];
// // // console.log(arr.length);
// // // console.log(arr[-4]);//undefined
// // // arr[4]=45;
// // // console.log(arr);
// // // arr[10]=100;
// // // console.log(arr);
// // // console.log(arr[6]);
// // // arr[0]=13;//replacing the 1st index value
// // // console.log(arr);
// // // console.log(typeof arr);//object//non-primitive//no-fixed size//values are stored in the increasing index order

// // // let arr=[10,20,30,40,50];
// // // for(let i=0;i<arr.length-1;i++)
// // // {
// // //     console.log(arr[i]);
// // // }

// // // const arr2=[90,80,78];
// // // console.log(arr2);
// // // arr2[0]=14;
// // // console.log(arr2);

// // let emp=["nishant", 30, true, 35000, 'M'];
// // // console.log(emp.length)
// // // console.log(emp);
// // emp.reverse();
// // console.log(emp);

// // // //Using array constructor -->using new keyword

// // // let b= new Array(100,200,300,400,500,800);
// // // console.log(b.length);
// // // console.log(b);
// // // let emp1=new Array("nishant", 30, true, 35000, 'M');
// // // console.log(emp1.length);
// // // console.log(emp1);
// // // console.log(emp1[1]);

// // // //Using Array.of method
// // // let c=Array.of(100,200,300,400,500,800);
// // // console.log(c.length);
// // // console.log(c[1]);
// // // console.log(c[2]);
// // // console.log(c[3]);
// // // console.log(c[4]);
// // // console.log(c[5]);

// // // c.push(5555);
// // // console.log(c);
// // // c.unshift(7777);
// // // console.log(c);

// // // let removed= c.pop();
// // // console.log(c);
// // // console.log(removed);

// // // let d=[200,300,700,800];
// // // // let rem=d.pop();
// // // // console.log(d);
// // // // console.log(rem);

// // // for(let i=0;i<=d.length-1;i++)
// // // {
// // //     console.log(d[i]);
// // // }
// // // for(let i=d.length-1;i>0;i--)
// // // {
// // //     console.log(d[i]);
// // // }

// // // //for..of loop
// // // for(let user of d)
// // // {
// // //     console.log(user);
// // // }

// // // //for..in loop
// // // for(let user in d)
// // // {
// // //      console.log(user + "==>" + d[user]);
// // // }
// // // let empName=["nishant", "sumit","riya","priya"];
// // // console.log(empName);
// // // empName.reverse();
// // // console.log(empName);

// // // let string=empName.join(" ");
// // // console.log(string);

// // // let arr1=[2,3,4,5];
// // // let arr2=[7,8,9,6];
// // // [...arr1,...arr2]// ... spread opearator
// // // let arr4=[...arr1,...arr2];
// // // console.log(arr4)

// // // let arr3=arr1.concat(arr2);
// // // console.log(arr3)

// let fruits=["apple","banana","lichy","guvava"];
// console.log(fruits);
// fruits.splice(1,1);
// console.log(fruits);
// fruits.splice(1,2);
// console.log(fruits);
// fruits.splice(1,2,"orange","watermelon");
// console.log(fruits);
// fruits.splice(2,1);
// console.log(fruits);
// console.log(fruits.indexOf("orange"));
// console.log(fruits.indexOf("musk"));

// console.log(fruits.includes("banana"));

// let languages="Java_Javascript_Ruby_Python";
// console.log(languages);
// console.log(typeof languages);
// let Array = languages.split("_");
// console.log(Array);
// console.log(typeof Array);

// let number=[1,2,3,4,5,6,7,8,9,0];
// number.slice(2,5);
// console.log(number);
// console.log(number.slice(2,5));
// console.log(number.slice(-3));//last 3 values from the Array

//let message= ["hi", "this", "is", "my","javascript"]
//["ih", "siht","si","ym","tpircsavaj"]

let message = ["hi", "this", "is", "my","javascript"];
console.log(message.length);
//message[0].reverse();
let rev="";
let s=message[0];
//console.log(message[0]);
for(let i=s.length-1;i>=0;i--)
{
        rev=rev+s.charAt(i);
}
console.log(rev);
let rev1="";
let s1=message[1];
//console.log(message[1]);
for(let i=s1.length-1;i>=0;i--)
{
        rev1=rev1+s1.charAt(i);
}
console.log(rev1);
let rev2="";
let s2=message[2];
//console.log(message[2]);
for(let i=s2.length-1;i>=0;i--)
{
        rev2=rev2+s2.charAt(i);
}
console.log(rev2);
let rev3="";
let s3=message[3];
//console.log(message[3]);
for(let i=s3.length-1;i>=0;i--)
{
        rev3=rev3+s3.charAt(i);
}
console.log(rev3);
let rev4="";
let s4=message[4];
//console.log(message[4]);
for(let i=s4.length-1;i>=0;i--)
{
        rev4=rev4+s4.charAt(i);
}
console.log(rev4);
let string=console.log(rev+ " "+ rev1 + " "+ rev2 +" "+ rev3 + " "+ rev4);
let string2=string.join(" ");
console.log(typeof string);
let string1="ih siht si ym tpircsavaj";
let Array1=string.split(" ");
console.log(Array1);


















