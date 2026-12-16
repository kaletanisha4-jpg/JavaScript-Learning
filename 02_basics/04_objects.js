//singleton 
//objects using constructor
// const tinderUser ={} //non singleton
const tinderUser = new Object()   // singleton object

tinderUser.id ="123abc"
tinderUser.name = "Manny"
tinderUser.isloggedIn = false

// console.log(tinderUser);

const regularUser ={
    email: "some@gmail.com",
    fullname:{
        userfullname:{
            firstname: "tanisha",
            lastname: "kale"
        }
    }

}

// console.log(regularUser.fullname);
// console.log(regularUser.fullname.userfullname);

const obj1 = {1: "a",2: "b"}
const obj2 = {3: "c",4: "d"}
const obj4 = {4: "e",5: "f"}
// const obj3 = {obj1,obj2}

//const obj4 =Object.assign({},obj1,obj2)  // {}-target - not necessary to write
//const obj3 = Object.assign({}, obj1, obj2, obj4)


const obj3 = {...obj1,...obj2}
console.log(obj3);

// when data comes from database
//many objects are inside array
const users = [
    {
        id: 1,
        email: "t@gmail.com"
    }
    ,
     {
        id: 1,
        email: "t@gmail.com"
    },
     {
        id: 1,
        email: "t@gmail.com"
    }
]

users[1].email;
// console.log(tinderUser);

// console.log(Object.keys(tinderUser));
// console.log(Object.values(tinderUser));
// console.log(Object.entries(tinderUser));

// console.log(tinderUser.hasOwnProperty('isLoggedIn'));

// doubt why is the output false for above code, it should be true


//object destructring
const course = {
    coursename: "js in hindi",
    price: "999",
    courseInstructor: "hitesh"

}

// course.courseInstructor

const {courseInstructor: instructor} = course //another way to access values

console.log(courseInstructor);
console.log(instructor);


// const navbar = ({company}) => {  //react
// }
// navbar(company = "hitest")

//APIs - as Json-js object notation
// {
//     "name": "tanihsa",
//     "coursename": "js in hindi",
//     "price": "free"

// }

[
    {},
    {},
    {}
]


