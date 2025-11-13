const cards = document.querySelectorAll('.card_empereur_s4');
const flipCards = document.querySelectorAll('.flip_card');
const p = document.querySelector('#es4_text');

// Loop through each rotating card
cards.forEach((card, index) => {
    card.addEventListener('click', () => {
        console.log("Clicked");
        p.style.display = 'none';
        // Hide all flip cards first
        flipCards.forEach(fc => fc.style.display = 'none');

        // Show the flip card = to the clicked card
        flipCards[index].style.display = 'block';
        flipCards[index].style.zIndex = 1000;
    });
});

// Hide flip cards when clicking outside
document.addEventListener('click', (e) => {
    const clickedOnCard = e.target.closest('.card_empereur_s4');
    const clickedOnFlipCard = e.target.closest('.flip_card');

    if (!clickedOnCard && !clickedOnFlipCard) {
        p.style.display = 'block';
        flipCards.forEach(fc => fc.style.display = 'none');
    }
});