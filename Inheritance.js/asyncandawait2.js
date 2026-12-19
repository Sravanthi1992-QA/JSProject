function getUserId(userName)
{
    return new Promise((resolve, reject) => {
        setTimeout(() => {
           resolve(userName)

        }, 3000);
    })
}
function getUserProfile(userId)
{
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("get user Profile with userID is :" +userId)
        }, 8000);
    })
}
function getUserPosts(userId)
{
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("get User Posts with userId is :" +userId)
        }, 5000);
    })
}
async function getUserCompleteInfo()
{
    try
    {     let userID= await getUserId("john_doe")
           let result=await Promise.all([
       
            getUserProfile(userID),
            getUserPosts(userID)
        ]);

        console.log(result);

    }
    catch(error)
    {
        console.log(error)
    }

}

getUserCompleteInfo();