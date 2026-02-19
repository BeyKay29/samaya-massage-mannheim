// ========================
// SAMAYA MASSAGESTUDIO
// Main JavaScript
// ========================

document.addEventListener('DOMContentLoaded', () => {

    // ---- HEADER SCROLL ----
    const header = document.getElementById('header');
    if (header) {
        const onScroll = () => {
            header.classList.toggle('scrolled', window.scrollY > 60);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // ---- MOBILE NAV TOGGLE ----
    const navToggle = document.getElementById('nav-toggle');
    const mainNav = document.getElementById('main-nav');
    if (navToggle && mainNav) {
        navToggle.addEventListener('click', () => {
            mainNav.classList.toggle('open');
            navToggle.classList.toggle('active');
            document.body.style.overflow = mainNav.classList.contains('open') ? 'hidden' : '';
        });
        // Close on link click
        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('open');
                navToggle.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ---- DROPDOWN MOBILE ----
    document.querySelectorAll('.nav-has-dropdown > .nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            if (window.innerWidth < 768) {
                e.preventDefault();
                link.parentElement.classList.toggle('open');
            }
        });
    });

    // ---- HERO SLIDER ----
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');
    let current = 0;
    let interval;

    const goTo = (index) => {
        slides[current]?.classList.remove('active');
        dots[current]?.classList.remove('active');
        current = (index + slides.length) % slides.length;
        slides[current]?.classList.add('active');
        dots[current]?.classList.add('active');
    };

    const startInterval = () => {
        clearInterval(interval);
        interval = setInterval(() => goTo(current + 1), 5500);
    };

    if (slides.length > 1) {
        prevBtn?.addEventListener('click', () => { goTo(current - 1); startInterval(); });
        nextBtn?.addEventListener('click', () => { goTo(current + 1); startInterval(); });
        dots.forEach((dot, i) => dot.addEventListener('click', () => { goTo(i); startInterval(); }));
        startInterval();
    }

    // ---- AOS – Animate on Scroll ----
    const aosElements = document.querySelectorAll('[data-aos]');
    if ('IntersectionObserver' in window && aosElements.length) {
        const aosObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Apply delay from data-delay attribute
                    const delay = entry.target.getAttribute('data-delay') || 0;
                    setTimeout(() => {
                        entry.target.classList.add('aos-animate');
                    }, parseInt(delay));
                    aosObserver.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -80px 0px', threshold: 0.1 });
        aosElements.forEach(el => aosObserver.observe(el));
    } else {
        // Fallback – show all
        aosElements.forEach(el => el.classList.add('aos-animate'));
    }

    // ---- ACTIVE NAV LINK ----
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href && href.includes(currentPage)) {
            link.classList.add('active');
        } else if (currentPage === 'index.html' || currentPage === '') {
            if (href === 'index.html') link.classList.add('active');
        }
    });

    // ---- CONTACT FORM ----
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            const orig = btn.textContent;
            btn.textContent = '✓ Nachricht gesendet!';
            btn.style.background = 'linear-gradient(135deg, #4caf50, #388e3c)';
            btn.disabled = true;
            setTimeout(() => {
                btn.textContent = orig;
                btn.style.background = '';
                btn.disabled = false;
                contactForm.reset();
            }, 4000);
        });
    }

});
