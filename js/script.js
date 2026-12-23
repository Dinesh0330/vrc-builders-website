(() => {
    'use strict';

    /* ==========================================
       VRC BUILDERS — WEBSITE JAVASCRIPT
       Language, Navigation, Animations & Contact
    ========================================== */

    const $ = (selector, scope = document) =>
        scope.querySelector(selector);

    const $$ = (selector, scope = document) =>
        Array.from(scope.querySelectorAll(selector));


    /* ==========================================
       1. ENGLISH / TAMIL LANGUAGE SWITCH
    ========================================== */

    const languageBtn = $('#languageBtn');

    function setLanguage(language) {
        const lang = language === 'ta' ? 'ta' : 'en';

        document.documentElement.lang = lang;
        document.documentElement.setAttribute('data-language', lang);

        document.body.classList.toggle('lang-ta-active', lang === 'ta');

        if (languageBtn) {
            languageBtn.textContent = lang === 'ta' ? 'English' : 'தமிழ்';

            languageBtn.setAttribute(
                'aria-label',
                lang === 'ta'
                    ? 'Switch to English'
                    : 'தமிழுக்கு மாற்றவும்'
            );
        }

        try {
            localStorage.setItem('vrc-language', lang);
        } catch (error) {
            // The website still works if local storage is unavailable.
        }
    }

    let savedLanguage = 'en';

    try {
        savedLanguage = localStorage.getItem('vrc-language') || 'en';
    } catch (error) {
        savedLanguage = 'en';
    }

    setLanguage(savedLanguage);

    if (languageBtn) {
        languageBtn.addEventListener('click', () => {
            const currentLanguage = document.documentElement.lang;

            setLanguage(currentLanguage === 'ta' ? 'en' : 'ta');
        });
    }


    /* ==========================================
       2. MOBILE NAVIGATION
    ========================================== */

    const menuToggle = $('#menuToggle');
    const mainNav = $('#mainNav');

    function closeMobileMenu() {
        if (!menuToggle || !mainNav) return;

        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open menu');

        menuToggle.classList.remove('active');
        mainNav.classList.remove('open');

        document.body.classList.remove('nav-open');
    }

    if (menuToggle && mainNav) {
        menuToggle.setAttribute('aria-expanded', 'false');

        menuToggle.addEventListener('click', () => {
            const isOpen =
                menuToggle.getAttribute('aria-expanded') !== 'true';

            menuToggle.setAttribute('aria-expanded', String(isOpen));

            menuToggle.setAttribute(
                'aria-label',
                isOpen ? 'Close menu' : 'Open menu'
            );

            menuToggle.classList.toggle('active', isOpen);
            mainNav.classList.toggle('open', isOpen);

            document.body.classList.toggle('nav-open', isOpen);
        });

        $$('.nav-link', mainNav).forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });

        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') {
                closeMobileMenu();
            }
        });
    }


    /* ==========================================
       3. HEADER SCROLL EFFECT
    ========================================== */

    const header = $('#header');

    function updateHeader() {
        if (!header) return;

        header.classList.toggle(
            'scrolled',
            window.scrollY > 24
        );
    }

    updateHeader();

    window.addEventListener('scroll', updateHeader, {
        passive: true
    });


    /* ==========================================
       4. SCROLL REVEAL ANIMATIONS
       IMPORTANT: CONTENT MUST NOT STAY HIDDEN
    ========================================== */

    const revealItems = $$('.reveal');

    function showAllRevealItems() {
        revealItems.forEach(element => {
            element.classList.add('reveal-visible');
            element.classList.add('is-visible');
        });
    }

    // Show content immediately as a fallback.
    showAllRevealItems();

    if (
        'IntersectionObserver' in window &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
        try {
            const revealObserver = new IntersectionObserver(
                entries => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('reveal-visible');
                            entry.target.classList.add('is-visible');

                            revealObserver.unobserve(entry.target);
                        }
                    });
                },
                {
                    threshold: 0.08
                }
            );

            revealItems.forEach(element => {
                element.classList.remove('reveal-visible');
                element.classList.remove('is-visible');

                revealObserver.observe(element);
            });

            // Keep the hero visible immediately.
            $$('.hero .reveal').forEach(element => {
                element.classList.add('reveal-visible');
                element.classList.add('is-visible');

                revealObserver.unobserve(element);
            });

        } catch (error) {
            showAllRevealItems();
        }
    }


    /* ==========================================
       5. ACTIVE NAVIGATION LINK
    ========================================== */

    if ('IntersectionObserver' in window) {
        const sections = $$('main section[id]');
        const navLinks = $$('.nav-link');

        try {
            const sectionObserver = new IntersectionObserver(
                entries => {
                    entries.forEach(entry => {
                        if (!entry.isIntersecting) return;

                        navLinks.forEach(link => {
                            const isActive =
                                link.getAttribute('href') ===
                                '#' + entry.target.id;

                            link.classList.toggle('active', isActive);
                        });
                    });
                },
                {
                    rootMargin: '-35% 0px -55% 0px'
                }
            );

            sections.forEach(section => {
                sectionObserver.observe(section);
            });

        } catch (error) {
            // Navigation remains usable if observation fails.
        }
    }


    /* ==========================================
       6. SMOOTH SCROLL FOR INTERNAL LINKS
    ========================================== */

    $$('a[href^="#"]').forEach(link => {
        link.addEventListener('click', event => {
            const targetId = link.getAttribute('href');

            if (!targetId || targetId === '#') return;

            const target = $(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: window.matchMedia(
                    '(prefers-reduced-motion: reduce)'
                ).matches ? 'auto' : 'smooth',

                block: 'start'
            });
        });
    });


    /* ==========================================
       7. CONTACT FORM
       Netlify form + WhatsApp enquiry
    ========================================== */

    const contactForm = $('#contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', event => {
            const name = ($('#name')?.value || '').trim();
            const phone = ($('#phone')?.value || '').trim();
            const service = ($('#service')?.value || '').trim();
            const message = ($('#message')?.value || '').trim();

            // Allow HTML form validation to handle missing fields.
            if (!name || !phone || !service || !message) {
                return;
            }

            const whatsappMessage = [
                'VRC BUILDERS ENQUIRY',
                '',
                `Name: ${name}`,
                `Phone: ${phone}`,
                `Service: ${service}`,
                `Message: ${message}`
            ].join('\n');

            const whatsappURL =
                'https://wa.me/917010070975?text=' +
                encodeURIComponent(whatsappMessage);

            // Open WhatsApp without cancelling the form submission.
            const whatsappWindow = window.open(
                whatsappURL,
                '_blank',
                'noopener,noreferrer'
            );

            const formMessage = $('#formMessage');

            if (formMessage) {
                formMessage.textContent = whatsappWindow
                    ? 'WhatsApp is opening. Please send your enquiry there.'
                    : 'If WhatsApp did not open, please contact us directly.';
            }
        });
    }


    /* ==========================================
       8. FOOTER CURRENT YEAR
    ========================================== */

    const yearElements = $$('[data-current-year]');

    yearElements.forEach(element => {
        element.textContent = new Date().getFullYear();
    });


    /* ==========================================
       9. IMAGE FALLBACK
       Prevent broken images from ruining the layout
    ========================================== */

    $$('img').forEach(image => {
        image.addEventListener('error', () => {
            image.classList.add('image-load-error');
        });
    });


    /* ==========================================
       10. INITIALIZE WEBSITE
    ========================================== */

    document.documentElement.classList.add('js-enabled');

    document.body.classList.add('js-ready');

    console.log('VRC Builders website initialized successfully.');

})();