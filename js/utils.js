// js/utils.js

// Holds the full list of vocabulary words once loaded.
let fullVocabList = []; 

// --- 1. DATA LOADING ---
export async function loadDataAndSetup() {
    try {
        const response = await fetch('data/asante-twi-vocab.json');
        
        if (!response.ok) {
            throw new Error(`Data loading failed! Status: ${response.status}`);
        }
        
        fullVocabList = await response.json();
        console.log("Vocabulary data loaded successfully.", fullVocabList.length, "words found.");
        
        setupFilters();
        renderVocabList(fullVocabList);

    } catch (error) {
        const container = document.getElementById('vocab-container');
        container.innerHTML = `<p>Sorry, the vocabulary list couldn't load right now. ${error.message}</p>`;
        console.error("Could not load vocabulary data:", error);
    }
}


// --- 2. AUDIO PLAYBACK LOGIC (SPEECHSYNTHESIS API) ---
/**
 * Handles the logic for playing the audio for a Twi word using the Browser's SpeechSynthesis API.
 * @param {string} twiWord - The Twi word to speak.
 */
function playAudio(twiWord) {
    if ('speechSynthesis' in window) {
        // Create a new speech utterance object with the Twi word
        const utterance = new SpeechSynthesisUtterance(twiWord);
        
        // Slow down the speech slightly for clarity and better pacing
        utterance.rate = 0.8; 
        
        // Stop any currently speaking audio to prevent overlap
        window.speechSynthesis.cancel();
        
        // Speak the word
        window.speechSynthesis.speak(utterance);
        
    } else {
        // Fallback for browsers that don't support the API
        console.error("Browser does not support the Web Speech API.");
        alert(`Audio feature is not supported in this browser for the word: ${twiWord}.`);
    }
}


// --- 3. RENDERING (FINALIZED) ---
// Creates the HTML card for a single vocabulary word.
function createWordCard(word) {
    // We add a class to the favorite button to track its state (visually changes the star)
    const isFavoriteClass = word.isFavorite ? 'favorite-active' : '';

    return `
        <div class="word-card">
            <h3 class="twi-word">${word.word} 
                <button class="audio-btn" data-word="${word.word}">🔊</button>
            </h3>
            <p class="english-meaning">${word.english}</p>
            <p class="category-tag">${word.category}</p>
            <p class="example-sentence">Example: <em>${word.example}</em></p>
            <button class="favorite-btn ${isFavoriteClass}" data-word="${word.word}">⭐</button>
        </div>
    `;
}

// Handles clicking the favorite button (NEW FUNCTION)
function toggleFavorite(word) {
    // In a real app, this would save the favorite status to local storage.
    // Here, we just toggle the appearance.
    
    // Find the word in the master list and toggle its state (for future filtering/rendering)
    const wordObject = fullVocabList.find(w => w.word === word);
    if (wordObject) {
        wordObject.isFavorite = !wordObject.isFavorite;
    }
}

// Renders the list of words to the page and attaches listeners. (FINALIZED)
export function renderVocabList(vocabArray) {
    const container = document.getElementById('vocab-container');
    
    if (vocabArray.length === 0) {
        container.innerHTML = `<p>No words match your search or filter.</p>`;
        return;
    }

    // 1. Generate and insert the HTML for all cards
    container.innerHTML = vocabArray.map(createWordCard).join('');
    
    // 2. ATTACH LISTENERS: Find all audio buttons and favorite buttons
    
    // Audio Buttons
    const audioButtons = document.querySelectorAll('.audio-btn');
    audioButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const twiWord = event.currentTarget.getAttribute('data-word');
            playAudio(twiWord);
        });
    });

    // Favorite Buttons (NEW LOGIC)
    const favoriteButtons = document.querySelectorAll('.favorite-btn');
    favoriteButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const twiWord = event.currentTarget.getAttribute('data-word');
            
            // Toggle the visual class
            event.currentTarget.classList.toggle('favorite-active');
            
            // Toggle the state in the data (optional but good practice)
            toggleFavorite(twiWord);
        });
    });
}


// --- 4. FILTERING / SEARCH SETUP (NO CHANGE) ---
function setupFilters() {
    const searchBar = document.getElementById('search-bar');
    const filterDropdown = document.getElementById('category-filter');
    
    const categories = [...new Set(fullVocabList.map(word => word.category))];
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        filterDropdown.appendChild(option);
    });

    searchBar.addEventListener('input', applyFilters);
    filterDropdown.addEventListener('change', applyFilters);
}

// The core function that handles both search and filter logic (NO CHANGE)
function applyFilters() {
    const searchTerm = document.getElementById('search-bar').value.toLowerCase();
    const category = document.getElementById('category-filter').value;

    const filteredList = fullVocabList.filter(word => {
        const matchesSearch = word.word.toLowerCase().includes(searchTerm) || 
                              word.english.toLowerCase().includes(searchTerm);
        
        const matchesCategory = category === 'all' || word.category === category;
        
        return matchesSearch && matchesCategory;
    });

    renderVocabList(filteredList);
}