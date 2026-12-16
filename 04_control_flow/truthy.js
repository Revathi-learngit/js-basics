const userEmail = []

if (userEmail) {
    console.log("Got user email");
} else {
    console.log("Don't have user email");
}
 
// falsy values 👇
/* false
0
-0
0n          // BigInt zero
""          // empty string (also '' and ``)
null
undefined
NaN 
🔥Everything else is truthy. */

// if (userEmail.length === 0) {
//     console.log("Array is empty"); //gets printed 
// }

/* ⭐ "Truthy and falsy are values that become true or false when converted to a boolean. There are 8 falsy values: false, 0, -0, 0n, "", null, undefined, and NaN.
 Everything else, including [], {}, and "0", is truthy." */

// Falsy does not mean equal to false:

// 💜 TODO 
console.log('' == 0);        // true
console.log('' == false);    // true
console.log(0 == false);     // true
console.log([] == false);    // true, yet [] is truthy in an if
console.log(null == false);  // false


//🍉🍎🍓🍉🍎🍓
const emptyObj = {}

if (Object.keys(emptyObj).length === 0) { // []  (an array of the object's keys),  0  (how many keys there are)
    console.log("Object is empty");
}

// 🎀 Nullish Coalescing Operator (??): null, undefined 👉 use the left value, unless it is null or undefined. In that case, use the right value

let val1;
// val1 = 5 ?? 10 -> 5
// val1 = null ?? 10 ->10
// val1 = undefined ?? 15 -> 15
val1 = null ?? 10 ?? 20

console.log(val1);// -> 10

// ☃️ Terniary Operator -> ? ☃️ 
// condition ? true : false

const iceTeaPrice = 100
iceTeaPrice <= 80 ? console.log("less than 80") : console.log("more than 80")