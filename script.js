window.addEventListener('scroll', () => {
    // 1. Zoom Logic for Title
    const scrollPos = window.scrollY;
    const title = document.querySelector('.main-title');
    const heroHeight = document.querySelector('.hero').offsetHeight;
    
    // Hitung scale berdasarkan scroll (Maksimal scale 100 untuk "masuk" ke layar)
    if (scrollPos < heroHeight) {
        const scaleValue = 1 + (scrollPos / 100);
        const opacityValue = 1 - (scrollPos / (heroHeight * 0.8));
        title.style.transform = `scale(${scaleValue})`;
        title.style.opacity = opacityValue;
    }

    // 2. Skill Cards Parallax Horizontal
    const skillSection = document.querySelector('.skills-section');
    const cards = document.querySelector('.skill-cards');
    const sectionTop = skillSection.offsetTop;
    const sectionHeight = skillSection.offsetHeight;

    if (scrollPos > sectionTop && scrollPos < sectionTop + sectionHeight) {
        const xTranslate = (scrollPos - sectionTop) / 10;
        // Opsional: Geser kartu secara horizontal saat scroll ke bawah
        // cards.style.transform = `translateX(-${xTranslate}px)`;
    }
});

// Reveal Cards on Scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "rotateY(0deg) translateY(0)";
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.card').forEach(card => observer.observe(card));
