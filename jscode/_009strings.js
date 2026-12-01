/*
 String: sequence of characters  test khihji   k
 string are immutable
 there are two ways of creating a string - using literals, using constructor
 ES6
*/

function stringbasics(){
    //using literals
    let s1 = "I love learning js."
    console.log(typeof s1)
    let s2 = 'this is string 2 ${s1}'
    let s3 = `this is 
            multi line 
            string data ${s2}`

    console.log(s1)
    console.log(s2)
    console.log(s3)
    // using constructor

    let s4 = new String("Created using constructor")
    let s5 = new String("Created using constructor")

    // length of string

   console.log(`length of the string is ${s3.length}`)

     let s6 = s1+s2
     console.log("this is combination of two strings "+s6)
     console.log(12+21)
     console.log("12"+"21")

}

function stringexample(){
   // concat function
   let s1 = "    I love JS    "
   let s2 =" It's dynamic laguage"
   s1.concat(s2)
   console.log(s2)
   console.log("Convert to lower case: "+s1.toLowerCase())
   console.log("Convert to lower case: "+s1.toLocaleLowerCase('en-US'))
   console.log("Convert to uppercase case: "+s1.toUpperCase())

   //trim()
   console.log(s1)
   console.log(s1.trim())
   console.log(s1.trimStart())
   console.log(s1.trimEnd())

   //replace() - function
   let s3 = "I love JS. JS is used for backend and frontend development."
   let s4 =   s3.replace("JS","JavaScript")
   console.log(s4)
   let s5=s3.replaceAll("JS","Java")
   console.log(s5)
   // replace all occurances using regular expression with g flag
   let  s6=s3.replace(/JS/g,"Python")
   console.log(s6)

}

function stringexamples2(){
    let s1 = "I love JS. USing JS is so easy"
    // access element using index
    console.log(s1[0])
    console.log(s1[s1.length-1])
    // search any substring - returns first occurance of substring
    console.log(s1.indexOf("JS"))
    console.log(s1.lastIndexOf("JS"))

    // slice function - returns substring from start index to end index
    console.log(s1.slice(0,10))
    console.log(s1.slice(1,5))
    console.log(s1.slice(10))
    console.log(s1.slice(-10))

    // substring function - returns substring from start index to end index
    console.log(s1.substring(0,10))
    console.log(s1.substring(1,5))
    console.log(s1.substring(10))
    console.log(s1.substring(-10)) // returns from 0 index

    // split function - returns array of substrings
    let s2 = "I love JS. USing JS is so easy"
     let s3= s2.split(".")
     console.log(s3)
     // abc@test.com
      s2 = "abc@gmail.com"
    let s4=  s2.split("@")
    console.log(s4[0])
    console.log(s2.substring(0,s2.indexOf("@")))
    console.log(s2.charAt(0))

    console.log(s2.repeat(2))
} 

function stringiterate(){
    let s1 = "I love JS. USing JS is so easy"
    for(let i=0;i<s1.length;i++){
        console.log(s1[i])
    }

for(let c of s1){
    console.log(c)
}
}
stringexamples2()