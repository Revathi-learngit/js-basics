// 40

/* ⭐ A promise is an "object" representing the eventual success or failure of an asynchronous operation. We handle it with .then() and .catch(), or with async/await, and it helps us avoid deeply nested callbacks.
It has three states:

Pending: still waiting ⏳
Fulfilled: succeeded, and you get a value ✅
Rejected: failed, and you get an error ❌

Once fulfilled or rejected, it can't change again.
*/

// ---------- 1. Basic promise: create first, consume later ----------

// The function passed to new Promise (the "executor") runs immediately.
// resolve and reject are given by JS so we can report success or failure.
const promiseOne = new Promise(function (resolve, reject) {
    //Do an async task
    // like DB calls, cryptography, network
    setTimeout(function () { // setTimeout fakes a slow task such as an API or DB call
        console.log('Async task is compelete'); // shows the fake task has finished
        resolve() // resolve() is what triggers .then(). Without it, the promise stays pending and "Promise consumed" never prints.
    }, 1000) // wait 1000 ms = 1 second
})

// .then() registers what to do AFTER success. It doesn't block the code below.
promiseOne.then(function () {
    console.log("Promise consumed");
})

// ---------- 2. Create and consume in one go ----------

// Useful when the promise is needed only once, so no variable is required
new Promise(function (resolve, reject) {
    setTimeout(function () {
        console.log("Async task 2");
        resolve() // mark as successful so .then() can run
    }, 1000)

}).then(function () {  //since promise is not stored in a variable, we can directly call .then()

    console.log("Async 2 resolved");
})

// ---------- 3. Passing data out of a promise ----------

const promiseThree = new Promise(function (resolve, reject) {
    setTimeout(function () {
        // Whatever we give to resolve() is received by .then()
        // object can be passed inside resolve 
        resolve({ username: "Peter", email: "peter@example.com" })
    }, 1000)
})

promiseThree.then(function (user) { // "user" is the object passed to resolve()
    console.log(user);
})

// ---------- 4. Handling errors + chaining ----------

const promiseFour = new Promise(function (resolve, reject) {
    setTimeout(function () {
        let error = true // flag to simulate failure; change to false to test success
        if (!error) {
            resolve({ username: "peter", password: "123" }) // success path
        } else {
            reject('ERROR: Something went wrong') // failure path, goes to .catch()
        }
    }, 1000)
})

promiseFour
    .then((user) => {
        console.log(user);
        return user.username // the returned value becomes the input of the next .then()
    })
    .then((username) => { // chaining keeps steps flat instead of nesting callbacks
        console.log(username);
    })
    .catch(function (error) { // one catch handles a rejection or an error from any step above
        console.log(error);
    })
    .finally(() =>
         console.log("The promise is either resolved or rejected")) // runs in both cases, e.g. to hide a loader

// ---------- 5. Same thing with async/await ----------

const promiseFive = new Promise(function (resolve, reject) {
    setTimeout(function () {
        let error = true // again, forcing the failure case
        if (!error) {
            resolve({ username: "javascript", password: "123" })
        } else {
            reject('ERROR: JS went wrong')
        }
    }, 1000)
});

// async is needed to use await inside this function, ex- what if you dont want to go ahead until db call happens then use async.await
async function consumePromiseFive() {
    try { // await has no .catch() of its own here, so try/catch handles rejection
        const response = await promiseFive // pauses only this function until the promise settles
        console.log(response); // runs only on success
    } catch (error) { // a rejected promise is thrown as an error and lands here
        console.log(error);
    }
}

consumePromiseFive() // defining a function doesn't run it, so we call it

// ---------- 6. fetch with async ----------

// async function getAllUsers(){
//     try {
//         // fetch returns a promise for the server's Response
//         const response = await fetch('https://jsonplaceholder.typicode.com/users')
//         response is in string form so use .json()
//         const data = await response.json()
//         console.log(data);
//     } catch (error) {
//         console.log("E: ", error); // network failure or invalid JSON
//     }
// }

//getAllUsers()

// ---------- 7. fetch with .then() ----------

fetch('https://api.github.com/users/hiteshchoudhary') // sends a GET request to GitHub
    .then((response) => {
        // response is not the data yet; .json() reads and parses the body.
        // Note: fetch does NOT reject on 404/500, so check response.ok in real projects.
        return response.json() // return it so the next .then() waits for the parsed data
    })
    .then((data) => {
        console.log(data); // the actual user details
    })
    .catch((error) => console.log(error)) // catches network or parsing errors

// ---------- 8. Promise.all ----------
// Use it to run independent tasks together and wait for all of them.
// It rejects as soon as any one of them rejects.
// Promise.all([promiseOne, promiseThree]).then((results) => console.log(results))


// 💡 fetch doesn't reject on a 404 or 500 response, so .catch() won't run just because of the status. Check response.ok yourself 😊