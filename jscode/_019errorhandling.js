/*
Error handling:
try catch: in try block write the code where there is probability or occuring error
catch block: used to handle the error
*/

function errorHandling(){
    console.log("start programming")
    console.log(x)
    console.log("ends programming")
}

function errorHandling1(){
    console.log("start programming")
    let num="5"
    try{
     console.log(num.toUpperCase())
    }catch(error){
      console.error(error.message)
    }finally{
        console.log("closing connection for cleanup")
    }
    console.log("ends programming")
}

errorHandling1()