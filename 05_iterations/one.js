// FOR LOOP 🎀🧸

for (let i = 0; i <= 10; i++) {
    const element = i;
    if (element == 5) {
        //console.log("5 is best number");
    }
    //console.log(element);   
}

// console.log(element); 🍒🍭 you cant access element outside block scope

for (let i = 1; i <= 10; i++) {
    //console.log(`Outer loop value: ${i}`);
   for (let j = 1; j <= 10; j++) {
    //console.log(`Inner loop value ${j} and inner loop ${i}`); //📌 j can access i value becoz its inside scope
    //console.log(i + '*' + j + ' = ' + i*j );
   } 
}
//⏸️🐣 When inner loop is completely done, outer loop continues to its next round. ▶️🌸


let myArray = ["flash", "batman", "superman"]
//console.log(myArray.length); -> 3
for (let index = 0; index < myArray.length; index++) {
    const element = myArray[index]; //🌻 access array by giving its index value🌼
    //console.log(element); --> flash batman superman
}


// break and continue

// for (let index = 1; index <= 20; index++) {
//     if (index == 5) {
//         console.log(`Detected 5`);
//         break
//     }
//    console.log(`Value of i is ${index}`);
    
// }

for (let index = 1; index <= 20; index++) {
    if (index == 5) {
        console.log(`Detected 5`);
        continue
    }
   console.log(`Value of i is ${index}`);
    
} 
/* Output 
break 👇
Value of i is 1
Value of i is 2
Value of i is 3
Value of i is 4
Detected 5
continue👇
Value of i is 1
Value of i is 2
Value of i is 3
Value of i is 4
Detected 5
Value of i is 6
Value of i is 7
... (continues until 20)

 🍫
* break: you find a bad chocolate at number 5 and stop eating completely.🍭
* continue: you find a bad chocolate at number 5, skip just that one, and keep eating the rest.🍭 */