// js/quiz-app.js
import { Quiz } from './quiz.js';

let quizInstance; // Holds our active Quiz game object
const NUM_QUESTIONS = 10; // Ensure consistency

// --- DOM ELEMENTS ---
const quizArea = document.getElementById('quiz-area');
const resultsArea = document.getElementById('results-area');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const scoreElement = document.getElementById('quiz-score');
const currentQNumElement = document.getElementById('current-question-number');
const totalQElement = document.getElementById('total-questions');
const finalScoreMsg = document.getElementById('final-score-message');
const restartButton = document.getElementById('restart-button');


// --- CORE RENDERING FUNCTIONS ---

// 1. Renders the current question and options to the page
function renderQuestion() {
    const currentWord = quizInstance.getCurrentQuestion();
    if (!currentWord) return; 

    const options = quizInstance.getOptions();

    // Set the Twi word as the question text
    questionText.textContent = `What does "${currentWord.word}" mean?`;

    // Clear old options
    optionsContainer.innerHTML = ''; 

    // Update status bar
    currentQNumElement.textContent = quizInstance.currentQuestionIndex + 1;
    scoreElement.textContent = quizInstance.score;
    totalQElement.textContent = quizInstance.totalQuestions;


    options.forEach(option => {
        const button = document.createElement('button');
        button.className = 'word-card'; // Reuse the word-card styling for options
        button.textContent = option;
        button.setAttribute('data-answer', option);

        // Attach the click handler to each option button
        button.addEventListener('click', handleAnswerClick);

        optionsContainer.appendChild(button);
    });
}

// 2. Handles the user clicking an answer option
function handleAnswerClick(event) {
    // Disable all options immediately to prevent double-clicking
    document.querySelectorAll('#options-container button').forEach(btn => btn.disabled = true);

    const selectedAnswer = event.target.getAttribute('data-answer');
    const isCorrect = quizInstance.checkAnswer(selectedAnswer);

    // Provide visual feedback
    event.target.style.backgroundColor = isCorrect ? '#4CAF50' : '#F44336';
    event.target.style.color = 'white';

    setTimeout(() => {
        if (quizInstance.isFinished()) {
            renderResults();
        } else {
            renderQuestion(); // Move to the next question
        }
    }, 1000); // Wait 1 second before moving on
}

// 3. Displays the final score and results screen
function renderResults() {
    quizArea.style.display = 'none';
    resultsArea.style.display = 'block';

    const finalScore = quizInstance.score;
    finalScoreMsg.textContent = `You scored ${finalScore} out of ${quizInstance.totalQuestions}!`;

    // Attach restart listener
    restartButton.addEventListener('click', initQuiz);
}


// --- INITIALIZATION ---

// Main function to load data and start the quiz
async function initQuiz() {
    // 1. Reset display areas
    quizArea.style.display = 'block';
    resultsArea.style.display = 'none';
    
    try {
        // 2. Load the vocabulary data (must be the same as in utils.js)
        const response = await fetch('data/asante-twi-vocab.json');
        const vocabData = await response.json();
        
        // 3. Initialize the Quiz class
        quizInstance = new Quiz(vocabData);
        quizInstance.startQuiz();

        // 4. Start the quiz display
        renderQuestion();
        
    } catch (error) {
        questionText.textContent = "Error: Could not load vocabulary data for the quiz.";
        console.error("Quiz initialization failed:", error);
    }
}

// Ensure the quiz starts when the page loads
document.addEventListener('DOMContentLoaded', initQuiz);