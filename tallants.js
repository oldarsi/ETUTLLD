// tallants.js - Search/Filter functionality

function filterTallants() {
    // Get the search text and convert to uppercase for case-insensitive search
    const filter = document.getElementById('tallantSearch').value.toUpperCase();
    
    // Get all student cards
    const grid = document.getElementById('tallantsGrid');
    const cards = grid.getElementsByTagName('a'); 

    // Loop through all cards
    for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        
        // Get the student's name and focus field from data attributes
        const name = card.getAttribute('data-name').toUpperCase();
        const ugur = card.getAttribute('data-ugur').toUpperCase(); // Field/Focus area
        
        // Check if the name OR the focus area matches the filter text
        if (name.includes(filter) || ugur.includes(filter)) {
            card.style.display = ""; // Show the card
        } else {
            card.style.display = "none"; // Hide the card
        }
    }
}