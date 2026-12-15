// singleton

// object literals 
// Object.create // constructor method

const mySym = Symbol("key1")
const JsUser = {
    name: "Tanisha",
    "full name":"Tanisha Kale",
    [mySym]:"mykey1",  //syntax for symbol
    age: 20,
    location: "Nagpur",
    isLoggedIn: false,
    email: "kaletanisha4@gmail.com",
    lastLoginDays: ["Monday", "Saturday"]

}

// console.log(JsUser.email);
// console.log(JsUser["email"]);  //two ways to print
// console.log(JsUser["full name"]);
// console.log(JsUser.mySym);  //access property named "mySym"
// console.log(JsUser[mySym]); // access property using the symbol stored in mySym

// console.log(typeof JsUser.mySym);

JsUser.email = "kaletanisha4@gmail.com"
//Object.freeze(JsUser);
JsUser.email ="tanisha@microsoft.com"
// console.log(JsUser);

JsUser.greeting = function(){
    console.log("Hello JsUser")
}

JsUser.greetingTwo =function(){
    console.log(`Hello JS user, ${this.name}`);
}

console.log(JsUser.greeting);  // function ka reference return hoga
console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());





