    function greet()
    {
        return new Promise((resolve,reject)=>{
        setTimeout(() => {
            console.log("Hello Nishant");
           resolve();//this is notyong that aynchronous work is complete.. you can now mark the promises as complete.. If you don't call promise wil be in pending state
        }, 5000);
    })
        
}
    function sayBye()
    {
        console.log("Bye...")
    }
greet().then(()=>
{
    sayBye();
})