//class is a blue print of object creation
class Product
{
    constructor(name,price)
    {
        this.name=name;// As the name and price are local variables I am assigning them to Class level using this keyword
        this.price=price;
    }
}

let product1=new Product('Apple', 1000);
console.log(product1);
console.log(product1.name +": "+product1.price);