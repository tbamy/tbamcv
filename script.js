// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Scroll Reveal Animation
function reveal() {
    var reveals = document.querySelectorAll(".reveal");

    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 100;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

window.addEventListener("scroll", reveal);
// Trigger reveal on load
reveal();

// Auto position orbit elements
function positionOrbitElements() {
    const orbitElements = document.querySelectorAll('.orbit i');
    const totalElements = orbitElements.length;
    const radius = 50; // 50% from center

    orbitElements.forEach((el, index) => {
        // Start from top (-Math.PI / 2)
        const angle = (index / totalElements) * (2 * Math.PI) - (Math.PI / 2);
        const x = 50 + radius * Math.cos(angle);
        const y = 50 + radius * Math.sin(angle);
        
        el.style.left = `${x}%`;
        el.style.top = `${y}%`;
        el.style.transform = `translate(-50%, -50%)`;
    });
}

// Call on load
positionOrbitElements();
