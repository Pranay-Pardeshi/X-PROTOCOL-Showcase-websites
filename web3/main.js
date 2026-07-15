// ZENITH Creative Studio Interactive Script
console.log("ZENITH Creative Studio Template Initialized.");

// Simple click animation for works cards
const cards = document.querySelectorAll('.work-card');
cards.forEach(card => {
    card.addEventListener('click', () => {
        const title = card.querySelector('h3').innerText;
        alert(`Launching viewer for: ${title}`);
    });
});

// Smooth anchor scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
