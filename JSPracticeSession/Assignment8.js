let arr = [1, 2, 3, 4, 5]; 
arr.splice(2, 0, 'a'); 
console.log(arr.length); 
console.log(arr);

let fruits = ['apple', 'banana', 'orange']; 
let removed = fruits.splice(1, 0); 
console.log(removed); 
console.log(fruits); 

arr.splice(2, 1); //starts from 2nd index and delete 1 element
arr.splice(2, 0, 'new');// starts from 2nd index and add new element in to the array as 3rd element

let nums = [10, 20, 30, 40]; 
nums.splice(4, 0, 50); 
console.log(nums); 
// Given the array ['red', 'blue', 'green', 'yellow', 'purple'], write code to: 
//Remove 'green' using splice() 
//Show the removed element and the modified array 

let array = ['red', 'blue', 'green', 'yellow', 'purple'];
console.log(array);
let rem=array.splice(2,1);
console.log(array);
console.log(rem);
//2. Create an array of weekdays and insert 'Weekend' between Friday and Saturday using splice(). 

let weekdays = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat','sun'];
console.log(weekdays)
weekdays.splice(5,0,'weekend');
console.log(weekdays)

// Use splice() to: 
//Remove the first 2 elements from an array 
//Add 3 new elements at the beginning 
//Do both operations in a single splice() call 

let arr1= [1, 2, 3, 4, 5, 6, 7];
let arr2= arr1.splice(0,2, "new", 9,8 )
console.log(arr1);
console.log(arr2);

//3. Write code to replace the middle 3 elements of this array with 'MIDDLE': [1, 2, 3, 4, 5, 6, 7]
let arr3= [1, 2, 3, 4, 5, 6, 7];
arr3.splice(2,3,'MIDDLE');
console.log(arr3);

function insertAt(array, index, elements)
{
    array.splice(index, "element");
}
let arr5=[10,20,30,40,50];
insertAt(arr5, 3, "new");
console.log(arr5);

