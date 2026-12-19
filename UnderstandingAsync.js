async function greet()
{
    return "Hello";
}
//async functions always returns a promise to me:
greet().then((result)=>
{
    console.log(result);
})