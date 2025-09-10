function changeColor() {
    const colorInput = document.getElementById('colorInput');
    const color = colorInput.value.trim();
    
    if (color) {
        document.body.style.backgroundColor = color;
    } else {
        alert('Please enter a valid color (hex code like #FF0000 or color name like red)');
    }
}

function changeColorToRandom() {
    const colors = [
        '#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF',
        '#FFA500', '#800080', '#FFC0CB', '#A52A2A', '#808080', '#000080',
        '#008000', '#800000', '#808000', '#C0C0C0', '#FF69B4', '#FFD700'
    ];
    
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
    
    // Update the input field to show the selected color
    document.getElementById('colorInput').value = randomColor;
}