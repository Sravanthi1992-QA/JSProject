let user={

    empName:"Nishant",
    age:30,
    status:"active",
    salary:35000.00, 

    address : {
               PlatNum: 77,
               LandMark: "Near Ploca Station",
               Pincode: 500089

    }

};

//console.log(user);
//console.log(user.address);
console.log(user.address.Pincode);
console.log(user.address.LandMark);
console.log(user['address'].LandMark);