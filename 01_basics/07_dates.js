// DATES 

let myDate = new Date()  //object
// console.log(myDate);
// console.log(myDate.toString());
// console.log(myDate.toDateString());
// console.log(myDate.toISOString());
// console.log(myDate.toLocaleDateString());
// console.log(myDate.toLocaleString());
// console.log(typeof myDate);

// console.log(Intl.DateTimeFormat().resolvedOptions().timeZone);

// console.log(new Date().getTimezoneOffset());

// let myCreatedDate = new Date(2023, 0, 23);  // week starts with 0 from Monday
// let myCreatedDate = new Date(2023, 0, 23, 5, 3); // for time like 5:03 am

let myCreatedDate = new Date("2026-01-14");  //yyddmm

// let myCreatedDate = new Date("01-14-2026"); //mmddyy
// console.log(myCreatedDate.toLocaleString());


let myTimeStamp = Date.now();
// console.log(myTimeStamp);  //millisecons
// console.log(myCreatedDate.getTime());
// console.log(Math.floor(Date.now()/1000));  // in seconds

let newDate = new Date()
console.log(newDate);
console.log(newDate.getMonth() + 1)  // index starts at 0
console.log(newDate.getDay());


// `{newDate.getDay()} and the time `

console.log(newDate.toLocaleString('default', {
    weekday: "long" ,
}))