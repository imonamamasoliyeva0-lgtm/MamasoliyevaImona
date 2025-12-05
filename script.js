/* Telegram bot sozlamalari */
const BOT_TOKEN = "7694410590:AAFOqnOgS_28X6TE4r2YTVluiDxraVz9Qcg";
const CHAT_ID = "7503408757";

// ============================================
// DOM ELEMENTS
// ============================================
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
const navLinks = document.querySelectorAll('.nav-link');
const themeToggle = document.getElementById('themeToggle');
const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');
const backToTopBtn = document.getElementById('backToTop');
const fadeElements = document.querySelectorAll('.fade-in');

// ============================================
// MOBILE NAVIGATION
// ============================================
if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
        const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', !isExpanded);
        mainNav.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 767) {
                mainNav.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    });
}

// ============================================
// THEME
// ============================================
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function updateThemeIcon(theme) {
    const icon = themeToggle?.querySelector('.theme-icon');
    if (icon) icon.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
    const html = document.documentElement;
    const newTheme = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

themeToggle?.addEventListener('click', toggleTheme);

// ============================================
// FADE-IN
// ============================================
function checkFadeIn() {
    fadeElements.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 150) el.classList.add('visible');
    });
}

window.addEventListener('scroll', checkFadeIn);
window.addEventListener('load', checkFadeIn);

// ============================================
// BACK TO TOP
// ============================================
function toggleBackToTop() {
    backToTopBtn?.classList.toggle('visible', window.scrollY > 300);
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.addEventListener('scroll', toggleBackToTop);
backToTopBtn?.addEventListener('click', scrollToTop);

// ============================================
// VALIDATION
// ============================================
function validateName(name) {
    if (name.trim().length < 2) return "Ism kamida 2 ta harf bo‘lsin";
    return "";
}

function validateEmail(email) {
    const r = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return r.test(email) ? "" : "Email noto‘g‘ri";
}

function validateMessage(message) {
    return message.trim().length >= 10 ? "" : "Xabar kamida 10 ta belgi";
}

function showSuccessMessage() {
    successMessage.classList.add("show");
    setTimeout(() => successMessage.classList.remove("show"), 5000);
}

function clearForm() {
    contactForm.reset();
}

// ============================================
// ✅ TELEGRAMGA XABAR YUBORISH
// ============================================
contactForm?.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if (validateName(name) || validateEmail(email) || validateMessage(message)) {
        alert("Ma’lumotlar to‘liq emas!");
        return;
    }

    const text = `
📩 YANGI XABAR!

👤 Ism: ${name}
📧 Email: ${email}
📝 Xabar: ${message}
    `;

    fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            chat_id: CHAT_ID,
            text: text
        })
    })
    .then(res => res.json())
    .then(data => {
        if (data.ok) {
            showSuccessMessage();
            clearForm();
        } else {
            alert("Xabar yuborilmadi!");
        }
    })
    .catch(err => {
        alert("Internet xatosi!");
        console.error(err);
    });
});

document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    toggleBackToTop();
    checkFadeIn();
});
