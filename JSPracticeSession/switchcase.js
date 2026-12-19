    let browser=" Edge";
    switch(browser.toLowerCase().trim()){
        case "chrome":
            console.log("run all the scripts on chrome browser");
        break;
        case "firefox":
            console.log("run all the scripts on firefox browser");
        break;
        case "safari":
            console.log("run all the scripts on safari browser");
        break;
        case "edge":
            console.log("run all the scripts on edge browser");
        break;
    default:
        console.log("Browser is not supported");
        break;
        case "brave":
            console.log("run all the scripts on brave browser");
        break;
    }
    console.log("Enter the URL where the scripts needs to run")