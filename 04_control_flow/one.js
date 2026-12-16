// if
const isUserloggedIn = true
const temperature = 41

// if ( temperature === 40 ){
//     console.log("less than 50");
// } else {
//     console.log("temperature is greater than 50");
// }

// == , != converts the types first, then compares values.
// ===, !== compares value and type, with no conversion.

console.log(5 == "5");   // true  (string "5" is converted to number 5)
console.log(5 === "5");  // false (number vs string, different types)
let x;
console.log(x == null); // true (x is undefined) === gives false
// <, >, <=, >=, ==, !=, ===, !==  → comparison operators
// ⭐ Interview one-liner
// 🌻 "== checks only the value after type coercion, while === checks both value and type without coercion. I prefer === to avoid unexpected results."

// const score = 200

// if (score > 100) {
//     let power = "fly"
//     console.log(`User power: ${power}`);
// }

// console.log(`User power: ${power}`); → power is not defined


// const balance = 1000
// if (balance > 500) console.log("test"),console.log("test2"); using another statment with , is bad example.
// ⭐ Braces are optional when "if" has only one statement, but without them only the next statement is controlled by the condition, so using braces is safer.

// if (balance < 500) {
//     console.log("less than 500");
// } else if (balance < 750) {
//     console.log("less than 750");
    
// } else if (balance < 900) {
//     console.log("less than 750");
    
// } else {
//     console.log("less than 1200");
// }

const userLoggedIn = true
const debitCard = true
const loggedInFromGoogle = false
const loggedInFromEmail = true

if (userLoggedIn && debitCard && 2==3) {
    console.log("Allow to buy course");
}

if (loggedInFromGoogle || loggedInFromEmail) {
    console.log("User logged in");
} 