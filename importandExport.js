export let days=7;
export function add(a,b)
{
    console.log(a+b);
    return a+b;
}
export let a=function(a,b)
{
     console.log(a*b);
     return a*b;
}
export let func=(()=>
{
    console.log("This is an arrow function");
})
func();