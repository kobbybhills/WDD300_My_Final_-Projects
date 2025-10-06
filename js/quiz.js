// js/quiz.js

// This class handles all the logic for selecting questions, checking answers, and tracking score.
export class Quiz {
    constructor(vocabData) {
        this.fullVocab = vocabData; // The entire vocabulary list (20+ words)
        this.questions = [];        // The 10 words selected for this quiz
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.numQuestions = 10;
        this.totalQuestions = 0;
    }

    // Shuffles an array (used for randomizing words and options)
    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    // 1. Starts a new quiz by selecting 10 random words.
    startQuiz() {
        // Shuffle the full vocab list and slice the first 'numQuestions' words.
        const shuffledVocab = this.shuffleArray([...this.fullVocab]);
        this.questions = shuffledVocab.slice(0, this.numQuestions);
        this.totalQuestions = this.questions.length;
        this.currentQuestionIndex = 0;
        this.score = 0;
    }

    // 2. Gets the data for the current question
    getCurrentQuestion() {
        if (this.currentQuestionIndex >= this.totalQuestions) {
            return null; // Quiz is over
        }
        return this.questions[this.currentQuestionIndex];
    }
    
    // 3. Generates a list of options (the correct answer + 3 distractors)
    getOptions() {
        const currentWord = this.getCurrentQuestion();
        if (!currentWord) return [];

        const correctAnswer = currentWord.english;
        const options = [correctAnswer];

        // Filter out the current word and its category to find distractors
        const distractorsPool = this.fullVocab.filter(word => 
            word.english !== correctAnswer
        );

        // Randomly select 3 unique incorrect answers (distractors)
        const shuffledDistractors = this.shuffleArray(distractorsPool);
        for (let i = 0; options.length < 4 && i < shuffledDistractors.length; i++) {
            options.push(shuffledDistractors[i].english);
        }

        // Return the final list of options, shuffled so the correct answer isn't always in the same spot
        return this.shuffleArray(options);
    }

    // 4. Checks the user's answer and updates the score.
    checkAnswer(selectedAnswer) {
        const currentWord = this.getCurrentQuestion();
        let isCorrect = false;

        if (currentWord.english === selectedAnswer) {
            this.score++;
            isCorrect = true;
        }

        this.currentQuestionIndex++;
        return isCorrect;
    }

    isFinished() {
        return this.currentQuestionIndex >= this.totalQuestions;
    }
}