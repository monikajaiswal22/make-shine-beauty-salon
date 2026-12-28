document.addEventListener('DOMContentLoaded', () => {
    
    /* =========================================
       1. MOBILE NAVIGATION MENU (HAMBURGER)
    ========================================= */
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    /* =========================================
       2. HOME PAGE: SLIDERS (Reviews & Gallery)
    ========================================= */
    // Reviews Slider
    const track = document.querySelector('.reviews-slider-track');
    const slides = document.querySelectorAll('.review-slide-item');
    const nextBtn = document.querySelector('.slider-btn.next');
    const prevBtn = document.querySelector('.slider-btn.prev');
    let currentIndex = 0;

    if (track && slides.length > 0) {
        const getSlideWidth = () => slides[0].getBoundingClientRect().width;

        const updateSlider = () => {
            const slidesToShow = window.innerWidth > 768 ? 2 : 1;
            const maxIndex = slides.length - slidesToShow;
            
            if (currentIndex > maxIndex) currentIndex = maxIndex;
            if (currentIndex < 0) currentIndex = 0;

            track.style.transform = `translateX(-${currentIndex * getSlideWidth()}px)`;
        };

        if(nextBtn && prevBtn) {
            nextBtn.addEventListener('click', () => { currentIndex++; updateSlider(); });
            prevBtn.addEventListener('click', () => { currentIndex--; updateSlider(); });
        }
        
        window.addEventListener('resize', () => { currentIndex = 0; updateSlider(); });
    }

    // Gallery Drag Slider (Home Page)
    const gallerySlider = document.querySelector('.gallery-slider-container');
    let isDown = false, startX, scrollLeft;

    if (gallerySlider) {
        gallerySlider.addEventListener('mousedown', (e) => {
            isDown = true;
            startX = e.pageX - gallerySlider.offsetLeft;
            scrollLeft = gallerySlider.scrollLeft;
        });
        gallerySlider.addEventListener('mouseleave', () => { isDown = false; });
        gallerySlider.addEventListener('mouseup', () => { isDown = false; });
        gallerySlider.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - gallerySlider.offsetLeft;
            gallerySlider.scrollLeft = scrollLeft - (x - startX) * 2;
        });
    }

    /* =========================================
       3. ABOUT PAGE: REVEAL ANIMATIONS & COUNTERS
    ========================================= */
    const revealElements = document.querySelectorAll('.about-text-reveal, .about-img-reveal');
    
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = window.innerWidth < 768 ? 50 : 150; 

        revealElements.forEach((el) => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                el.classList.add('show-reveal');
            }
        });
    };

    if(revealElements.length > 0) {
        window.addEventListener('scroll', revealOnScroll);
        window.addEventListener('resize', revealOnScroll);
        revealOnScroll(); 
    }

    // Stats Counter
    const counters = document.querySelectorAll('.counter');
    let hasCounted = false; 

    const startCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const isDecimal = counter.getAttribute('data-decimal') === 'true';
            const increment = target / 80; 

            let current = 0;
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.innerText = isDecimal ? current.toFixed(1) : Math.ceil(current);
                    setTimeout(updateCounter, 25);
                } else {
                    counter.innerText = isDecimal ? target.toFixed(1) : target + (target === 5000 ? '+' : '');
                }
            };
            updateCounter();
        });
    };

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        window.addEventListener('scroll', () => {
            const sectionTop = statsSection.getBoundingClientRect().top;
            if (sectionTop < window.innerHeight - 100 && !hasCounted) {
                startCounters();
                hasCounted = true;
            }
        });
        
        if (statsSection.getBoundingClientRect().top < window.innerHeight - 100) {
            startCounters();
            hasCounted = true;
        }
    }

    /* =========================================
       4. GALLERY PAGE: LIGHTBOX & SCROLL ANIMATION
    ========================================= */
    
    // Scroll Animation Logic (Fade Up)
    document.body.classList.add('js-loaded');
    const galleryAnimItems = document.querySelectorAll('.animate-gallery');
    
    const animateGalleryOnScroll = () => {
        const windowHeight = window.innerHeight;
        galleryAnimItems.forEach((el) => {
            if (el.getBoundingClientRect().top < windowHeight - 50) {
                el.classList.add('show');
            }
        });
    };

    // Safety Fallback (Agar 1.5 sec tak animation na chale toh images dikhado)
    if(galleryAnimItems.length > 0) {
        setTimeout(() => {
            document.querySelectorAll('.animate-gallery').forEach(el => el.classList.add('show'));
        }, 1500);

        animateGalleryOnScroll();
        window.addEventListener('scroll', animateGalleryOnScroll);
    }

    // Lightbox Logic
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const galleryMasonryItems = document.querySelectorAll('.gallery-masonry .gallery-item');
    const closeBtn = document.querySelector('.close-lightbox');

    if (lightbox && galleryMasonryItems.length > 0) {
        galleryMasonryItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault(); 
                const imgSrc = item.getAttribute('href'); 
                lightboxImg.src = imgSrc;
                lightbox.style.display = 'block';
                document.body.style.overflow = 'hidden'; 
            });
        });

        if(closeBtn) {
            closeBtn.addEventListener('click', () => {
                lightbox.style.display = 'none';
                document.body.style.overflow = 'auto'; 
            });
        }

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }



        /* =========================================
       5. SERVICES PAGE: SCROLL ANIMATION
    ========================================= */
    const serviceCards = document.querySelectorAll('.animate-service');
    
    if (serviceCards.length > 0) {
        const animateServicesOnScroll = () => {
            const windowHeight = window.innerHeight;
            // Mobile par jaldi trigger ho
            const triggerPoint = window.innerWidth < 768 ? 30 : 50; 
            
            serviceCards.forEach((el) => {
                if (el.getBoundingClientRect().top < windowHeight - triggerPoint) {
                    el.classList.add('show');
                }
            });
        };

        // Safety Fallback: Agar 1.5 second tak animation trigger na ho, toh sabhi cards dikhado
        setTimeout(() => {
            serviceCards.forEach(el => el.classList.add('show'));
        }, 1500);

        animateServicesOnScroll();
        window.addEventListener('scroll', animateServicesOnScroll);
    }

        /* =========================================
       6. PACKAGES PAGE: SCROLL ANIMATION
    ========================================= */
    const packageCards = document.querySelectorAll('.animate-package');
    
    if (packageCards.length > 0) {
        const animatePackagesOnScroll = () => {
            const windowHeight = window.innerHeight;
            const triggerPoint = window.innerWidth < 768 ? 30 : 50;
            
            packageCards.forEach((el) => {
                if (el.getBoundingClientRect().top < windowHeight - triggerPoint) {
                    el.classList.add('show');
                }
            });
        };

        // Safety Fallback (Agar animation trigger na ho toh cards dikhado)
        setTimeout(() => {
            packageCards.forEach(el => el.classList.add('show'));
        }, 1500);

        animatePackagesOnScroll();
        window.addEventListener('scroll', animatePackagesOnScroll);
    }

        /* =========================================
       7. CONTACT PAGE: SCROLL ANIMATION
    ========================================= */
    const contactLeft = document.querySelector('.animate-left');
    const contactRight = document.querySelector('.animate-right');
    
    if (contactLeft || contactRight) {
        const animateContactOnScroll = () => {
            const windowHeight = window.innerHeight;
            const triggerPoint = window.innerWidth < 768 ? 30 : 100;

            if (contactLeft && contactLeft.getBoundingClientRect().top < windowHeight - triggerPoint) {
                contactLeft.classList.add('show');
            }
            if (contactRight && contactRight.getBoundingClientRect().top < windowHeight - triggerPoint) {
                contactRight.classList.add('show');
            }
        };

        // Safety Fallback (Agar 1.5 sec tak animation na chale toh force show)
        setTimeout(() => {
            if (contactLeft) contactLeft.classList.add('show');
            if (contactRight) contactRight.classList.add('show');
        }, 1500);

        animateContactOnScroll();
        window.addEventListener('scroll', animateContactOnScroll);
    }

        /* =========================================
       8. HOME PAGE: ENTRY & SCROLL ANIMATIONS
    ========================================= */
    
    // Hero Animations (Page load par turant)
    const fadeRight = document.querySelector('.animate-fade-right');
    const fadeLeft = document.querySelector('.animate-fade-left');

    if (fadeRight) setTimeout(() => fadeRight.classList.add('show'), 100);
    if (fadeLeft) setTimeout(() => fadeLeft.classList.add('show'), 300);

    // Scroll Animations (Services, About/Offer, Gallery, Reviews)
    const homeAnimateElements = document.querySelectorAll('.animate-card, .animate-section');

    if (homeAnimateElements.length > 0) {
        const animateHomeOnScroll = () => {
            const windowHeight = window.innerHeight;
            const triggerPoint = window.innerWidth < 768 ? 50 : 100;

            homeAnimateElements.forEach((el) => {
                if (el.getBoundingClientRect().top < windowHeight - triggerPoint) {
                    el.classList.add('show');
                }
            });
        };

        // Safety Fallback
        setTimeout(() => {
            homeAnimateElements.forEach(el => el.classList.add('show'));
        }, 2000);

        animateHomeOnScroll();
        window.addEventListener('scroll', animateHomeOnScroll);
    }

        /* =========================================
       10. APPOINTMENT FORM TO WHATSAPP
    ========================================= */
    const form = document.getElementById('whatsappForm');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); // Page refresh hone se roke

            // Form se data uthayein
            const firstName = form.querySelector('input[name="firstName"]').value;
            const lastName = form.querySelector('input[name="lastName"]').value;
            const phone = form.querySelector('input[name="phone"]').value;
            const email = form.querySelector('input[name="email"]').value;
            const service = form.querySelector('select[name="service"]').value;
            const date = form.querySelector('input[name="date"]').value;
            const time = form.querySelector('select[name="time"]').value;
            const stylist = form.querySelector('select[name="stylist"]').value;
            const message = form.querySelector('textarea[name="message"]').value;

            // Aapka WhatsApp Number (Country code ke saath, bina + ke)
            // Jaise: 91 (India) + 8090462090
            const myWhatsAppNumber = "918090462090"; 

            // Message Format (%0A ka matlab new line hai)
            let text = "Hello Make & Shine! I want to book an appointment.%0A%0A";
            text += "*Name:* " + firstName + " " + lastName + "%0A";
            text += "*Phone:* " + phone + "%0A";
            if(email) text += "*Email:* " + email + "%0A";
            text += "*Service:* " + service + "%0A";
            text += "*Date:* " + date + "%0A";
            text += "*Time:* " + time + "%0A";
            if(stylist) text += "*Stylist:* " + stylist + "%0A";
            if(message) text += "*Message:* " + message + "%0A";

            // WhatsApp link banayein
            const whatsappUrl = "https://wa.me/" + myWhatsAppNumber + "?text=" + text;

            // Naye tab mein WhatsApp kholein
            window.open(whatsappUrl, '_blank');
            
            // Form ko reset kar dein
            form.reset();
        });
    }

});    