const myObject = {
    js: 'javascript',
    cpp: 'C++',
    rb: "ruby",
    swift: "swift by apple"
}

for (const key in myObject) {
    console.log(`${key} shortcut is for ${myObject[key]}`);
    //           ↑ print key                 ↑ print value   🏷️
}

//TODO
const programming = ["js", "rb", "py", "java", "cpp"]

for (const key in programming) {
    //console.log(programming[key]);
}

// const map = new Map()
// map.set('IN', "India")
// map.set('USA', "United States of America")
// map.set('Fr', "France")
// map.set('IN', "India")

// for (const key in map) {
//     console.log(key);
// }
/* 👆 error
 Like a luncbox 🎒
Object = glass box see food from outside, so for...in works. 👀
Map =  steel box for...in can't see them. 🔒
 Use for...of, which knows how to open the Map's box 👀

⭐ for...in iterates over the enumerable keys of an object.
⭐ for...of iterates over the values of an iterable. Use for...in for objects and for...of for arrays */