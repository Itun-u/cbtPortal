const API_URL =
    "https://opentdb.com/api.php?amount=20&type=multiple";

let questions = [];
let currentQuestion = 0;
let answers = {};

let timeLeft = 30 * 60;

const questionElement =
    document.getElementById("question");

const optionsElement =
    document.getElementById("options");

const questionNumberElement =
    document.getElementById("questionNumber");

const previousBtn =
    document.getElementById("previousBtn");

const nextBtn =
    document.getElementById("nextBtn");

const questionNumbers =
    document.getElementById("questionNumbers");

const submitBtn =
    document.getElementById("submitBtn");

const timerElement =
    document.getElementById("timer");



async function loadQuestions() {

    try {

        questionElement.textContent =
            "Loading questions...";

        const response = await fetch(API_URL);

        const data = await response.json();

        questions = data.results;

        createQuestionNumbers();

        displayQuestion();

    } catch (error) {

        console.error(error);

        questionElement.textContent =
            "Unable to load questions. Please refresh.";

    }
}



function displayQuestion() {

    const current = questions[currentQuestion];

    questionNumberElement.textContent =
        currentQuestion + 1;

    questionElement.innerHTML =
        decodeHTML(current.question);

    optionsElement.innerHTML = "";



    const options = [
        ...current.incorrect_answers,
        current.correct_answer
    ];



    options.sort(() => Math.random() - 0.5);


    options.forEach(option => {

        const button =
            document.createElement("div");

        button.className = "option";

        button.innerHTML =
            decodeHTML(option);



        if (answers[currentQuestion] === option) {

            button.classList.add("selected");

        }



        button.addEventListener("click", () => {

            answers[currentQuestion] = option;

            displayQuestion();

            createQuestionNumbers();

        });


        optionsElement.appendChild(button);

    });



    previousBtn.disabled =
        currentQuestion === 0;

    nextBtn.disabled =
        currentQuestion === questions.length - 1;

}



nextBtn.addEventListener("click", () => {


    if (!answers[currentQuestion]) {

        alert("Please select an answer first.");

        return;

    }


    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        displayQuestion();

    }

});



previousBtn.addEventListener("click", () => {

    if (currentQuestion > 0) {

        currentQuestion--;

        displayQuestion();

    }

});



function createQuestionNumbers() {

    questionNumbers.innerHTML = "";

    questions.forEach((question, index) => {

        const button =
            document.createElement("button");

        button.className = "question-btn";

        button.textContent = index + 1;


        if (answers[index]) {

            button.classList.add("answered");

        }


        button.addEventListener("click", () => {

            currentQuestion = index;

            displayQuestion();

        });


        questionNumbers.appendChild(button);

    });

}



function decodeHTML(text) {

    const textarea =
        document.createElement("textarea");

    textarea.innerHTML = text;

    return textarea.value;

}



const timer = setInterval(() => {

    timeLeft--;

    const minutes =
        Math.floor(timeLeft / 60);

    const seconds =
        timeLeft % 60;


    timerElement.textContent =
        `${minutes}:${seconds
            .toString()
            .padStart(2, "0")}`;


    if (timeLeft <= 0) {

        clearInterval(timer);

        submitExam();

    }

}, 1000);



submitBtn.addEventListener("click", () => {

    const unanswered =
        questions.length -
        Object.keys(answers).length;


    if (unanswered > 0) {

        const confirmSubmit =
            confirm(
                `You have ${unanswered} unanswered question(s). Submit anyway?`
            );

        if (!confirmSubmit) {

            return;

        }

    }


    submitExam();

});



function submitExam() {

    clearInterval(timer);

    let score = 0;

    questions.forEach((question, index) => {

        if (answers[index] === question.correct_answer) {
            score++;
        }

    });

    localStorage.setItem("examScore", score);
    localStorage.setItem("totalQuestions", questions.length);

    window.location.href = "result.html";
}


loadQuestions();