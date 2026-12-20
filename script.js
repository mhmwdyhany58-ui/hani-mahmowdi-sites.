'use strict';

/* ۱. مدیریت تم روشن/تاریک */
const root = document.documentElement;
const themeToggle = document.querySelector('#theme-toggle');

function getInitialTheme() {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function applyTheme(theme) {
    root.dataset.theme = theme;
    const isLight = theme === 'light';
    themeToggle.textContent = isLight ? '☀️' : '🌙';
    themeToggle.setAttribute(
        'aria-label',
        isLight ? 'فعال‌سازی تم تاریک' : 'فعال‌سازی تم روشن'
    );
}

applyTheme(getInitialTheme());

themeToggle.addEventListener('click', () => {
    const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
});


/* ۲. ارسال فرم تماس به واتساپ */
const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

// ⚠️ شماره واتساپ خودت را با کد کشور ۹۸ و بدون صفر اول بگذار
const WHATSAPP_NUMBER = '989013733929';

contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        formStatus.textContent = 'لطفاً خطاهای فرم را برطرف کنید.';
        formStatus.dataset.state = 'error';
        return;
    }

    const name = document.querySelector('#name').value.trim();
    const phone = document.querySelector('#phone').value.trim();
    const message = document.querySelector('#message').value.trim();

    const text = سلام، پیام جدید از سایت:\n\nنام: ${name}\nشماره: ${phone}\nپیام: ${message};
    const url = https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)};

    window.open(url, '_blank', 'noopener');
    formStatus.textContent = 'در حال انتقال به واتساپ...';
    formStatus.dataset.state = 'success';
    contactForm.reset();
});


/* ۳. هایلایت لینک منوی فعال هنگام اسکرول */
const navLinks = document.querySelectorAll('nav a[href^="#"]');
const sections = [...document.querySelectorAll('header[id], main section[id]')];

const linkMap = new Map();
navLinks.forEach((link) => {
    const id = link.getAttribute('href').slice(1);
    linkMap.set(id, link);
});

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            navLinks.forEach((link) => link.removeAttribute('aria-current'));
            const activeLink = linkMap.get(entry.target.id);
            if (activeLink) activeLink.setAttribute('aria-current', 'page');
        });
    },
    { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
);

sections.forEach((section) => observer.observe(section));