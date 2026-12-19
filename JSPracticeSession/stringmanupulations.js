// let string="hello";
// console.log(string.length);//5
// console.log(string.indexOf("l"));
// console.log(string.lastIndexOf("l"));
// console.log(string.includes("H"));
// console.log(string.charCodeAt("h"));
// console.log(string.startsWith("he"));
// console.log(string.endsWith("he"));

let str2="Nishant";
console.log(str2.slice(1,4));//ish//1,2,3 only will give , it will be counted 1st indes till the 3rd index
console.log(str2.slice(-3));//ant
console.log(str2.slice(-5));//shant
console.log(str2.substring(1,4));// it is same as slice but negative index is not allowed
console.log(str2.charAt(3));
console.log(str2.toLowerCase());
console.log(str2.toUpperCase());

let str3="   nisha   ";
console.log(str3.trim());
console.log(str3.trimEnd());
console.log(str3.trimStart());
console.log("hi hi".replace("hi", "hello"));////hello hifirst ever hi appreared then it will be replaced with hello
console.log("Nishant".concat(" Goel"));
let str4="java_js_python_ruby";
let Languages=str4.split("_");
console.log(Languages);











