//this --> refers to currennt context
const user = {
    username: "Revathi",
    price: 999,

    welcomeMessage: function() {
        console.log(`${this.username} , welcome to website`);
        console.log(this);
    }

}

// user.welcomeMessage()
// user.username = "sam"
// user.welcomeMessage()

// console.log(this);
// the global object inside the browser is called window object so when 
// console.log(this) is executed in browser it returns window and in terminal it returns {}

// function chai(){
//     let username = "Revathi"
//     console.log(this.username);
// } "this" cant be used inside a function !!

// chai()

// const chai = function () {    ----->       const chai =  () => {    ----> arrow function
//     let username = "Revathi"                let username = "Revathi"
//     console.log(this.username);             console.log(this.username);
// }                                            }
// chai()                                       chai()

// const addTwo = (num1, num2) => {
//     return num1 + num2
// }

// const addTwo = (num1, num2) =>  num1 + num2

// const addTwo = (num1, num2) => ( num1 + num2 )
// Object to be returned inside () and return word is not needed. 

const a = (num1, num2) => {
  return { sum: num1 + num2 };
};
//🐣 if {}(that comes right after => ) then return word is needed
//🫐  to use implicit return, remove {} and return keyword

console.log(addTwo(3, 4))


// const myArray = [2, 5, 3, 7, 8]

// myArray.forEach()