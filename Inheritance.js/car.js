export class car extends vehicleehicle{
    speed=50;
    start()
    {
        console.log("Car Class Start Method...")
    }
    stop()
    {
        console.log("Car Class Stop Method...")

    }
    refuel()
    {
        console.log("Car Class Refuel Method...")
    }
    static Billing(){
        console.log("Car Class static Billing method")
    }
}
class vehicle()
{
    speed=70;
    loading()
    {
        console.log("Vehicle loading class")
    }
    
}
export class BMW extends car{
    //speed=100;
    //override car staer method
     start()
    {
        console.log("BMW Auto Push Class Start Method...")
    }
    autoParking()
    {
        console.log("BMW Class Auto Parking feature");
    }
    
    }


let a="25";
console.log(typeof a)