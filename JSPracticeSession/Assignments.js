//1) What will be the output of the following JavaScript program?
		//let i = 11;
		//i = i++ + ++i;

        // let i=11;
        // i = i++ + ++i;
        // console.log(i);
//		2) Guess the output of the following program.
//		let a = 11;
//		let b = 22;
//		let c;
//		c = a + b + a++ + b++ + ++a + ++b;
//		console.log("a=" + a);
//		console.log("b=" + b);
//		console.log("c=" + c);
		
// 		let a=11;
// 		let b=12;
// 		let c;
// 		c = a + b + a++ + b++ + ++a + ++b;//11+12+11+12+13+14=73
// 	console.log("a=" + a);//13
// 	console.log("b=" + b);//14
// 	console.log("c=" + c);//73

// 3) What will be the output of the below program?
// let i = 0;
//  i = i++ - --i + ++i - i--;//0-0+0=0
// console.log(i);//0

// 4) Is the below JavaScript program written correctly?

// If it is valid, what will be the output?
// let b = true;
// console.log(b);

// //5) What will be the output of the below program?
// let i = 1;
// let j = 2;
// let k = 3;
// let m = i-- - j-- - k--;//1-2-3=-4
// console.log("i=" + i);//0
// console.log("j=" + j);//1
// console.log("k=" + k);//2
// console.log("m=" + m);//-4

//6) What will be the output of the following program?
// let a = 1;
// let b = 2;
// console.log(--b - ++a + ++b - --a); //1-2-1=0

//7) What will be the value of i, j and k in the below program?
// let i = 19;
// let j = 29;
// let k;
//     let m = i-- - j-- - k--; //19-29-0=-10
//     console.log("i=" + i);//18
//     console.log("j=" + j);//28
//     console.log("k=" + k); //-1
//     console.log("m=" + m);//-10

//     let x;
//     let y=x--;
//     console.log(x);



//8) What is wrong with the below JavaScript statement?

//Will it execute successfully? If not, identify the reason.
let i = 11;
let j = --(i++); //Java script doesnot allows prefix operation to results of one more expression


//9) Guess the value of p in the below program.
let m = 0;
let n = 0;
let p = --m * --n * n-- * m--; //-1* -1 *-1*-1
console.log(p);//-1

//What will be the output of the following program?
// let a = 1;
// a = a++ + ++a * --a - a--;//1+ 3*2 - 2= 1+6-2=7-2 =5
// console.log(a);//5

//What will be the outcome of the below program?
//Will it execute successfully or produce an error?
// let a = 11++;
// // console.log(a); //Invalid left-hand side expression in postfix operation

// //What will be the outcome of the following JavaScript program?
// let ch = "A";
// let ch1=ch++;
// console.log(ch1++);
 //
// console.log("A".charCodeAt(0));
// let ch1 = 'A';
// console.log(ch1++);
// //Also determine the final value of ch.

//13) What will be the outcome of the following JavaScript program?
let ch = 'A';
console.log(ch);

//Explain why the result is different from the previous question.//

//What will be the output of the following program?
// let d = 1.5;
// let D = 2.5;
// console.log(d++ + ++D); //1.5+3.5 =5
// console.log(d); //2.5
// console.log(D); //3.5

//Also determine the final values of d and D.

// //15) What will be the output?
// let x = 5;
// console.log(x++);//5
// console.log(++x);//7
// console.log(x--);//7
// console.log(--x);//5

// //What will be the final value of x?
// let x = 10;
// x = x++ + x++ + ++x;// 10+ 11+ 13=34
// console.log(x);//34

//17) What will be the output?
// let a = 5;
// let b = a++;//5

// console.log(a);//6
// console.log(b);//5

// //18) What will be the output?
// let a = 5;
// let b = ++a;//6
// console.log(a);//6
// console.log(b);//6

//19) What will be the output?
// let x = 10;
// console.log(x++ + ++x);//10+12==22

//20) What will be the final value of x?
let x = 5;
x++; //5
++x;//7
x--;//7
--x;//5
console.log(x);//5