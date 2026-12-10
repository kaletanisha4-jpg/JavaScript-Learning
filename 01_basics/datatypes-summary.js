// Primitive 
// 7 types: String, Number, Boolean, null, undefined, Symbol, BigInt

// const score = 100;
// const scoreValue = 100.3
// const isLoggedIn = false
// const outsideTemp = null
// let userEmail;

// const id = Symbol('123')
// const anotherId = Symbol('123')


// console.log(id === anotherId);  //strict equality

// const bigNumber = 34563456345656663333n
// Non-Primitive(Reference)

// Array, Objects, Functions 

// const heroes = ["shaktiman","naagraj","doga"];
// let myObj = {
//     name: "tanisha",
//     age: 20,
// }

// const myFunction = function(){
//     console.log("Hello World");
// }

// console.log(typeof heroes);
// console.log(typeof anotherId);



// +++++++++++++++++++++++++++++++++++++++++
// memory in JS

//sTACK (primitive)- copy milta hai , Heap(Non-Primitive )- original value ka reference 

let myName = "tanishakale"

let anotherName = "tanishq"

console.log(myName);
console.log(anotherName);

let userOne = {
    email: "user@google.com",
    upi : "user@bl"
}

let userTwo = userOne

userTwo = userOne 

userTwo.email = "tanishakale@google.com"

console.log(userOne.email); //reference
console.log(userTwo.email); //reference








