
/**
 * 
 * @param {String} CustName 
 */

function getProductName(CustName)
{
    console.log("Customer Name is :" +CustName)
    let product=[];
    
    switch (CustName.toLocaleLowerCase().trim()) {
        case "nishant":
              product.push("imac");
              product.push("apple");
              product.push("iPad");
            
            break;
    case "reshma":
              product.push("samsung");
              product.push("watch");
              product.push("cannon camera");
              break;
        default:
            console.log("Invalid customer :" +CustName)
            break;
       
    }
     return product;
}
let Array=getProductName("reshma");
console.log(Array);