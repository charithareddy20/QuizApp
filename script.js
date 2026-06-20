const quizData = [

{
    question: "Which language is used for styling web pages?",
    options: ["HTML", "CSS", "Java", "Python"],
    answer: "CSS"
},

{
    question: "Which company developed Java?",
    options: ["Google", "Microsoft", "Sun Microsystems", "Apple"],
    answer: "Sun Microsystems"
},

{
    question: "What does HTML stand for?",
    options: [
        "Hyper Text Markup Language",
        "High Text Machine Language",
        "Home Tool Markup Language",
        "Hyper Tool Machine Language"
    ],
    answer: "Hyper Text Markup Language"
},

{
    question: "Which keyword is used to declare a variable in JavaScript?",
    options: ["var", "int", "string", "float"],
    answer: "var"
},

{
    question: "Which data structure follows LIFO?",
    options: ["Queue", "Array", "Stack", "Linked List"],
    answer: "Stack"
},

{
    question: "Which HTML tag is used to create a hyperlink?",
    options: ["<img>", "<a>", "<link>", "<h1>"],
    answer: "<a>"
},

{
    question: "Which Java collection stores unique elements only?",
    options: ["ArrayList", "LinkedList", "Set", "Vector"],
    answer: "Set"
},

{
    question: "Which CSS property changes text color?",
    options: ["font-style", "background", "color", "text-align"],
    answer: "color"
},

{
    question: "Which symbol is used for single-line comments in JavaScript?",
    options: ["/* */", "#", "//", "<!-- -->"],
    answer: "//"
},

{
    question: "Which data structure uses FIFO order?",
    options: ["Stack", "Queue", "Tree", "Graph"],
    answer: "Queue"
}

];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

const question = document.getElementById("question");
const options = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const questionCount = document.getElementById("questionCount");

function loadQuestion() {

    selectedAnswer = null;

    const q = quizData[currentQuestion];

    question.textContent = q.question;

    questionCount.textContent =
        `Question ${currentQuestion + 1} / ${quizData.length}`;

    options.innerHTML = "";

    q.options.forEach(option => {

        const btn = document.createElement("button");

        btn.classList.add("option");

        btn.textContent = option;

        btn.addEventListener("click", () => {

            document
                .querySelectorAll(".option")
                .forEach(button =>
                    button.classList.remove("selected"));

            btn.classList.add("selected");

            selectedAnswer = option;
        });

        options.appendChild(btn);
    });
}

nextBtn.addEventListener("click", () => {

    if (selectedAnswer === null) {

        alert("Please select an answer!");
        return;
    }

    if (selectedAnswer === quizData[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < quizData.length) {

        loadQuestion();

    } else {

        document
            .querySelector(".quiz-wrapper")
            .classList.add("hidden");

        document
            .getElementById("resultContainer")
            .classList.remove("hidden");

        const percentage =
            Math.round((score / quizData.length) * 100);

        document
            .getElementById("scoreText")
            .innerHTML = `
                Score: ${score} / ${quizData.length}<br><br>
                Percentage: ${percentage}%
            `;
    }
});

loadQuestion();