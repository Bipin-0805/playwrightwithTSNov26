//use faker library  - use command to install faker library
// npm install @faker-js/faker

import {faker} from '@faker-js/faker'

function user1(){
    const fname = faker.person.firstName();
    const lname = faker.person.lastName();
    const fullname = faker.person.fullName();
    const email = faker.internet.email();
    const city = faker.location.city();

    console.log(`User detail: ${fname},${lname},${fullname},${email},${city}`)

}

function user2(){
    const username = "Arun"+Date.now()
    console.log(username)
}
function user3(){
    const username = `Arun_${crypto.randomUUID()}`
    console.log(username)
}



const user = {
     fname :faker.person.firstName(),
     lname :faker.person.lastName(),
     fullname : faker.person.fullName(),
     email : faker.internet.email(),
     city : faker.location.city()
}
user3()