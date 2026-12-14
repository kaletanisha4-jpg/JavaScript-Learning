// singleton

// object literals 
// Object.create // constructor method

const mySym = Symbol("key1")
const JsUser = {
    name: "Tanisha",
    "full name":"Tanisha Kale",
    [mySym]:"mykey1",
    age: 20,
    location: "Nagpur",
    isLoggedIn: false,
    email: "kaletanisha4@gmail.com",
    lastLoginDays: ["Monday", "Saturday"]

}

console.log(JsUser.email);
console.log(JsUser["email"]);
console.log(JsUser["full name"]);
console.log(JsUser.mySym);  //its data type os not considered as symbol
console.log(JsUser[mySym]); // data type considered as symbol

console.log(typeof JsUser.mySym);

JsUser.email = "kaletanisha4@gmail.com"
Object.freeze(JsUser);
console.log(JsUser);







