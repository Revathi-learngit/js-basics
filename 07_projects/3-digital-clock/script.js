const clock = document.getElementById('clock');


setInterval(function (){
let date = new Date();
clock.innerHTML = date.toLocaleTimeString();
},1000);

//The setInterval() function is commonly used to set a delay for functions that are executed again and again, such as animations or repeatedly calls a function or executes a code snippet, with a fixed time delay between each call.