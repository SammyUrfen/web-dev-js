function getScore() {
    let score = 0;
    let answers = ["D", "B", "C", "B", "D"];
    let allQuestions = document.querySelectorAll(".question");
    for (let i = 0; i < answers.length; i++) {
        let userAnswer = document.getElementsByName("q" + (i + 1));
        let question = allQuestions[i];
        for (let j = 0; j < userAnswer.length; j++) {
            if ((userAnswer[j].checked) && (userAnswer[j].value == answers[i])) {    
                score++;
                question.classList.add("correct");
            }
        }
        if (!question.classList.contains("correct")) {
            question.classList.add("wrong");
        }
    }
    return score;
}


let submit = document.querySelector(".submit");
submit.addEventListener("click", function (e) {
    let score = getScore();
    let result = document.querySelector(".result");
    result.classList.remove("hide");
    let para = result.querySelector("p");
    para.innerText = "Your score is " + score + " out of 5";
})