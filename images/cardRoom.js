const cards = document.querySelectorAll('.card');
const flipCards = document.querySelectorAll('.flip_card');

// Loop through each rotating card
cards.forEach((card, index) => {
    card.addEventListener('click', () => {
        // Hide all flip cards first
        flipCards.forEach(fc => fc.style.display = 'none');

        // Show the flip card = to the clicked card
        flipCards[index].style.display = 'block';
        flipCards[index].style.zIndex = 1000;
    });
});

// Hide flip cards when clicking outside
document.addEventListener('click', (e) => {
    const clickedOnCard = e.target.closest('.card');
    const clickedOnFlipCard = e.target.closest('.flip_card');

    if (!clickedOnCard && !clickedOnFlipCard) {
        flipCards.forEach(fc => fc.style.display = 'none');
    }
});

/*
const cards = document.querySelectorAll('.card');
const flipCard = document.querySelector('.flip_card');

// Function to show flip_card
cards.forEach((card, index) => {
    card.addEventListener('click', () => {
        flipCard.style.display = 'block';
        flipCard.style.zIndex = 1000;

        // card content
        const cardContent = card.querySelector('.card_flip').innerHTML;
        flipCard.querySelector('.card_flip').innerHTML = cardContent;
    });
});

// hide flip_card when clicking outside card
document.addEventListener('click', (e) => {
    if (!flipCard.contains(e.target) && !e.target.closest('.card')) {
        flipCard.style.display = 'none';
        flipCard.style.zIndex = 0;
    }
});
*/