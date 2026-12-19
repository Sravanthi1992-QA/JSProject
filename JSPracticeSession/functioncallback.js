let sum=(a,b)=>a+b;
 let sub=(a,b)=>a-b;
 let mul=(a,b)=>a*b;
 let div=(a,b)=>a/b;

//  /**
//   * 
//   * @param {*} functionaName 
//   * @param {number} a 
//   * @param {number} b 
//   * @returns 
//   */
//  function Cal(functionaName,a,b){
//     let res=functionaName(a,b);//callback
//     return res;
//  }
// let result=Cal(mul,20,10);
// console.log(result);  

function Cal(functionaName1,functionaName2,a,b){
  let res1=functionaName1(a,b);
  let res2=functionaName2(a,b);//callback
     return res1+res2;
  }
 let result=Cal(mul,sum,20,10);
console.log(result);  

function launchBrowser(functionName, url)
{
     functionName();
     console.log("Lanch the URL :" +url)
}
launchBrowser(()=>
{
    console.log("This is used to launch chrome browser")
}
, "https://www.google.com");