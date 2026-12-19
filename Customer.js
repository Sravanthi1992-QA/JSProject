class car{
    #price;
    //price;
    constructor(carName,price)
    {
        this.carName=carName;
        this.#price=price;
    }


tetDriver()
{
    console.log("The Price is :"+this.#price);
}

setPrice(price)
{
    this.#price=price;
}
getPrice()
{
    return this.#price;
}
}

let c=new car("BMW",90);
console.log(c.carName);
c.tetDriver();
c.setPrice(95);
console.log(c.getPrice());

