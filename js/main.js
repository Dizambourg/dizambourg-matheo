// ========================================
// SMOOTH SCROLL & NAVIGATION
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    // Navigation active link
    const sections = document.querySelectorAll('.section, .hero');
    const navLinks = document.querySelectorAll('.nav-link');

    const observerOptions = {
        threshold: 0.3,
        rootMargin: '-100px'
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // Smooth scroll
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Close mobile menu
                navMenu.classList.remove('active');
            }
        });
    });

    // ========================================
    // MOBILE NAVIGATION
    // ========================================
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // ========================================
    // NAVBAR SCROLL EFFECT
    // ========================================
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // ========================================
    // SCROLL ANIMATIONS
    // ========================================
    const animateElements = document.querySelectorAll('[data-animate]');

    const animateObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animate');
                }, entry.target.dataset.delay || 0);
                animateObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animateElements.forEach(el => {
        animateObserver.observe(el);
    });

    // ========================================
    // COUNTER ANIMATION - UNIFIED
    // ========================================
    const countersSacha = document.querySelectorAll('.stat-value');
    const countersOld = document.querySelectorAll('.stat-number');
    let counterAnimatedSacha = false;
    let counterAnimatedOld = false;

    const animateCounterUnified = (counter) => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        updateCounter();
    };

    // Sacha style counters
    const counterObserverSacha = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !counterAnimatedSacha) {
                countersSacha.forEach(counter => {
                    animateCounterUnified(counter);
                });
                counterAnimatedSacha = true;
            }
        });
    }, { threshold: 0.5 });

    const statsSacha = document.querySelector('.hero-stats-sacha');
    if (statsSacha) {
        counterObserverSacha.observe(statsSacha);
    }

    // Old style counters (backup)
    const counterObserverOld = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !counterAnimatedOld) {
                countersOld.forEach(counter => {
                    animateCounterUnified(counter);
                });
                counterAnimatedOld = true;
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        counterObserverOld.observe(statsSection);
    }

    // ========================================
    // SKILLS PROGRESS BARS
    // ========================================
    const skillBars = document.querySelectorAll('.skill-progress');

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progress = entry.target.getAttribute('data-progress');
                entry.target.style.width = progress + '%';
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });

    // ========================================
    // VIDEO CONTROLS
    // ========================================
    const videos = document.querySelectorAll('.project-video');

    videos.forEach(video => {
        // Auto pause other videos when one plays
        video.addEventListener('play', () => {
            videos.forEach(otherVideo => {
                if (otherVideo !== video && !otherVideo.paused) {
                    otherVideo.pause();
                }
            });
        });

        // Click to play/pause
        video.addEventListener('click', (e) => {
            if (e.target === video) {
                if (video.paused) {
                    video.play();
                } else {
                    video.pause();
                }
            }
        });

        // Load video metadata
        video.addEventListener('loadedmetadata', () => {
            console.log('Vidéo chargée:', video.src);
        });

        // Error handling
        video.addEventListener('error', (e) => {
            console.error('Erreur vidéo:', video.src, e);
        });
    });

    // ========================================
    // BOUTONS "VOIR LE PROJET"
    // ========================================
    const projectButtons = document.querySelectorAll('.btn-project-details');

    projectButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Si le bouton a un vrai lien (pas #), laisser le comportement par défaut
            const href = button.getAttribute('href');
            if (href && href !== '#') {
                // Laisser le lien fonctionner normalement (ouverture dans nouvel onglet)
                return;
            }
            
            // Sinon, empêcher le comportement par défaut et afficher une notification
            e.preventDefault();
            const projectName = button.getAttribute('data-project');
            
            // TODO: Remplacer par l'URL du site détaillé plus tard
            // window.location.href = `https://votre-site-details.com/${projectName}`;
            
            showNotification(`Page détaillée "${projectName}" - À créer prochainement !`, 'info');
        });
    });

    // ========================================
    // CONTACT FORM
    // ========================================
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);

            // Validation
            if (!data.name || !data.email || !data.subject || !data.message) {
                showNotification('Veuillez remplir tous les champs', 'error');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(data.email)) {
                showNotification('Email invalide', 'error');
                return;
            }

            // Simulate form submission (replace with actual API call)
            try {
                // TODO: Replace with actual API endpoint
                // const response = await fetch('YOUR_API_ENDPOINT', {
                //     method: 'POST',
                //     headers: { 'Content-Type': 'application/json' },
                //     body: JSON.stringify(data)
                // });

                // Simulate success
                await new Promise(resolve => setTimeout(resolve, 1000));

                showNotification('Message envoyé avec succès !', 'success');
                contactForm.reset();
            } catch (error) {
                showNotification('Erreur lors de l\'envoi. Réessayez.', 'error');
            }
        });
    }

    // ========================================
    // NOTIFICATION SYSTEM
    // ========================================
    function showNotification(message, type = 'info') {
        const notification = document.getElementById('notification');
        notification.textContent = message;
        notification.style.background = type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#1f2937';
        notification.classList.add('show');

        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }

    // ========================================
    // CV DOWNLOAD
    // ========================================
    const downloadCvBtn = document.getElementById('download-cv');

    if (downloadCvBtn) {
        downloadCvBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // TODO: Replace with actual CV file path
            // window.open('assets/CV_Matheo_Dizambourg.pdf', '_blank');
            
            showNotification('CV non disponible pour le moment', 'info');
        });
    }

    // ========================================
    // KEYBOARD NAVIGATION
    // ========================================
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
        }
    });

    // ========================================
    // PERFORMANCE OPTIMIZATION
    // ========================================
    // Lazy load images
    if ('loading' in HTMLImageElement.prototype) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    } else {
        // Fallback for browsers that don't support lazy loading
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
        document.body.appendChild(script);
    }

    // Preload critical resources
    const preloadLink = document.createElement('link');
    preloadLink.rel = 'preload';
    preloadLink.as = 'font';
    preloadLink.type = 'font/woff2';
    preloadLink.crossOrigin = 'anonymous';
    document.head.appendChild(preloadLink);
});

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Debounce function for scroll events
function debounce(func, wait = 20, immediate = true) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ========================================
// CONSOLE MESSAGE
// ========================================
console.log('%c Portfolio Matheo Dizambourg ', 'background: #2563eb; color: white; font-size: 16px; padding: 10px;');
console.log('%c Concepteur Mécanique | Lacornue ', 'background: #10b981; color: white; font-size: 14px; padding: 8px;');
console.log('%c Développé avec ❤️ ', 'font-size: 12px; color: #6b7280;');
