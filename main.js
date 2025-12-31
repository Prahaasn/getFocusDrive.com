/* ============================================
   FOCUSDRIVE - MAIN JAVASCRIPT
   Enhanced scroll animations & interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // ============================================
    // SCROLL REVEAL ANIMATION
    // ============================================

    const revealElements = document.querySelectorAll('.reveal');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // ============================================
    // MOBILE MENU TOGGLE
    // ============================================

    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuLinks = mobileMenu.querySelectorAll('a');

    const toggleMobileMenu = () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    };

    hamburger.addEventListener('click', toggleMobileMenu);

    // Close mobile menu when clicking a link
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);

                if (target) {
                    const navHeight = 80;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // ============================================
    // NAVBAR SCROLL EFFECT
    // ============================================

    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.style.background = 'rgba(0, 0, 0, 0.95)';
        } else {
            navbar.style.background = 'rgba(0, 0, 0, 0.9)';
        }

        lastScroll = currentScroll;
    }, { passive: true });

    // ============================================
    // PARALLAX EFFECT ON HERO IMAGE
    // ============================================

    const heroImage = document.querySelector('.product-image');

    if (heroImage) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.3;

            if (scrolled < window.innerHeight) {
                heroImage.style.transform = `translateY(${rate}px) scale(${1 + scrolled * 0.0001})`;
            }
        }, { passive: true });
    }

    // ============================================
    // STAGGERED ANIMATION FOR GRID ITEMS
    // ============================================

    const animateGridItems = (gridSelector, itemSelector) => {
        const grid = document.querySelector(gridSelector);
        if (!grid) return;

        const items = grid.querySelectorAll(itemSelector);

        const gridObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                items.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('active');
                    }, index * 100);
                });
                gridObserver.disconnect();
            }
        }, { threshold: 0.2 });

        gridObserver.observe(grid);
    };

    animateGridItems('.features-grid', '.feature-card');
    animateGridItems('.quotes-section', '.quote-card');

    // ============================================
    // CURSOR GLOW EFFECT (Optional - Desktop only)
    // ============================================

    if (window.innerWidth > 1024) {
        const cards = document.querySelectorAll('.feature-card, .quote-card, .press-card');

        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
            });
        });
    }

    // ============================================
    // PRESS CARD CLICK TO DEMO
    // ============================================

    const pressCards = document.querySelectorAll('.press-card');
    pressCards.forEach(card => {
        card.addEventListener('click', () => {
            window.open('https://youtu.be/7c2llPQeSoE', '_blank');
        });
    });
});
