//async function: this is a special type of function that allows you to write asynchronous code in a more synchronous manner.

async function myAsyncFunction() {
    return "Hello word"
}

console.log(myAsyncFunction()); // Output: Promise { 'Hello word' }
myAsyncFunction().then(console.log); // Output: Hello word

myAsyncFunction().then((result) => {
    console.log(result); // Output: Hello word
});

let getData= async() => {
   let result= await  Promise.resolve("Hello word!!!");
   console.log(result); // Output: Hello word
}
getData(); 