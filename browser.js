class browser{
    launchBrowser()
    {
       
        this.#checkBrowserVersion();
        this.#checkOSCompatability();
         console.log("Launch the Browser");
    }
    #checkOSCompatability()
    {
          console.log("check the OS Compatability");
        
    }
      #checkBrowserVersion()
    {
          console.log("check the Browser Version");
    }
}
let br1=new browser();
br1.launchBrowser();