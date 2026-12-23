// Immediately Invoked Function Expressions (IIFE) --> ()()
// avoid global namespace pollution.

// put the function inside ()


//    |
//    |
//    ↓
// named IIFE

(function dbCall(){ 
    console.log(`DB CONNECTED`);
})();   // use ; to write 2 IIFE
//    |
//    |
//    ↓
// unnamed IIFE
( (name) => {
    console.log(`DB CONNECTED TWO ${name}`);
} )('revathi')
