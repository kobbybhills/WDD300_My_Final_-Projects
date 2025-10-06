// js/app.js

// PART 1: IMPORT - Allows you to use loadDataAndSetup from utils.js
import { loadDataAndSetup } from './utils.js';

// PART 2: FUNCTION DEFINITIONS - (Your fetchMotivationalQuote function goes here)
async function fetchMotivationalQuote() {
    const quoteElement = document.getElementById('motivational-quote');
    const url = 'https://api.api-ninjas.com/v1/quotes'; 
    const API_KEY = 'YOUR_API_KEY_HERE'; // Your key (local test only)

    try {
        const response = await fetch(url, {
            headers: { 'X-Api-Key': API_KEY }
        });
        
        if (!response.ok) {
            console.error(`API response failed with status: ${response.status}`);
            throw new Error(`Failed to fetch quote. Status: ${response.status}`);
        }
        
        const data = await response.json();
        const randomQuote = data[0]; 
        
        quoteElement.innerHTML = `"${randomQuote.quote}" — <strong>${randomQuote.author}</strong>`;
        quoteElement.classList.add('fade-in'); 

    } catch (error) {
        console.error("Error fetching motivational quote:", error);
        quoteElement.textContent = "Nhwɛ na wunnyae. (Don't just look, get involved!)"; 
    }
}


// PART 3: MAIN EXECUTION BLOCK - This tells the functions WHEN to run
document.addEventListener('DOMContentLoaded', () => {
    // 1. Load the Twi vocabulary list and set up search/filter
    loadDataAndSetup(); 
    
    // 2. Fetch the quote from the external API
    fetchMotivationalQuote(); 
    
    // Add a quick check to confirm this file is running
    console.log("App.js initialization complete. Checking for dynamic content...");
});