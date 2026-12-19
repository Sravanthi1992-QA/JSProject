let marks = 85;
if(marks>=90)
{
    console.log("Student got Grade A")
    if(marks>=95)
    {
        console.log("You are eligible for 100% scolorship");
        if(marks==100)
        {       
            console.log("You are a gold medalist");
        }
    }
}
else{
    console.log("You will not be awarded Grade A");

        if(marks<=80)
        {
            console.log("Your grade is B")
            if(marks<=60)
            {
                console.log("Your grade is C")
                if(marks<=40)
                {
                        console.log("You are failed")
                }
            }

        }
        else
        {
            console.log("If your number is between 89-81 then you will be awarded with 50% scholorship");
        }

    }
