function fetchWeatherData()
{
   return new Promise((resolve,reject)=>
    {
        setTimeout(() => {
             reject("Weather Data received");
        }, 3000);
    });
}
async function getWeatherInfo() 
{
     try{
    let result=await fetchWeatherData();
    console.log(result);
   
        console.log("Weather is very hot today")
    }catch(error)
    {
        console.log(error)
    }
}
getWeatherInfo();