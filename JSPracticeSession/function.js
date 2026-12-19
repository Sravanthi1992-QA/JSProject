function startTest(callback)
{
    
        console.log("Start Test");
        callback();
}
   
function launchBrowser(callback)
{
   
        console.log("Launch Browser");
        callback();
    
}

function loginToApplication(callback)
{
    
        console.log("Login to Application");
        callback();
  
}
function runTestCases(callback)
{
        console.log("Run Test Cases");
        callback();

}
function closeBrowser()
{
   
        console.log("Close Browser");
   
}

startTest(()=>
{
    launchBrowser(()=>
    {
        loginToApplication(()=>
        {
            
            runTestCases(()=>
            {
               closeBrowser();
            })
        })
    })
});

