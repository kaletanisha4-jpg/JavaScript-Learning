const name = "tanisha"
const repoCount = 50

// console.log(name + repoCount + " Value"); //outdated syntax

console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);  //readable and reliable , string interpolation

// another way to declare string using object

const gameName =  new String('tanisha-tk')

console.log(gameName[0]);//key value pair access
console.log(gameName.__proto__);

console.log(gameName.length);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(2));
console.log(gameName.indexOf('t'));

const newString = gameName.substring(0,4)
console.log(newString);

const anotherString = gameName.slice(-9,3)  //nhi smjha
console.log(anotherString);

const newStringOne = "  tanisha  "
console.log(newStringOne);
console.log(newStringOne.trim());

const url = "https://tanisha.com/tanisha%20kale"

console.log(url.replace('%20', '-'))

console.log(url.includes('pagal'))

console.log(gameName.split('-'));




