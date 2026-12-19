//IIFE
(function()
{
    console.log("This is a IIFE");
})();

let username=(function(name2)
{
    console.log("Trainer name is :" +name2);
   return name2;
})("Nishant");
console.log(username); // username is not a function
username("Mani");// This is not allowed

