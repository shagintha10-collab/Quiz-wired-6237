function submitQuiz() {
    let score = 0;
    const selected = document.querySelectorAll('input[type="radio"]:checked');
    
    selected.forEach(ans => {
        if (ans.value === "correct") score++;
    });

    localStorage.setItem("userScore", score);
    window.location.href = "result.html";
}