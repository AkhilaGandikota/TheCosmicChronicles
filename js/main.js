// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    initializeModuleCards();
    initializeParallax();
    initializeSearch();
    createStarBackground();
});

// Initialize Navigation
function initializeNavigation() {
    // Smooth scroll functionality
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Navbar transparency on scroll
    const nav = document.querySelector('.space-nav');
    window.addEventListener('scroll', () => {
        nav.style.background = window.scrollY > 100 
            ? 'rgba(2, 11, 45, 0.95)'
            : 'rgba(2, 11, 45, 0.8)';
    });
}

// Scroll Animation for Modules
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Initialize Module Cards
function initializeModuleCards() {
    const moduleCards = document.querySelectorAll('.module-card');
    
    moduleCards.forEach((card, index) => {
        // Add staggered delay for each card
        card.style.transitionDelay = `${index * 0.2}s`;
        observer.observe(card);

        // Add click handler
        card.addEventListener('click', (e) => {
            if (!e.target.classList.contains('module-link')) {
                const link = card.querySelector('.module-link');
                if (link) link.click();
            }
        });

        // Add hover effects
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
        });
    });
}

// Initialize Parallax Effect
function initializeParallax() {
    const heroSection = document.querySelector('.hero-section');
    let lastScrollY = window.scrollY;
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const currentScroll = window.pageYOffset;
                heroSection.style.transform = `translate3d(0, ${currentScroll * 0.5}px, 0)`;
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

// Initialize Search Functionality
function initializeSearch() {
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('focus', () => {
            searchInput.parentElement.style.boxShadow = '0 0 20px rgba(255, 232, 31, 0.3)';
        });

        searchInput.addEventListener('blur', () => {
            searchInput.parentElement.style.boxShadow = 'none';
        });

        searchInput.addEventListener('input', debounce((e) => {
            const searchTerm = e.target.value.toLowerCase();
            // Implement search logic here
        }, 300));
    }
}

// Create Star Background
function createStarBackground() {
    const starsContainer = document.createElement('div');
    starsContainer.classList.add('stars-container');
    document.body.prepend(starsContainer);

    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.width = `${Math.random() * 3}px`;
        star.style.height = star.style.width;
        star.style.animationDuration = `${Math.random() * 3 + 2}s`;
        star.style.animationDelay = `${Math.random() * 3}s`;
        starsContainer.appendChild(star);
    }
}

// Utility function for search debouncing
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});