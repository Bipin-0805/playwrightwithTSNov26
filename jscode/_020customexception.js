function checkAge(age){
    if (age<18){
        throw new Error("Age should be 18 or above")
    }

    console.log("Driving license approved...")
}


function applyDL(age){
   console.log("waiting for approval....")
   try{
     checkAge(age)
   }catch(error){
    console.log(error.message)
   }

   console.log("Programm closed")

}

//applyDL(18)


// how to throw custom exceptions/errors
class ValidateAge extends Error{
    constructor(message){
        super(message)
        this.name = "Age Validation failed Error"
    }
}


function test(){
    throw new ValidateAge("Age validation  failed")
}

try{
    test()
}catch(error){
    console.log(error.message)
    console.log(error.name)
    console.log(error.stack)
}