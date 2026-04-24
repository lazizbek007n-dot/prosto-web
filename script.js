// Skroll bo'lganda navbar soyasini o'zgartirish
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 20) {
        nav.style.boxShadow = '0 10px 30px rgba(0,0,0,0.08)';
    } else {
        nav.style.boxShadow = 'none';
    }
});

// Xizmatlar bloklarini sekin paydo bo'lishi (Fade-in)
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.service-item, .info-block').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});

// Qidiruv tugmasiga klik qilish animatsiyasi
const searchBtn = document.querySelector('.search-bar button');
searchBtn.addEventListener('mousedown', () => {
    searchBtn.style.transform = 'scale(0.95)';
});
searchBtn.addEventListener('mouseup', () => {
    searchBtn.style.transform = 'scale(1)';
});