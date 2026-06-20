const square = document.getElementById("square");
const scoreText = document.getElementById("score");
let score = 0;

function moveSquare(){
    const x = Math.random()*450;
    const y = Math.random()*450;

    square.style.left = x + "px";
    square.style.top = y + "px";
}

square.addEventListener("click", () => {
    score++;
    scoreText.textContent = score;
    moveSquare();
});

moveSquare();
