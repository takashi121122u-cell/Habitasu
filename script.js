// ===== Header Scroll Effect =====
const header = document.getElementById('header');

function handleScroll() {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

window.addEventListener('scroll', handleScroll);

// ===== Mobile Menu Toggle =====
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileNav = document.getElementById('mobile-nav');

if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileNav.classList.toggle('active');
        mobileMenuBtn.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const mobileLinks = mobileNav.querySelectorAll('.nav-link, .btn');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
        });
    });
}

// ===== FAQ Accordion =====
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');

    question.addEventListener('click', () => {
        // Close other items
        faqItems.forEach(otherItem => {
            if (otherItem !== item && otherItem.classList.contains('active')) {
                otherItem.classList.remove('active');
            }
        });

        // Toggle current item
        item.classList.toggle('active');
    });
});

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            const headerHeight = header.offsetHeight;
            const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Intersection Observer for Animations =====
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const animateOnScroll = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
        }
    });
};

const observer = new IntersectionObserver(animateOnScroll, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.concern-card, .feature-card, .price-card, .faq-item').forEach(el => {
    el.classList.add('animate-target');
    observer.observe(el);
});

// Add CSS for animation
const style = document.createElement('style');
style.textContent = `
    .animate-target {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .concern-card:nth-child(2) { transition-delay: 0.1s; }
    .concern-card:nth-child(3) { transition-delay: 0.2s; }
    .concern-card:nth-child(4) { transition-delay: 0.3s; }
    .concern-card:nth-child(5) { transition-delay: 0.4s; }
    .concern-card:nth-child(6) { transition-delay: 0.5s; }
    
    .feature-card:nth-child(2) { transition-delay: 0.1s; }
    .feature-card:nth-child(3) { transition-delay: 0.2s; }
    .feature-card:nth-child(4) { transition-delay: 0.3s; }
    .feature-card:nth-child(5) { transition-delay: 0.4s; }
    .feature-card:nth-child(6) { transition-delay: 0.5s; }
    
    .price-card:nth-child(2) { transition-delay: 0.1s; }
    
    .faq-item:nth-child(2) { transition-delay: 0.1s; }
    .faq-item:nth-child(3) { transition-delay: 0.2s; }
    .faq-item:nth-child(4) { transition-delay: 0.3s; }
    .faq-item:nth-child(5) { transition-delay: 0.4s; }
`;
document.head.appendChild(style);

console.log('Habitasu - Landing page initialized');

// ===== Hero Form Mock API =====
const heroForm = document.getElementById('hero-form');
if (heroForm) {
    heroForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const input = heroForm.querySelector('input[type="email"]');
        const email = input.value;
        const btn = heroForm.querySelector('button');
        
        const originalText = btn.textContent;
        btn.textContent = '送信中...';
        btn.disabled = true;

        try {
            await simulateApiCall({ email });
            alert('無料トライアルにお申し込みありがとうございます！（Mock API）\n送信データ: ' + email);
            input.value = '';
        } catch (error) {
            console.error(error);
            alert('エラーが発生しました。');
        } finally {
            btn.textContent = originalText;
            btn.disabled = false;
        }
    });
}

function simulateApiCall(data) {
    return new Promise((resolve) => {
        console.log('[Mock API] Request:', data);
        setTimeout(() => {
            resolve({ status: 200, message: 'Success' });
        }, 1000);
    });
}
