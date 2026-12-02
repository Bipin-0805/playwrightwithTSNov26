/*
  functions are the reusable blocks of code that are designed to perform specific tasks.
  benefits:
  code reusability
  modularity
  maintainability
  readability
  They can be called and executed when needed. They help in organizing code, 
  reducing redundancy, and improving readability. 
  Functions can take parameters, perform operations, and return values. In JavaScript, functions can be defined using the `function` keyword or as arrow functions.
  
  function identifier(){
     code block
  }

  function identifier(parameter){
     code block
  }

    function identifier(parameter){
     code block
     return value;
  }

  */
  
// non-parameterized non-returning function
  function add(){
    let a = 10;
    let b = 20;
    let sum = a+b;
    console.log(`Sum of ${a} and ${b} is ${sum}`)
  }

 
  // non-returning parameterized function

  function add1(a,b){
    let sum = a+b;
    console.log(`Sum of ${a} and ${b} is ${sum}`)
  }
 // default parameterized function
 function add2(a=10,b=20){
    let sum = a+b;
    console.log(`Sum of ${a} and ${b} is ${sum}`)
  }

   // function calling
 // add()
  //add1()
 //add2()

  // compound interest = P(1+R/100)^T
//parametrized returning function
  function compoundInterest(P,R,T){
    let CI = P * Math.pow((1+R/100),T)
    return CI;
  }

let principal = 1000;
let rate = 10;
let time = 2;
 let interest = compoundInterest(principal,rate,time)
 //console.log(`Compound Interest is ${interest}`)

 let newprincipal = principal+interest;
 //console.log(`New Principal is ${newprincipal}`)

// hoisting - function declaration are hoisted to the top of the scope, allowing them to be called before they are defined in the code.
//calling the function before its definition 
//hoistingExample()

 function hoistingExample(){
    console.log("This function is hoisted and can be called before its definition.");
}

// function expression  - they cannot be called before they are defined in the code. They are not hoisted to the top of the scope.

 let sum = function (a,b){
    return a+b; 
 }

 console.log(sum(70,20))

 // Arrow function: conscise  implementation of function expression. 
 // They are always anonymous and cannot be used as constructors. 
 // They do not have their own `this` context, which makes them useful in certain scenarios, such as when working with callbacks or methods that require a specific `this` value.
  
 let arrowSum = (a,b)=>{
    return a+b;
 }
 console.log(arrowSum(10,20))