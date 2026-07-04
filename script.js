// ============================
// CET Mentors - Shared Script
// Typing effect, particles, cursor spotlight, scroll reveal
// ============================

// Typing effect (hero terminal). Set window.CET_WORDS before this script
// runs on a page if you want different words than the default list.
(function () {
    const el = document.getElementById('typed');
    if (!el) return;

    const words = window.CET_WORDS || ["C++", "Python", "JavaScript", "Web Development"];
    let wordIndex = 0, charIndex = 0, deleting = false;

    function type() {
        const current = words[wordIndex];
        if (!deleting) {
            el.textContent = current.slice(0, charIndex + 1);
            charIndex++;
            if (charIndex === current.length) {
                deleting = true;
                setTimeout(type, 1400);
                return;
            }
        } else {
            el.textContent = current.slice(0, charIndex - 1);
            charIndex--;
            if (charIndex === 0) {
                deleting = false;
                wordIndex = (wordIndex + 1) % words.length;
            }
        }
        setTimeout(type, deleting ? 45 : 90);
    }
    type();
})();

// Scroll reveal for .section elements
(function () {
    const sections = document.querySelectorAll('.section');
    if (!sections.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    sections.forEach(s => observer.observe(s));
})();

// Floating particles
(function () {
    const particleContainer = document.getElementById('particles');
    if (!particleContainer) return;

    const particleColors = ['#A78BFA', '#8B5CF6', '#C4B5FD', '#7C3AED', '#F5F3FF'];
    for (let i = 0; i < 24; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.left = Math.random() * 100 + 'vw';
        p.style.background = particleColors[i % particleColors.length];
        p.style.boxShadow = `0 0 6px 1px ${particleColors[i % particleColors.length]}`;
        const duration = 10 + Math.random() * 14;
        p.style.animationDuration = duration + 's';
        p.style.animationDelay = (Math.random() * duration) + 's';
        particleContainer.appendChild(p);
    }
})();

// Cursor spotlight
(function () {
    const spotlight = document.getElementById('spotlight');
    if (!spotlight) return;

    window.addEventListener('mousemove', (e) => {
        spotlight.style.setProperty('--x', e.clientX + 'px');
        spotlight.style.setProperty('--y', e.clientY + 'px');
    });
})();