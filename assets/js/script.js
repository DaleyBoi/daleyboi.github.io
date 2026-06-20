// ── SCROLL FADE OBSERVER ──
const scrollElements = document.querySelectorAll('.scroll-fade, .scroll-fade-left');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.15 });

scrollElements.forEach(el => observer.observe(el));

// ── SKILL BAR FILL ──
const progressBars = document.querySelectorAll('.progress-bar');

const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            barObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

progressBars.forEach(bar => barObserver.observe(bar));

// ── COUNTER ANIMATION ──
const counters = document.querySelectorAll('.counter');

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = +entry.target.getAttribute('data-target');
            const label = entry.target.closest('.fact-item').querySelector('p').textContent;
            const suffix = label.includes('Technologies') || label.includes('Skills') ? '+' : '';
            let count = 0;
            const step = Math.ceil(target / 30);
            const interval = setInterval(() => {
                count += step;
                if (count >= target) {
                    entry.target.textContent = target + suffix;
                    clearInterval(interval);
                } else {
                    entry.target.textContent = count + suffix;
                }
            }, 40);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));

// ── NIGHT MODE TOGGLE ──
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const navLogo = document.getElementById('navLogo');

// Load saved preference
if (localStorage.getItem('nightMode') === 'true') {
    body.classList.add('night-mode');
    themeToggle.checked = true;
    if (navLogo) navLogo.src = 'img/logo-dark.png';
}

themeToggle.addEventListener('change', () => {
    if (themeToggle.checked) {
        // Fade logo out, swap, fade back in
        navLogo.style.opacity = '0';
        setTimeout(() => {
            navLogo.src = 'img/logo-dark.png';
            navLogo.style.opacity = '1';
        }, 300);
        body.classList.add('night-mode');
        localStorage.setItem('nightMode', 'true');
    } else {
        navLogo.style.opacity = '0';
        setTimeout(() => {
            navLogo.src = 'img/logo.png';
            navLogo.style.opacity = '1';
        }, 300);
        body.classList.remove('night-mode');
        localStorage.setItem('nightMode', 'false');
    }
});