function showMessage() {
    alert("Nature is amazing! 🌿");
}

function changeBackground() {
    const colors = ["#87CEEB", "#4CAF50", "#FFC0CB", "#90EE90", "#D2B48C"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
}
