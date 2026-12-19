export class Testing{
    #setTimeOut=10;
    readData()
    {

        console.log("read the data");
        this.writeData();
        
        this.#setTimeOut;
        

    }
   
    writeData()
    {
            console.log("write the data");
            this.#readcellData();
    }
    static deleteData()
    {
         console.log("delete the data");
    }
    #readcellData()
    {
         console.log("read the cell data");
    }
//  readCellData()
// {
//     console.log("This function is created for calling readcelldata :" + this.#readcellData)
// }
}
