function sayMyName(){
    // console.log("T");
    // console.log("A");
    // console.log("N");
    // console.log("I");
    // console.log("S");
    // console.log("H");
    // console.log("A");   
}  // function definition

//function reference 
sayMyName() // function execution


function addTwoNumbers(number1, number2){   // function ki defn mai parameters
    console.log(number1 + number2);
}

addTwoNumbers(3, 4);  //(3,4) - arguments, if no arguments then NaN
// addTwoNumbers(3, null)
// addTwoNumbers(3, "4")
// addTwoNumbers(3, "a")

// function addTwoNumbers(number1, number2){
// console.log(number1 + number2) 
// }

 function addTwoNumbers(number1, number2){
 let result = number1 + number2
 return result;
 //console.log("Hello"); // nothing will get printed after return

 return number1 + number2;
 }


 const result = addTwoNumbers(3, 5)

//  console.log("Result: ",result);


function loginUserMessage(username){
    // function loginUserMessage(username = "tanisha") also valid
    if(username === undefined
        // if(!username) also same output
    )
    {
        console.log("Please enter a username");
        return
    }
    return `${username} just logged in`
 }

//  loginUserMessage("Tanisha")  //isme value return kari but print nhii
//  console.log(loginUserMessage("tanisha"))
// console.log(loginUserMessage());

//shopping cart 
// function calculateCartPrice(num1){
// return num1;
// }

// console.log(calculateCartPrice(2))
// console.log(calculateCartPrice(200,400,500));

function calculateCartPrice(val1,val2,...num1) { // rest operator
return num1}
// console.log(calculateCartPrice(200,400,500))  

console.log(calculateCartPrice(200,400,500,2000))  // [500, 2000]  kyuki baki value val1 and val2 mai jaegi

const user={
    username: "tanisha",
    price: 200
}

function handleObject(anyObject){
    console.log(`Username is ${anyObject.username} and price is ${anyObject.price}`);

}

// handleObject(user)

// WE CAN DIRECTLY PASS OBJECTS TOO
handleObject({
    username: "dimaag",
    price: "kharab"
})

const myNewArray =[200,400,100,500]

function returnSecondValue(getArray){
    return getArray[1]

}

console.log(returnSecondValue(myNewArray));
console.log(returnSecondValue([200,400,300,500]));

