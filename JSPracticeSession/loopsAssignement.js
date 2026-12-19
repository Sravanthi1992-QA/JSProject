/*8. Print Characters with Character Codes
Write a JavaScript program to print:
- A-Z
- a-z
- 0-9
along with their respective character codes.
Example:

A = 65
B = 66
C = 67
...
Z = 90
and:
a = 97
b = 98
c = 99
...
z = 122
Use:
- for loop
- while loop
Hint:
You can use JavaScript methods such as:
charCodeAt()
String.fromCharCode()*/

console.log("A-Z:");

for (let i = 65; i <= 90; i++) {
    console.log(String.fromCharCode(i) + " = " + i);
}

console.log("a-z:");

for (let i = 97; i <= 122; i++) {
    console.log(String.fromCharCode(i) + " = " + i);
}

console.log("0-9:");

for (let i = 48; i <= 57; i++) {
    console.log(String.fromCharCode(i) + " = " + i);
}

console.log("A-Z:");
let i=65;
while(i<=90)
{
   console.log(String.fromCharCode(i) + " = " +i);
   i++;
}
console.log("a-z:");
let j=97;
while(j<=122)
{
   console.log(String.fromCharCode(j) + " = " +j);
   j++;
}
console.log("a-z:");
let j=97;
while(j<=122)
{
   console.log(String.fromCharCode(j) + " = " +j);
   j++;
}
console.log("0-9 :")
let k=48;
for(let k=48;k<=57;k++)
{
    console.log(String.fromCharCode(k) + " = " +k);
}
/*Write JavaScript programs to print the following series.
A.
1.0
2.0
3.0
4.0
5.0
6.0
7.0
8.0
9.0
10.0*/

let f=1.0;
for(f=1.0;f<=10.0;f++)
{
    console.log(f.toFixed(1));
}

let g=9;
for(let i=1;i<=10;i++)
{
    console.log(g*i);
}


/*11. Use break in a Loop
Write a JavaScript program to print numbers from 1 to 10.

However, when you reach the number whose multiplication by 7 is being evaluated,
stop the loop and print:
Bye, see you tomorrow
The solution should demonstrate the use of:
break;*/


