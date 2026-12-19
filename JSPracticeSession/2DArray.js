let arr=[
    [1,2,3,4],
    [4,5,6,8],
    [7,8,9,5]
];

console.log(arr[0].length);

for (let i = 0; i < arr.length; i++) {
    let row = "";

    for (let j = 0; j < arr[i].length; j++) {
        row += arr[i][j] + " ";
    }

    console.log(row);
}

for(let i=0;i<arr.length;i++)
{
    for(let j=0;j<arr[i].length;j++)
    {
     
            console.log(arr[i][j]);
        
    }
}


