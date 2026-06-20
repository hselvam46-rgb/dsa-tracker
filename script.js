
// ===== STEP 1: WAIT FOR PAGE TO LOAD =====
document.addEventListener('DOMContentLoaded', function() {
    // When page loads, restore saved progress from localStorage
    loadProgress();
});


// ===== STEP 2: UPDATE PROGRESS BAR =====
function updateProgress(checkbox) {
    // Find the card this checkbox belongs to
    const card = checkbox.closest('.card');

    // If checkbox is checked, mark card as completed
    if (checkbox.checked) {
        card.setAttribute('data-status', 'completed');
        card.classList.add('completed');
    } else {
        // If unchecked, mark card back to pending
        card.setAttribute('data-status', 'pending');
        card.classList.remove('completed');
    }

    // Recalculate and update the progress bar
    calculateProgress();

    // Save current state to localStorage
    saveProgress();
}


// ===== STEP 3: CALCULATE PROGRESS =====
function calculateProgress() {
    // Get ALL cards on the page
    const allCards = document.querySelectorAll('.card');

    // Get only completed cards
    const completedCards = document.querySelectorAll('.card.completed');

    // Total number of topics
    const total = allCards.length;

    // Number of completed topics
    const completed = completedCards.length;

    // Calculate percentage (avoid divide by zero)
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

    // Update the % text in header
    document.getElementById('progress-percent').textContent = percent + '%';

    // Update the progress bar width
    document.getElementById('progress-fill').style.width = percent + '%';

    // Update the "X of 12 topics completed" text
    document.getElementById('progress-text').textContent =
        completed + ' of ' + total + ' topics completed';

    // Change progress bar color when fully complete
    if (percent === 100) {
        document.getElementById('progress-fill').style.background =
            'linear-gradient(90deg, #22c55e, #16a34a)';
    } else {
        document.getElementById('progress-fill').style.background =
            'linear-gradient(90deg, #6c63ff, #a78bfa)';
    }
}


// ===== STEP 4: FILTER TOPICS =====
function filterTopics(filter) {
    // Get all cards
    const allCards = document.querySelectorAll('.card');

    // Get all filter buttons
    const allButtons = document.querySelectorAll('.filter-btn');

    // Remove 'active' class from all buttons first
    allButtons.forEach(function(btn) {
        btn.classList.remove('active');
    });

    // Add 'active' to the button that was clicked
    // event.target gives the clicked button
    event.target.classList.add('active');

    // Loop through every card
    allCards.forEach(function(card) {
        const status = card.getAttribute('data-status');

        if (filter === 'all') {
            // Show all cards
            card.style.display = 'flex';

        } else if (filter === 'pending') {
            // Show only pending cards
            if (status === 'pending') {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }

        } else if (filter === 'completed') {
            // Show only completed cards
            if (status === 'completed') {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        }
    });
}


// ===== STEP 5: SAVE PROGRESS TO LOCALSTORAGE =====
function saveProgress() {
    // Get all checkboxes
    const checkboxes = document.querySelectorAll('.card input[type="checkbox"]');

    // Create an empty array to store true/false for each checkbox
    const state = [];

    // Loop through each checkbox and store its checked value
    checkboxes.forEach(function(checkbox) {
        state.push(checkbox.checked);
    });

    // Save the array to localStorage as a string
    // localStorage only stores strings, so we convert array to JSON string
    localStorage.setItem('dsa-tracker-progress', JSON.stringify(state));
}


// ===== STEP 6: LOAD PROGRESS FROM LOCALSTORAGE =====
function loadProgress() {
    // Get saved data from localStorage
    const saved = localStorage.getItem('dsa-tracker-progress');

    // If no saved data found, do nothing
    if (!saved) return;

    // Convert JSON string back to array
    const state = JSON.parse(saved);

    // Get all checkboxes
    const checkboxes = document.querySelectorAll('.card input[type="checkbox"]');

    // Apply saved state to each checkbox
    checkboxes.forEach(function(checkbox, index) {
        if (state[index]) {
            // Restore checked state
            checkbox.checked = true;

            // Also restore the card's completed style
            const card = checkbox.closest('.card');
            card.setAttribute('data-status', 'completed');
            card.classList.add('completed');
        }
    });

    // Recalculate progress bar after restoring
    calculateProgress();
}