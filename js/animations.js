// Animation Controller
class AnimationController {
    constructor() {
        this.book = document.querySelector('.book');
        this.bookBackground = document.querySelector('.book-background');
        this.scrollPercentage = 0;
        this.init();
    }

    init() {
        this.setupScrollAnimations();
        this.setupParallaxEffect();
        this.setupIntersectionObserver();
        this.createParticleEffect();
    }

    setupScrollAnimations() {
        let ticking = false;

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    this.handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    handleScroll() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        this.scrollPercentage = Math.min(scrollTop / docHeight, 1);

        // Background book animation
        this.animateBackgroundBook();
        
        // Header transparency
        this.animateHeader();
        
        // Parallax elements
        this.animateParallaxElements();
    }

    animateBackgroundBook() {
        if (!this.book || !this.bookBackground) return;

        const openThreshold = 0.3; // Start opening at 30% scroll
        const closeThreshold = 0.8; // Start closing at 80% scroll

        if (this.scrollPercentage < openThreshold) {
            // Book is closed
            this.book.classList.remove('open');
            this.bookBackground.style.opacity = '0.1';
            this.bookBackground.style.transform = 'translate(-50%, -50%) scale(1)';
        } else if (this.scrollPercentage < closeThreshold) {
            // Book is opening/open
            this.book.classList.add('open');
            const openProgress = (this.scrollPercentage - openThreshold) / (closeThreshold - openThreshold);
            this.bookBackground.style.opacity = `${0.1 + (openProgress * 0.1)}`;
            this.bookBackground.style.transform = `translate(-50%, -50%) scale(${1 + (openProgress * 0.2)})`;
        } else {
            // Book is closing
            this.book.classList.remove('open');
            const closeProgress = (this.scrollPercentage - closeThreshold) / (1 - closeThreshold);
            this.bookBackground.style.opacity = `${0.2 - (closeProgress * 0.1)}`;
            this.bookBackground.style.transform = `translate(-50%, -50%) scale(${1.2 - (closeProgress * 0.2)}) rotate(${closeProgress * 10}deg)`;
        }
    }

    animateHeader() {
        const header = document.querySelector('.header');
        if (!header) return;

        const opacity = Math.min(this.scrollPercentage * 2, 0.95);
        header.style.background = `rgba(26, 26, 26, ${opacity})`;
    }

    animateParallaxElements() {
        const parallaxElements = document.querySelectorAll('.parallax');
        parallaxElements.forEach(element => {
            const speed = parseFloat(element.dataset.speed) || 0.5;
            const yPos = -(this.scrollPercentage * speed * 100);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }

    setupParallaxEffect() {
        // Add parallax class to hero elements
        const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle');
        heroElements.forEach((element, index) => {
            element.classList.add('parallax');
            element.dataset.speed = 0.3 + (index * 0.1);
        });
    }

    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -10% 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                }
            });
        }, observerOptions);

        // Add animation classes to elements
        const animateElements = document.querySelectorAll(`
            .book-card, .service-card, .section-title, 
            .hero-stats, .about-text, .about-image
        `);

        animateElements.forEach((element, index) => {
            element.classList.add('animate-on-scroll');
            
            // Add variety to animations
            const animations = ['slide-up', 'slide-left', 'slide-right', 'fade-in', 'zoom-in'];
            const randomAnimation = animations[index % animations.length];
            element.classList.add(randomAnimation);
            
            // Add delay for staggered effect
            element.style.animationDelay = `${(index % 3) * 0.1}s`;
            
            observer.observe(element);
        });
    }

    createParticleEffect() {
        const particlesContainer = document.createElement('div');
        particlesContainer.className = 'particles';
        document.body.appendChild(particlesContainer);

        // Create particles
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Random positioning
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = `${Math.random() * 100}%`;
            
            // Random animation delay and duration
            particle.style.animationDelay = `${Math.random() * 6}s`;
            particle.style.animationDuration = `${6 + Math.random() * 4}s`;
            
            particlesContainer.appendChild(particle);
        }
    }

    // Method to trigger specific animations
    triggerAnimation(element, animationType) {
        element.classList.add(animationType);
        
        // Remove animation class after completion
        element.addEventListener('animationend', () => {
            element.classList.remove(animationType);
        }, { once: true });
    }

    // Smooth scroll to element
    scrollToElement(elementId, offset = 80) {
        const element = document.getElementById(elementId);
        if (!element) return;

        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }

    // Add loading animation
    showLoadingAnimation() {
        const loader = document.createElement('div');
        loader.className = 'page-loader';
        loader.innerHTML = `
            <div class="loader-content">
                <div class="loading-book">
                    <div class="loading-book-cover"></div>
                    <div class="loading-book-pages"></div>
                </div>
                <p>Loading BookHaven...</p>
            </div>
        `;

        // Add loader styles
        const style = document.createElement('style');
        style.textContent = `
            .page-loader {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: var(--background-dark);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 9999;
                transition: opacity 0.5s ease;
            }
            .loader-content {
                text-align: center;
                color: var(--text-primary);
            }
            .loading-book {
                width: 60px;
                height: 80px;
                position: relative;
                margin: 0 auto 20px;
                animation: pulse 2s infinite;
            }
            .loading-book-cover {
                position: absolute;
                width: 100%;
                height: 100%;
                background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
                border-radius: 4px;
                transform-origin: left center;
                animation: bookFlip 2s infinite;
            }
            .loading-book-pages {
                position: absolute;
                width: 100%;
                height: 100%;
                background: #f8f6f0;
                border-radius: 0 4px 4px 0;
                left: -2px;
            }
        `;
        document.head.appendChild(style);
        document.body.appendChild(loader);

        // Remove loader after delay
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                if (loader.parentNode) {
                    loader.remove();
                }
                style.remove();
            }, 500);
        }, 2000);
    }
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const animationController = new AnimationController();
    
    // Show loading animation on page load
    if (document.readyState === 'loading') {
        animationController.showLoadingAnimation();
    }

    // Export for global use
    window.animationController = animationController;
});

// Smooth scrolling for navigation links
document.addEventListener('click', (e) => {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        if (window.animationController) {
            window.animationController.scrollToElement(targetId);
        }
    }
});

// Add ripple effect to buttons
document.addEventListener('click', (e) => {
    if (e.target.matches('.btn, .book-card, .service-card')) {
        const ripple = document.createElement('span');
        const rect = e.target.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            pointer-events: none;
            animation: ripple 0.6s linear;
        `;
        
        if (!document.getElementById('ripple-styles')) {
            const style = document.createElement('style');
            style.id = 'ripple-styles';
            style.textContent = `
                @keyframes ripple {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        e.target.style.position = 'relative';
        e.target.style.overflow = 'hidden';
        e.target.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.remove();
            }
        }, 600);
    }
});