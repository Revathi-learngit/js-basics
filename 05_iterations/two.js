//WHILE   DO WHILE

 
let index = 0
// while (index <= 10) {
//     console.log(`Value of index is ${index}`);
//     index = index + 2  // don't forget this, or it runs forever! ♾️
// }

let myArray = ['flash', "batman", "superman"]

let arr = 0
while (arr < myArray.length) {
    //console.log(`Value is ${myArray[arr]}`);
    arr = arr + 1
}


// do...while loop 🍓 It runs the body first, then checks the condition. So the body runs at least once
let score = 1    //  let score = 11 output -> Score is 11
do {
    console.log(`Score is ${score}`);
    score++
} while (score <= 10); 
/*👇
Score is 1
Score is 2
Score is 3
Score is 4
Score is 5
Score is 6
Score is 7
Score is 8
Score is 9
Score is 10 


⭐  Q1: Difference between while and do...while? 🐣

"while checks the condition before running, so it may run zero times. do...while checks after running, so it always runs at least once."

Q2: When would you use do...while? 🧸
do...while is useful here 🌸

Sometimes you must do something first, and only then can you check if it worked. 🐣

Example: asking for a password. 🔐 You can't check the password before you have asked for it, so the asking must happen at least once.

javascript
let password;

do {
  password = prompt("Enter password:");   // 1️⃣ ask first
} while (password !== "abc123");          // 2️⃣ then check; if wrong, ask again

*/