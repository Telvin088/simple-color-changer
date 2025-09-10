const colorInput = document.getElementById("colorInput");
const randomColorBtn = document.getElementById("randomColor");
const colorName = document.getElementById("colorName");

// function to get random color from an array
colors = ["red", "yellow", "green", "purple", "salmon", "pink"];

const generateRandomColor = () => {
  let randomColor = colors[Math.floor(Math.random() * colors.length)];
  document.body.style.backgroundColor = randomColor
  colorName.textContent = randomColor.toUpperCase()
};

