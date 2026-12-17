// 🪷 for of

// ["", "", ""]
// [{}, {}, {}]  array ke andar objects  🐣

const arr = [1, 2, 3, 4, 5]
// for (const iterator of object){} -> syntax 🤖
for (const num of arr) {  // 🎀num is iterator like "i" , arr on what you want to put loop🧸
    //console.log(num);
}

const greetings = "Hello world!"
for (const greet of greetings) {
   // console.log(`Each char is ${greet}`)
}
/* 🍒
Each char is H
Each char is e
Each char is l
Each char is l
Each char is o
Each char is  
Each char is w
Each char is o
Each char is r
Each char is l
Each char is d
Each char is !
*/


// Maps🗺️🌸 The Map object holds key-value pairs and remembers the original insertion order of the keys. Any value (both objects and primitive values) may be used as either a key or a value.
const map = new Map()
map.set('IN', "India")
map.set('USA', "United States of America")
map.set('Fr', "France")
map.set('IN', "India")
// console.log(map);
/* Map(3) {
   'IN' => 'India',
   'USA' => 'United States of America',
   'Fr' => 'France' 👀 line 37, second set just replaces old value, Map can't have duplicate ✨keys✨
 } */

for (const [key, value] of map) {
    // console.log(key, ':-', value);
}

const myObject = {
    game1: 'NFS',
    game2: 'Spiderman'
}

// for (const [key, value] of myObject) {
//     console.log(key, ':-', value); -> error
// }
//👆 plain object is not iterable 🍭 For an object, use Object.entries(myObject)

//⭐ Map is a collection of key-value pairs where keys can be of any type, insertion order is preserved, and it is directly iterable. Unlike an object, it has a size property and doesn't allow only string keys.