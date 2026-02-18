const questions = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Tool ML", "Hyperlinks ML", "None"],
        answer: 0
    },
    {
        question: "Which language is used for styling?",
        options: ["HTML", "CSS", "Python", "C++"],
        answer: 1
    },
    {
        question: "JavaScript is used for?",
        options: ["Backend only", "Styling", "Interactivity", "Database"],
        answer: 2
    },
    {
        question: "Python is popular for?",
        options: ["AI", "Web", "Automation", "All of the above"],
        answer: 3
    }
];

let current = 0;
let xp = 0;
let streak = 0;
let level = 1;
let timeLeft = 30;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const xpEl = document.getElementById("xp");
const streakEl = document.getElementById("streak");
const progressEl = document.getElementById("progress");
const timeEl = document.getElementById("time");
const levelEl = document.getElementById("level");

function loadQuestion() {
    const q = questions[current];
    questionEl.textContent = q.question;
    optionsEl.innerHTML = "";

    q.options.forEach((option, index) => {
        const btn = document.createElement("button");
        btn.textContent = option;
        btn.onclick = () => checkAnswer(index, btn);
        optionsEl.appendChild(btn);
    });

    updateProgress();
}

function checkAnswer(index, button) {
    if (index === questions[current].answer) {
        xp += 10;
        streak++;
        button.classList.add("correct");
        showBadge("🔥 Correct! +10 XP");
    } else {
        streak = 0;
        button.classList.add("wrong");
        showBadge("❌ Wrong Answer");
    }

    updateStats();

    setTimeout(() => {
        current++;
        if (current < questions.length) {
            loadQuestion();
        } else {
            endGame();
        }
    }, 800);
}

function updateStats() {
    xpEl.textContent = xp;
    streakEl.textContent = streak;

    if (xp >= 30) {
        level = 2;
        levelEl.textContent = "Level 2 🚀";
    }
}

function updateProgress() {
    progressEl.style.width = (current / questions.length) * 100 + "%";
}

function showBadge(text) {
    const badge = document.createElement("div");
    badge.className = "badge";
    badge.textContent = text;
    document.querySelector(".container").appendChild(badge);

    setTimeout(() => badge.remove(), 800);
}

function endGame() {
    questionEl.textContent = "🎉 Quiz Completed!";
    optionsEl.innerHTML = "<h3>Your Total XP: " + xp + "</h3>";
    progressEl.style.width = "100%";
    saveScore(xp);
    loadLeaderboard();
}

function startTimer() {
    const timer = setInterval(() => {
        timeLeft--;
        timeEl.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            endGame();
        }
    }, 1000);
}

function saveScore(score) {
    let scores = JSON.parse(localStorage.getItem("rankifyScores")) || [];
    scores.push(score);
    scores.sort((a, b) => b - a);
    scores = scores.slice(0, 5);
    localStorage.setItem("rankifyScores", JSON.stringify(scores));
}

function loadLeaderboard() {
    const scores = JSON.parse(localStorage.getItem("rankifyScores")) || [];
    const list = document.getElementById("leaderboard");
    list.innerHTML = "";

    scores.forEach(score => {
        const li = document.createElement("li");
        li.textContent = "XP: " + score;
        list.appendChild(li);
    });
}

loadQuestion();
loadLeaderboard();
startTimer();
