//30
const myNums = [1, 2, 3]

// const myTotal = myNums.reduce(function (acc, currval) {
//     console.log(`acc: ${acc} and currval: ${currval}`);
//     return acc + currval
// }, 0)
//    👆is accumlator
// console.log(myTotal);

/* output
acc: 0 and currval: 1
acc: 1 and currval: 2
acc: 3 and currval: 3
6

Step by Step 🍓
Round	acc (before)	    currval  	return acc + currval	acc for next round
1	    0 (initial value)	1	        0 + 1 = 1	            1
2	    1               	2       	1 + 2 = 3	            3
3	    3	                3        	3 + 3 = 6            	6                     */

const myTotal = myNums.reduce( (acc, curr) => acc+curr, 3) //-> 3 is accumulator
console.log(myTotal); //->9 


const shoppingCart = [
    {
        itemName: "js course",
        price: 2999
    },
    {
        itemName: "py course",
        price: 999
    },
    {
        itemName: "mobile dev course",
        price: 5999
    },
    {
        itemName: "data science course",
        price: 12999
    },
]

const priceToPay = shoppingCart.reduce((acc, item) => acc + item.price, 0)

console.log(priceToPay); //-> 22996
/*
Step by step 🎀🍓
Round	  acc (before)	   item.itemName	      item.price	acc + item.price	    acc for next round
1	      0 (initial)	    js course	          2999	         0 + 2999 = 2999	      2999
2	      2999	            py course	          999	         2999 + 999 = 3998	      3998
3	      3998           	mobile dev course     5999	         3998 + 5999 = 9997   	  9997
4	      9997	            data science course	  12999	         9997 + 12999 = 22996	  22996
*/