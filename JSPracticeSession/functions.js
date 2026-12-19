// // function text()
// // {
// //     console.log("This is a simple statement function")
// // }
// // text();
// // function add()
// // {
// //     console.log("It is an addition function");
// //     let sum =10+20;
// //     console.log(sum)
// // }
// // // add();
// function add(a,b)
// {
//      console.log("It is an addition function");
//      let sum =a+b;
//     return sum;
// }
// add(30,40);

// function substraction(a1,b1)
// {
//     console.log("This is a substraction function")
//     let subs=a1-b1
//     console.log(subs)
// }
// let sum2 =add(100,200)
// console.log(sum2)
// substraction(sum2, 90)
// function getTrainerName()
// {
//     return "Nishant";
// }
// let name2=getTrainerName();
// console.log(name2);
/**
 * 
 * @param {string} browserName 
 */


let launchscripts=(browserName)=>
{
    switch (browserName.toLocaleLowerCase().trim()) {
        case "chrome":
            console.log("Launch chrome browser and run scripts on chrome browser");
            break;
      case "ie":
            console.log("Launch ie browser and run scripts on ie browser");
            break;
              case "safari":
            console.log("Launch safari browser and run scripts on safari browser");
            break;
              case "opera":
            console.log("Launch opera browser and run scripts on opera browser");
            break;
        default:
            console.log("Browser is not supported");
            break;
    }
};
launchscripts("chrome");