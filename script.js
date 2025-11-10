// ===== Global State Management =====
let currentTheme = localStorage.getItem('theme') || 'light';
let currentLang = localStorage.getItem('language') || 'en';

// ===== Theme Management =====
function initTheme() {
    // Apply saved theme on page load
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon();
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    updateThemeIcon();
}

function updateThemeIcon() {
    const themeIcon = document.querySelector('.theme-icon');
    if (themeIcon) {
        themeIcon.textContent = currentTheme === 'light' ? '🌙' : '☀️';
    }
}

// ===== Language Management =====
function initLanguage() {
    // Apply saved language on page load
    document.documentElement.setAttribute('lang', currentLang);
    updateLanguageContent();
    updateLanguageButton();
}

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'de' : 'en';
    document.documentElement.setAttribute('lang', currentLang);
    localStorage.setItem('language', currentLang);
    updateLanguageContent();
    updateLanguageButton();
}

function updateLanguageContent() {
    // Update all elements with data-en and data-de attributes
    const elements = document.querySelectorAll('[data-en][data-de]');

    elements.forEach(element => {
        const enText = element.getAttribute('data-en');
        const deText = element.getAttribute('data-de');

        if (currentLang === 'en') {
            element.textContent = enText;
        } else {
            element.textContent = deText;
        }
    });

    // Handle special sections that need to be shown/hidden based on language
    const enSections = document.querySelectorAll('[data-en=""]');
    const deSections = document.querySelectorAll('[data-de=""]');

    enSections.forEach(section => {
        section.style.display = currentLang === 'en' ? 'block' : 'none';
    });

    deSections.forEach(section => {
        section.style.display = currentLang === 'de' ? 'block' : 'none';
    });
}

function updateLanguageButton() {
    const langButton = document.getElementById('lang-toggle');
    if (langButton) {
        // Show "German" when in English mode, "English" when in German mode
        langButton.textContent = currentLang === 'en' ? 'German' : 'English';
    }
}

// ===== Animation on Scroll =====
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements with animation classes
    document.querySelectorAll('.animate-fade-in, .animate-slide-up').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ===== Copy to Clipboard =====
function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showNotification(currentLang === 'en' ? 'Copied to clipboard!' : 'In die Zwischenablage kopiert!');
        }).catch(err => {
            console.error('Failed to copy:', err);
            fallbackCopyToClipboard(text);
        });
    } else {
        fallbackCopyToClipboard(text);
    }
}

function fallbackCopyToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();

    try {
        document.execCommand('copy');
        showNotification(currentLang === 'en' ? 'Copied to clipboard!' : 'In die Zwischenablage kopiert!');
    } catch (err) {
        console.error('Failed to copy:', err);
        showNotification(currentLang === 'en' ? 'Failed to copy' : 'Kopieren fehlgeschlagen', true);
    }

    document.body.removeChild(textArea);
}

// ===== Notification System =====
function showNotification(message, isError = false) {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notif => notif.remove());

    // Create notification
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;

    // Style notification
    notification.style.position = 'fixed';
    notification.style.top = '100px';
    notification.style.right = '20px';
    notification.style.padding = '1rem 1.5rem';
    notification.style.background = isError ? '#dc3545' : 'var(--accent-color)';
    notification.style.color = 'white';
    notification.style.borderRadius = '12px';
    notification.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
    notification.style.zIndex = '10000';
    notification.style.animation = 'slideIn 0.3s ease';
    notification.style.fontWeight = '600';

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation styles for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== Event Listeners =====
function initEventListeners() {
    // Theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    // Language toggle
    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
        langToggle.addEventListener('click', toggleLanguage);
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ===== Initialization =====
function init() {
    initTheme();
    initLanguage();
    initScrollAnimations();
    initEventListeners();

    // Add a small delay to ensure animations trigger after page load
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
}

// Initialize on DOM content loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Re-apply language on page changes (for SPA-like behavior)
window.addEventListener('pageshow', function(event) {
    if (event.persisted) {
        updateLanguageContent();
    }
});
