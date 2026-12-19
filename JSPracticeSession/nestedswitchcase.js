let env="QA";
let role="buyer";
switch(env.toLowerCase().trim())
{
    case "qa":
        console.log("Testing in QA Environment");
        switch(role.toLowerCase().trim())
        {
            case "buyer":
              console.log("Login with buyer profile");
              break;  
               case "seller":
              console.log("Login with seller profile");
              break;  
               case "distributor":
              console.log("Login with ditributor profile");
              break;  
              default:
                console.log("This role is not handled");
                break;
        }
        break;

        default:
            console.log("this env is not supported yet");
        break;
}