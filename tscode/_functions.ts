/*
*non returning non parameterized function*
function identifier(){
   code  block
}

*non returning parameterized function*

function identifer(param: type, param2: type2){

}

*default parameterized function*
function identifer(param: type, param2: type2 = defaultValue){

}

*return type parameterized function*

function identifier(param: type, param2: type2): returnType{

}
*anonymous function*
let varname =  function(param: type, param2: type2): returnType{

}

*arrow function*
let varname = (param: type, param2: type2): returnType => {
}
*/

function sum1(a:number, b: number):number{
    return a + b;
}
const output = sum1(10, 20);
console.log(output);