//var c = 300
let a = 300
if (true) {
    let a = 10
    const b = 20
    // console.log("INNER: ", a); 🌹🪻 4-6 is block scope
    
}



// console.log(a);
// console.log(b);
// console.log(c);

// 🌸 two() can use one() variables but one() can use two() variable 🍨its like child can take parent ice cream but parent cant take childs icecream 🍭
function one(){
    const username = "revathi"

    function two(){
        const website = "youtube"
        console.log(username);
    }
    // console.log(website);

     two()

}

// one()

if (true) {
    const username = "revathi"
    if (username === "revathi") {
        const website = " youtube"
        // console.log(username + website);
    }
    // console.log(website);
}

// console.log(username);


// ++++++++++++++++++ interesting ++++++++++++++++++


console.log(addone(5))

function addone(num){
    return num + 1
}



addTwo(5)
const addTwo = function(num){
    return num + 2
}