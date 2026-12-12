const marvel_heroes = ["thor", "Ironman","SpiderMan"]
const dc_heroes = ["superman","flash","batman"]

// marvel_heroes.push(dc_heroes)
console.log(marvel_heroes);
// console.log(marvel_heroes[3][1]);

const allHeroes = marvel_heroes.concat(dc_heroes) 
// console.log(allHeroes)

const all_new_heroes = [...marvel_heroes,...dc_heroes]  //elements are now spread, not an array
// console.log(all_new_heroes);

const another_array = [1,2,3,[4,5,6],7,[6,7,[4,5]]]

const real_anotherArr = another_array.flat(Infinity); // flat gives all arrays into a single array with depth infinity,
//  we can give exact depth also
// console.log(real_anotherArr);

console.log(Array.isArray("Tanisha"))
console.log(Array.from("Tanisha"));  //converts string into array
console.log(Array.from({name:"tanisha"})) //interesting - returns empty array

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1,score2,score3))

//learn more about isArray, from, of from mdn 