let b=10;
console.log(b);
function test()
{
  let b=20;
  console.log(b);
  if(true)
  {
    let b=30;
    console.log(b);
  }
console.log(b);
}

test(); 

console.log(b);