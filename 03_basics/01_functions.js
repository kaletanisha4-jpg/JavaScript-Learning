function sayMyName(){
    console.log("T");
    console.log("A");
    console.log("N");
    console.log("I");
    console.log("S");
    console.log("H");
    console.log("A");   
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
console.log(loginUserMessage());
