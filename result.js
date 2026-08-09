const score =
    Number(localStorage.getItem("examScore")) || 0;

const total =
    Number(localStorage.getItem("totalQuestions")) || 0;

const percentage =
    total > 0
        ? Math.round((score / total) * 100)
        : 0;


document.getElementById("score").textContent =
    score;

document.getElementById("total").textContent =
    total;

document.getElementById("percentage").textContent =
    percentage + "%";


document.getElementById("dashboardBtn")
    .addEventListener("click", () => {

        window.location.href =
            "dashboard.html";

    });