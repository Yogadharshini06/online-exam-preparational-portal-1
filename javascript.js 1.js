/* =====================================================
   EDuvibe PRO
   ONLINE EXAM PREPARATION PORTAL
===================================================== */


/* =====================================================
   PAGE NAVIGATION
===================================================== */

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const page = document.getElementById(pageId);

    if (page) {
        page.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =====================================================
   LOGIN
===================================================== */

function login(event) {

    event.preventDefault();

    const email =
        document.getElementById("email").value.trim();

    const password =
        document.getElementById("password").value.trim();

    if (!email || !password) {
        return;
    }

    showPage("dashboardPage");
}


/* =====================================================
   PASSWORD TOGGLE
===================================================== */

function togglePassword() {

    const password =
        document.getElementById("password");

    const icon =
        document.getElementById("eyeIcon");

    if (password.type === "password") {

        password.type = "text";

        icon.classList.remove(
            "fa-eye"
        );

        icon.classList.add(
            "fa-eye-slash"
        );

    } else {

        password.type = "password";

        icon.classList.remove(
            "fa-eye-slash"
        );

        icon.classList.add(
            "fa-eye"
        );

    }
}


/* =====================================================
   LOGOUT
===================================================== */

function logout() {

    clearInterval(timerInterval);

    showPage("loginPage");

}


/* =====================================================
   EXAM QUESTIONS
===================================================== */

const questions = [

    {
        question:
            "Which programming language is primarily used for web development?",

        options: [
            "Python",
            "JavaScript",
            "C++",
            "Java"
        ],

        answer: 1
    },

    {
        question:
            "Which keyword is used to define a function in Python?",

        options: [
            "function",
            "define",
            "def",
            "fun"
        ],

        answer: 2
    },

    {
        question:
            "Which data structure follows the FIFO principle?",

        options: [
            "Stack",
            "Queue",
            "Tree",
            "Graph"
        ],

        answer: 1
    },

    {
        question:
            "What does HTML stand for?",

        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlink Text Management Language",
            "Home Tool Markup Language"
        ],

        answer: 0
    },

    {
        question:
            "Which symbol is used for comments in JavaScript?",

        options: [
            "#",
            "//",
            "<!-- -->",
            "$$"
        ],

        answer: 1
    },

    {
        question:
            "Which of the following is a relational database?",

        options: [
            "MongoDB",
            "MySQL",
            "Redis",
            "Firebase"
        ],

        answer: 1
    },

    {
        question:
            "Which algorithm is commonly used to find the shortest path?",

        options: [
            "Dijkstra's Algorithm",
            "Binary Search",
            "Bubble Sort",
            "Linear Search"
        ],

        answer: 0
    },

    {
        question:
            "What is commonly called the brain of a computer?",

        options: [
            "RAM",
            "Hard Disk",
            "CPU",
            "Monitor"
        ],

        answer: 2
    },

    {
        question:
            "Which language is commonly used for Machine Learning?",

        options: [
            "Python",
            "HTML",
            "CSS",
            "XML"
        ],

        answer: 0
    },

    {
        question:
            "Which keyword is used to create a constant in JavaScript?",

        options: [
            "var",
            "let",
            "const",
            "constant"
        ],

        answer: 2
    }

];


/* =====================================================
   EXAM VARIABLES
===================================================== */

let currentQuestion = 0;

let selectedAnswers =
    new Array(questions.length).fill(null);

let timeLeft = 600;

let timerInterval = null;

let examSubmitted = false;


/* =====================================================
   START EXAM
===================================================== */

function startExam() {

    currentQuestion = 0;

    selectedAnswers =
        new Array(questions.length).fill(null);

    timeLeft = 600;

    examSubmitted = false;

    clearInterval(timerInterval);

    showPage("examPage");

    createQuestionNumbers();

    displayQuestion();

    updateTimer();

    startTimer();

}


/* =====================================================
   DISPLAY QUESTION
===================================================== */

function displayQuestion() {

    const q =
        questions[currentQuestion];


    document.getElementById(
        "questionNumber"
    ).textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;


    const percentage =
        Math.round(
            ((currentQuestion + 1) /
                questions.length) * 100
        );


    document.getElementById(
        "progressText"
    ).textContent =
        `${percentage}% Completed`;


    document.getElementById(
        "progress"
    ).style.width =
        `${percentage}%`;


    document.getElementById(
        "question"
    ).textContent =
        q.question;


    const options =
        document.getElementById("options");


    options.innerHTML = "";


    q.options.forEach(
        (option, index) => {

            const optionElement =
                document.createElement("div");


            optionElement.className =
                "option";


            optionElement.textContent =
                `${String.fromCharCode(65 + index)}. ${option}`;


            if (
                selectedAnswers[currentQuestion] === index
            ) {

                optionElement.classList.add(
                    "selected"
                );

            }


            optionElement.onclick =
                () => selectAnswer(index);


            options.appendChild(
                optionElement
            );

        }
    );


    const previousButton =
        document.getElementById("prevBtn");


    previousButton.disabled =
        currentQuestion === 0;


    previousButton.style.opacity =
        currentQuestion === 0 ? "0.5" : "1";


    const nextButton =
        document.getElementById("nextBtn");


    if (
        currentQuestion ===
        questions.length - 1
    ) {

        nextButton.innerHTML =
            `Finish <i class="fa-solid fa-check"></i>`;

    } else {

        nextButton.innerHTML =
            `Next <i class="fa-solid fa-arrow-right"></i>`;

    }


    updateQuestionNumbers();

    updateExamSummary();

}


/* =====================================================
   SELECT ANSWER
===================================================== */

function selectAnswer(index) {

    selectedAnswers[currentQuestion] =
        index;

    displayQuestion();

}


/* =====================================================
   NEXT QUESTION
===================================================== */

function nextQuestion() {

    if (
        currentQuestion <
        questions.length - 1
    ) {

        currentQuestion++;

        displayQuestion();

    } else {

        submitExam();

    }

}


/* =====================================================
   PREVIOUS QUESTION
===================================================== */

function previousQuestion() {

    if (currentQuestion > 0) {

        currentQuestion--;

        displayQuestion();

    }

}


/* =====================================================
   QUESTION NUMBERS
===================================================== */

function createQuestionNumbers() {

    const container =
        document.getElementById(
            "questionNumbers"
        );


    container.innerHTML = "";


    questions.forEach(
        (_, index) => {

            const button =
                document.createElement("button");


            button.className =
                "question-number";


            button.textContent =
                index + 1;


            button.onclick =
                function () {

                    currentQuestion =
                        index;

                    displayQuestion();

                };


            container.appendChild(button);

        }
    );

}


/* =====================================================
   UPDATE QUESTION NUMBERS
===================================================== */

function updateQuestionNumbers() {

    const buttons =
        document.querySelectorAll(
            ".question-number"
        );


    buttons.forEach(
        (button, index) => {

            button.classList.remove(
                "current",
                "answered"
            );


            if (
                index === currentQuestion
            ) {

                button.classList.add(
                    "current"
                );

            } else if (
                selectedAnswers[index] !== null
            ) {

                button.classList.add(
                    "answered"
                );

            }

        }
    );

}


/* =====================================================
   EXAM SUMMARY
===================================================== */

function updateExamSummary() {

    const answered =
        selectedAnswers.filter(
            answer => answer !== null
        ).length;


    const remaining =
        questions.length - answered;


    const answeredElement =
        document.getElementById(
            "answeredCount"
        );


    const remainingElement =
        document.getElementById(
            "remainingCount"
        );


    if (answeredElement) {

        answeredElement.textContent =
            answered;

    }


    if (remainingElement) {

        remainingElement.textContent =
            remaining;

    }

}


/* =====================================================
   TIMER
===================================================== */

function startTimer() {

    clearInterval(timerInterval);


    timerInterval =
        setInterval(
            function () {

                timeLeft--;

                updateTimer();


                if (timeLeft <= 0) {

                    clearInterval(
                        timerInterval
                    );

                    submitExam();

                }

            },
            1000
        );

}


function updateTimer() {

    const timer =
        document.getElementById("timer");


    if (!timer) return;


    const minutes =
        Math.floor(
            timeLeft / 60
        );


    const seconds =
        timeLeft % 60;


    timer.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;


    if (timeLeft <= 60) {

        timer.style.color =
            "#e95757";

        timer.style.animation =
            "timerWarning 0.8s infinite";

    }

}


/* =====================================================
   SUBMIT EXAM
===================================================== */

function submitExam() {

    if (examSubmitted) {
        return;
    }


    examSubmitted = true;


    clearInterval(
        timerInterval
    );


    let correct = 0;


    questions.forEach(
        (question, index) => {

            if (
                selectedAnswers[index] ===
                question.answer
            ) {

                correct++;

            }

        }
    );


    const total =
        questions.length;


    const wrong =
        total - correct;


    const percentage =
        Math.round(
            (correct / total) * 100
        );


    document.getElementById(
        "scorePercentage"
    ).textContent =
        `${percentage}%`;


    document.getElementById(
        "correctAnswers"
    ).textContent =
        correct;


    document.getElementById(
        "wrongAnswers"
    ).textContent =
        wrong;


    document.getElementById(
        "totalQuestions"
    ).textContent =
        total;


    updateResultMessage(
        percentage
    );


    animateResultRing(
        percentage
    );


    showPage("resultPage");

}


/* =====================================================
   RESULT MESSAGE
===================================================== */

function updateResultMessage(
    percentage
) {

    const message =
        document.getElementById(
            "resultMessage"
        );


    if (percentage >= 80) {

        message.textContent =
            "Excellent Performance! 🏆";

    } else if (percentage >= 60) {

        message.textContent =
            "Great Job! Keep Improving! 🎯";

    } else if (percentage >= 40) {

        message.textContent =
            "Good Effort! Keep Practicing! 💪";

    } else {

        message.textContent =
            "Keep Learning and Try Again! 📚";

    }

}


/* =====================================================
   RESULT RING
===================================================== */

function animateResultRing(
    percentage
) {

    const ring =
        document.querySelector(
            ".result-ring"
        );


    if (!ring) return;


    const degrees =
        percentage * 3.6;


    ring.style.background =
        `conic-gradient(
            #635bff 0deg ${degrees}deg,
            #eeeeF4 ${degrees}deg 360deg
        )`;

}


/* =====================================================
   RESTART EXAM
===================================================== */

function restartExam() {

    startExam();

}


/* =====================================================
   DASHBOARD
===================================================== */

function showDashboard() {

    clearInterval(
        timerInterval
    );

    showPage(
        "dashboardPage"
    );

}


/* =====================================================
   KEYBOARD NAVIGATION
===================================================== */

document.addEventListener(
    "keydown",
    function (event) {

        const examPage =
            document.getElementById(
                "examPage"
            );


        if (
            !examPage.classList.contains(
                "active"
            )
        ) {
            return;
        }


        if (event.key === "ArrowRight") {

            nextQuestion();

        }


        if (event.key === "ArrowLeft") {

            previousQuestion();

        }

    }
);


/* =====================================================
   INITIAL PAGE
===================================================== */

showPage("loginPage");


/* =====================================================
   TIMER WARNING ANIMATION
===================================================== */

const style =
    document.createElement("style");

style.textContent = `
@keyframes timerWarning {

    0%, 100% {
        transform: scale(1);
    }

    50% {
        transform: scale(1.08);
    }

}
`;

document.head.appendChild(style);