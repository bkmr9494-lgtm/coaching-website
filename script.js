document.addEventListener('DOMContentLoaded', () => {

    // --- Modern Mobile Menu Toggle Logic ---
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        mobileToggle.classList.toggle('open');
        navMenu.classList.toggle('open');
    };

    mobileToggle.addEventListener('click', toggleMenu);

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) toggleMenu();
        });
    });

    // --- Header Scrolled Shadow Adaptation ---
    const header = document.querySelector('.main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Scroll Section Highlight Tracking ---
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let scrollY = window.pageYOffset;
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');
            const targetNavLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);
            
            if (targetNavLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    document.querySelectorAll('.nav-link').forEach(el => el.classList.remove('active'));
                    targetNavLink.classList.add('active');
                }
            }
        });
    });

    // --- Scroll Intersection Reveal Effect ---
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));

    // --- Precision Statistics Counter Progression ---
    const counterElements = document.querySelectorAll('.counter-number');
    const triggerCounters = () => {
        counterElements.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'), 10);
            let current = 0;
            const duration = 2000; // 2 seconds total animation length
            const stepTime = Math.max(Math.floor(duration / target), 15);
            
            const incrementor = setInterval(() => {
                if (target > 1000) {
                    current += Math.ceil(target / 100);
                    if (current >= target) {
                        counter.innerText = target.toLocaleString('en-IN');
                        clearInterval(incrementor);
                    } else {
                        counter.innerText = current.toLocaleString('en-IN');
                    }
                } else {
                    current += 1;
                    counter.innerText = current;
                    if (current >= target) clearInterval(incrementor);
                }
            }, stepTime);
        });
    };

    // Observe counter container for visual entry
    const counterBanner = document.querySelector('.counter-banner');
    const counterObserver = new IntersectionObserver((entries, observer) => {
        if (entries[0].isIntersecting) {
            triggerCounters();
            observer.unobserve(entries[0].target);
        }
    }, { threshold: 0.2 });
    if (counterBanner) counterObserver.observe(counterBanner);

    // --- Testimonial Rotator Logic ---
    const slides = document.querySelectorAll('.testimonial-slide');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    let currentSlide = 0;

    const showSlide = (index) => {
        slides.forEach(slide => slide.classList.remove('active'));
        slides[index].classList.add('active');
    };

    prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide === 0) ? slides.length - 1 : currentSlide - 1;
        showSlide(currentSlide);
    });

    nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide === slides.length - 1) ? 0 : currentSlide + 1;
        showSlide(currentSlide);
    });

    // Auto rotate slides every 8 seconds
    setInterval(() => {
        currentSlide = (currentSlide === slides.length - 1) ? 0 : currentSlide + 1;
        showSlide(currentSlide);
    }, 8000);

    // --- Interactive FAQ Accordion Trigger Framework ---
    const accordionTriggers = document.querySelectorAll('.accordion-trigger');
    accordionTriggers.forEach(trigger => {
        trigger.addEventListener('click', function() {
            const parent = this.parentElement;
            const content = this.nextElementSibling;
            
            if (parent.classList.contains('open')) {
                content.style.maxHeight = null;
                parent.classList.remove('open');
            } else {
                // Close other open siblings
                document.querySelectorAll('.accordion-item').forEach(item => {
                    item.classList.remove('open');
                    item.querySelector('.accordion-content').style.maxHeight = null;
                });
                content.style.maxHeight = content.scrollHeight + "px";
                parent.classList.add('open');
            }
        });
    });

    // --- Media Photo Gallery Lightbox Engine ---
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightboxOverlay = document.getElementById('lightboxOverlay');
    const lightboxActiveImg = document.getElementById('lightboxActiveImg');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxCaption = document.getElementById('lightboxCaption');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const imageSrc = item.getAttribute('data-src');
            const imgAlt = item.querySelector('img').getAttribute('alt');
            lightboxActiveImg.setAttribute('src', imageSrc);
            lightboxCaption.innerText = imgAlt;
            lightboxOverlay.classList.add('open');
        });
    });

    const closeLightbox = () => lightboxOverlay.classList.remove('open');
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxOverlay.addEventListener('click', (e) => {
        if (e.target === lightboxOverlay) closeLightbox();
    });

    // --- Contact Form Client-Side Validation Engine ---
    const form = document.getElementById('enquiryForm');
    
    const validateField = (inputEl) => {
        const group = inputEl.parentElement;
        let isValid = true;

        if (inputEl.required && !inputEl.value.trim()) {
            isValid = false;
        } else if (inputEl.type === 'tel') {
            // Evaluates simple mobile sequence structures
            const cleanPhone = inputEl.value.replace(/\D/g, '');
            if (cleanPhone.length < 10) isValid = false;
        }

        if (isValid) {
            group.classList.remove('invalid');
        } else {
            group.classList.add('invalid');
        }
        return isValid;
    };

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const inputsToValidate = form.querySelectorAll('input[required], select[required]');
            let formValid = true;

            inputsToValidate.forEach(input => {
                if (!validateField(input)) formValid = false;
            });

            if (formValid) {
                alert('Success! Your inquiry entry placeholder has executed flawlessly. White-label validation checks complete.');
                form.reset();
            }
        });

        form.querySelectorAll('input[required], select[required]').forEach(element => {
            element.addEventListener('blur', () => validateField(element));
            element.addEventListener('input', () => {
                if (element.parentElement.classList.contains('invalid')) validateField(element);
            });
        });
    }

    // --- Dynamic Back-To-Top Scrolled Visibility Button ---
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});