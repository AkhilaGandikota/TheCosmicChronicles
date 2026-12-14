// Question banks by difficulty
const questionBank = {
    easy: [
        {
            question: "Which planet is known as the Red Planet?",
            options: ["Mars", "Venus", "Jupiter", "Mercury"],
            correct: 0
        },
        {
            question: "What is the name of Earth's natural satellite?",
            options: ["Sun", "Moon", "Mars", "Venus"],
            correct: 1
        },
        {
            question: "Which is the hottest planet in our solar system?",
            options: ["Mars", "Mercury", "Venus", "Jupiter"],
            correct: 2
        },
        {
            question: "What is the name of our galaxy?",
            options: ["Andromeda", "Milky Way", "Triangulum", "Centaurus A"],
            correct: 1
        },
        {
            question: "How many planets are in our solar system?",
            options: ["7", "8", "9", "10"],
            correct: 1
        }
    ],
    hard: [
        {
            question: "What is the approximate time taken for light from the Sun to reach Earth?",
            options: ["4 minutes", "8 minutes", "12 minutes", "16 minutes"],
            correct: 1
        },
        {
            question: "Which of these is NOT a dwarf planet?",
            options: ["Ceres", "Eris", "Europa", "Pluto"],
            correct: 2
        },
        {
            question: "What is the name of the largest known dwarf galaxy orbiting the Milky Way?",
            options: ["Sagittarius", "Canis Major", "Ursa Minor", "Large Magellanic Cloud"],
            correct: 3
        },
        {
            question: "What is the approximate temperature of the Sun's core?",
            options: ["5 million °C", "10 million °C", "15 million °C", "20 million °C"],
            correct: 2
        },
        {
            question: "Which space telescope replaced the Hubble Space Telescope as NASA's flagship mission?",
            options: ["Spitzer", "Kepler", "James Webb", "Chandra"],
            correct: 2
        }
    ]
};

// Function to shuffle array
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Function to generate random questions
function generateQuestions() {
    const numQuestions = 5;
    const questions = [];
    
    // Randomly decide if this quiz will be mostly easy or hard
    const isEasyQuiz = Math.random() < 0.5;
    const primaryBank = isEasyQuiz ? questionBank.easy : questionBank.hard;
    const secondaryBank = isEasyQuiz ? questionBank.hard : questionBank.easy;
    
    // Get 3 questions from primary difficulty and 2 from secondary
    const primaryQuestions = shuffleArray([...primaryBank]).slice(0, 3);
    const secondaryQuestions = shuffleArray([...secondaryBank]).slice(0, 2);
    
    // Combine and shuffle final question set
    return shuffleArray([...primaryQuestions, ...secondaryQuestions]);
}

// Quiz state
let currentQuestion = 0;
let scoreCount = 0;
let startTime;
let isProcessing = false;
let quizQuestions = [];

// DOM Elements
const domElements = {
    startScreen: document.getElementById('startScreen'),
    quizScreen: document.getElementById('quizScreen'),
    resultScreen: document.getElementById('resultScreen'),
    startBtn: document.getElementById('startBtn'),
    questionText: document.getElementById('questionText'),
    optionsContainer: document.getElementById('optionsContainer'),
    progress: document.getElementById('progress'),
    score: document.getElementById('score'),
    correctAnswers: document.getElementById('correctAnswers'),
    timeTaken: document.getElementById('timeTaken'),
    retryBtn: document.getElementById('retryBtn'),
    currentQuestionNum: document.getElementById('currentQuestionNum'),
    totalQuestions: document.getElementById('totalQuestions')
};

// Event listeners
domElements.startBtn.addEventListener('click', startQuiz);
domElements.retryBtn.addEventListener('click', resetQuiz);

function startQuiz() {
    if (isProcessing) return;
    // Generate new set of questions
    quizQuestions = generateQuestions();
    domElements.startScreen.classList.add('hidden');
    domElements.quizScreen.classList.remove('hidden');
    startTime = new Date();
    currentQuestion = 0;
    scoreCount = 0;
    showQuestion();
}

function showQuestion() {
    if (currentQuestion >= quizQuestions.length) return;
    
    const question = quizQuestions[currentQuestion];
    domElements.questionText.textContent = question.question;
    
    // Update progress bar and question number
    domElements.progress.style.width = `${(currentQuestion / quizQuestions.length) * 100}%`;
    updateQuestionNumber();
    
    // Clear previous options
    domElements.optionsContainer.innerHTML = '';
    
    // Create option elements
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.textContent = option;
        optionElement.addEventListener('click', () => !isProcessing && checkAnswer(index));
        domElements.optionsContainer.appendChild(optionElement);
    });
}

function checkAnswer(selectedIndex) {
    isProcessing = true;
    
    const question = quizQuestions[currentQuestion];
    const options = domElements.optionsContainer.children;
    const isCorrect = selectedIndex === question.correct;
    
    Array.from(options).forEach(option => {
        option.style.pointerEvents = 'none';
    });
    
    options[selectedIndex].classList.add(isCorrect ? 'correct' : 'wrong');
    if (!isCorrect) {
        options[question.correct].classList.add('correct');
    }
    
    scoreCount += isCorrect ? 1 : 0;
    
    setTimeout(() => {
        currentQuestion++;
        isProcessing = false;
        if (currentQuestion < quizQuestions.length) {
            showQuestion();
        } else {
            showResult();
        }
    }, 1500);
}

function updateQuestionNumber() {
    domElements.currentQuestionNum.textContent = currentQuestion + 1;
    domElements.totalQuestions.textContent = quizQuestions.length;
}

function animateScore() {
    const targetScore = (scoreCount / quizQuestions.length) * 100;
    let currentDisplayScore = 0;
    const duration = 1500;
    const interval = 20;
    const steps = duration / interval;
    const increment = targetScore / steps;

    const counter = setInterval(() => {
        currentDisplayScore += increment;
        if (currentDisplayScore >= targetScore) {
            currentDisplayScore = targetScore;
            clearInterval(counter);
        }
        domElements.score.textContent = Math.round(currentDisplayScore);
    }, interval);
}

function showResult() {
    domElements.quizScreen.classList.add('hidden');
    domElements.resultScreen.classList.remove('hidden');
    
    const endTime = new Date();
    const timeElapsed = Math.floor((endTime - startTime) / 1000);
    
    animateScore();
    domElements.correctAnswers.textContent = scoreCount;
    domElements.timeTaken.textContent = `${Math.floor(timeElapsed / 60)}:${(timeElapsed % 60).toString().padStart(2, '0')}`;

    // Check for perfect score
    if (scoreCount === quizQuestions.length) {
        const perfectScoreMessage = document.createElement('div');
        perfectScoreMessage.className = 'perfect-score-message';
        perfectScoreMessage.innerHTML = `
            <h3>🌟 COSMIC GENIUS! 🌟</h3>
            <p>You've achieved absolute perfection! Your knowledge of the cosmos is truly astronomical!</p>
            <div class="achievement-badge">
                <i class="fas fa-medal"></i>
                <span>Space Master</span>
            </div>
        `;
        domElements.resultScreen.insertBefore(perfectScoreMessage, domElements.retryBtn);
    }
}

function resetQuiz() {
    if (isProcessing) return;
    currentQuestion = 0;
    scoreCount = 0;
    isProcessing = false;
    domElements.resultScreen.classList.add('hidden');
    domElements.startScreen.classList.remove('hidden');
    domElements.progress.style.width = '0%';
    
    // Remove perfect score message if it exists
    const perfectScoreMessage = document.querySelector('.perfect-score-message');
    if (perfectScoreMessage) {
        perfectScoreMessage.remove();
    }
}
