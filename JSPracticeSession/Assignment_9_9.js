// /*Register User
// ↓
// Login User
// ↓
// Open Dashboard
// ↓
// Run Tests
// ↓
// Logout User*/

// function registerUser(callback)
// {
//     setTimeout(() => {
//         console.log("Register User");
//         callback();
//     }, 2000);
// }
// function loginUser(callback)
// {
//     setTimeout(() => {
//         console.log("Login User");
//         callback();
//     }, 3000);
// }
// function openDashboard(callback)
// {
//     setTimeout(() => {
//         console.log("Open Dashboard");
//         callback();
//     }, 5000);
// }
// function runTests(callback)
// {
//     setTimeout(() => {
//         console.log("Run Tests");
//         callback();
//     }, 2000);
// }
// function logoutUser(callback)
// {
    
//         console.log("Logout User");
   
// }
// registerUser(()=>
// {
//       loginUser(()=>
//     {
//         openDashboard(()=>
//         {
//             runTests(()=>
//             {
//                 logoutUser();
//             })
//         })
//     })
// })

// function greet() {
// console.log("Hello");
// }
// greet();

// function add(a, b) {
// return a + b;
// }
// let sum=add(5,6);
// console.log(sum);

// function test(callback) {
// console.log("Step 1");
// callback();
// }
// test(() => {
// console.log("Step 2");
// });


// const greet = (name) => {
// return "Hello " + name;
// };
// console.log(greet("Nishant"));

// function execute(callback) {
// console.log("Before Callback");
// callback();
// console.log("After Callback");
// }
// execute(() => {
// console.log("Inside Callback");
// });



// function getData(callback) {
// setTimeout(() => {
// console.log("Data Received");
// callback();
// }, 1000);
// }
// console.log("Start");
// getData(() => {
// console.log("Callback Executed");
// });
// console.log("End");


// /*Create a function named launchApplication(url) that accepts an application
// URL and prints:
// Launching Application: <url></url>*/

// function launchApplication(url)
// {
//     console.log("Launching Application :"+url);
// }
// launchApplication("https://www.google.com");


// function login(username, password)
// {
//     if(username=="admin" & password=="admin123")
//     {
//         console.log("true");

//     }
//     else
//     {
//         console.log("false");
//     }
// }
// login("admin","admin1123");

// /*Create a function named runTest(browser, callback).
// It should print:
// Launching <browser>
// Running Test Cases
// Then execute the callback which prints:
// Closing <browser>*/

// function runTest(browser, callback)
// {
//     console.log("Launching browser :"+browser);
//     callback();
// }
// runTest("chrome", (()=>
// {
//     console.log("Closing browser");
// }));

// function retryTest(callback, retryCount)
// {
//       for(let i=0;i<retryCount;i++)
//         {
//             callback();
//         }

// }
//  function callback()
//    {
   
//             console.log("callback is called");
//    }
        
// retryTest(callback,3);




function validateTestData(data, callback)
{
   if(data!==null && data!='')
   {
         console.log("data is valid");
            callback();

   }
   else
   {
    console.log("data is invalid");
   }
}
validateTestData("", (()=>
{
    console.log("HI, Test is passed");
}))












