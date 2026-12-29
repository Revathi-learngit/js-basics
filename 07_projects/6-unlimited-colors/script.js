// 38 17:00
// Returns a random hex colour, e.g. "#3FA9C2"
const randomColor = function () {
  const hex = '0123456789ABCDEF';
  let color = '#'; // hex colours start with #

  for (let i = 0; i < 6; i++) {
    color += hex[Math.floor(Math.random() * 16)]; // its like color = color + hex[2] or any random num instead of 2
  }

  return color;
};

let intervalId;
const startChangingColor = function () {
  if (!intervalId) {
    intervalId = setInterval(changeBgColor, 1000);
  }

  function changeBgColor() {
    document.body.style.backgroundColor = randomColor();
  }
}

const stopChangingColor = function () {
  clearInterval(intervalId);
  intervalId = null;
}

document.querySelector('#start').addEventListener
  ('click', startChangingColor);
document.querySelector('#stop').addEventListener
  ('click', stopChangingColor);