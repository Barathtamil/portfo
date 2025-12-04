/**
 * Main JavaScript file for PhotoEdit Pro website
 * Handles navigation, lightbox, form validation, and other interactions
 */

(function() {
    'use strict';

    // ============================================
    // Mobile Navigation
    // ============================================
    const initMobileNav = () => {
        const mobileToggle = document.querySelector('.mobile-menu-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (mobileToggle && navMenu) {
            mobileToggle.addEventListener('click', () => {
                mobileToggle.classList.toggle('active');
                navMenu.classList.toggle('active');
                document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
            });

            // Close menu when clicking on a link
            const navLinks = navMenu.querySelectorAll('a');
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    mobileToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                    document.body.style.overflow = '';
                });
            });

            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
                    mobileToggle.classList.remove('active');
                    navMenu.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        }
    };

    // ============================================
    // Smooth Scroll
    // ============================================
    const initSmoothScroll = () => {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                
                // Skip if it's just "#"
                if (href === '#' || href === '') return;
                
                const target = document.querySelector(href);
                
                if (target) {
                    e.preventDefault();
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    };

    // ============================================
    // Portfolio Filter
    // ============================================
    const initPortfolioFilter = () => {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const portfolioItems = document.querySelectorAll('.portfolio-item');
        
        if (filterButtons.length === 0) return;

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Update active button
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                const filter = button.getAttribute('data-filter');
                
                // Filter portfolio items
                portfolioItems.forEach(item => {
                    const category = item.getAttribute('data-category');
                    
                    if (filter === 'all' || category === filter) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
        }, 10);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    };

    // ============================================
    // Lightbox / Modal
    // ============================================
    const initLightbox = () => {
        const lightbox = document.getElementById('lightbox');
        const lightboxClose = document.querySelector('.lightbox-close');
        const portfolioItems = document.querySelectorAll('.portfolio-item');
        const portfolioViewBtns = document.querySelectorAll('.portfolio-view-btn');
        
        if (!lightbox) return;

        let currentImages = [];
        let currentIndex = 0;

        // Open lightbox
        const openLightbox = (beforeSrc, afterSrc, index) => {
            currentImages = Array.from(portfolioItems).map(item => {
                const img = item.querySelector('img');
                const btn = item.querySelector('.portfolio-view-btn');
                return {
                    before: img ? img.getAttribute('data-before') || img.src : '',
                    after: btn ? btn.getAttribute('data-after') || '' : ''
                };
            }).filter(img => img.before && img.after);
            
            currentIndex = index;
            updateLightbox(beforeSrc, afterSrc);
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        };

        // Update lightbox content
        const updateLightbox = (beforeSrc, afterSrc) => {
            const beforeImg = document.getElementById('lightboxBefore');
            const afterImg = document.getElementById('lightboxAfter');
            
            if (beforeImg && afterImg) {
                beforeImg.src = beforeSrc;
                afterImg.src = afterSrc;
            }
        };

        // Close lightbox
        const closeLightbox = () => {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        };

        // Event listeners for portfolio items
        portfolioViewBtns.forEach((btn, index) => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const portfolioItem = btn.closest('.portfolio-item');
                const img = portfolioItem.querySelector('img');
                const beforeSrc = img ? (img.getAttribute('data-before') || img.src) : '';
                const afterSrc = btn.getAttribute('data-after') || '';
                
                if (beforeSrc && afterSrc) {
                    openLightbox(beforeSrc, afterSrc, index);
                }
            });
        });

        // Close button
        if (lightboxClose) {
            lightboxClose.addEventListener('click', closeLightbox);
        }

        // Close on background click
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                closeLightbox();
            }
        });

        // Navigation arrows
        const lightboxPrev = document.querySelector('.lightbox-prev');
        const lightboxNext = document.querySelector('.lightbox-next');

        if (lightboxPrev && lightboxNext) {
            lightboxPrev.addEventListener('click', () => {
                if (currentImages.length > 0) {
                    currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
                    updateLightbox(currentImages[currentIndex].before, currentImages[currentIndex].after);
                }
            });

            lightboxNext.addEventListener('click', () => {
                if (currentImages.length > 0) {
                    currentIndex = (currentIndex + 1) % currentImages.length;
                    updateLightbox(currentImages[currentIndex].before, currentImages[currentIndex].after);
                }
            });
        }

        // Before/After Slider
        initBeforeAfterSlider();
    };

    // ============================================
    // Before/After Slider
    // ============================================
    const initBeforeAfterSlider = () => {
        const sliderHandle = document.querySelector('.slider-handle');
        const sliderContainer = document.querySelector('.slider-container');
        const afterImage = document.querySelector('#lightboxAfter');
        
        if (!sliderHandle || !sliderContainer || !afterImage) return;

        let isDragging = false;
        let startX = 0;
        let currentX = 0;
        let sliderWidth = 0;

        const updateSlider = (x) => {
            if (!sliderContainer) return;
            
            sliderWidth = sliderContainer.offsetWidth;
            const percentage = Math.max(0, Math.min(100, (x / sliderWidth) * 100));
            
            sliderHandle.style.left = percentage + '%';
            if (afterImage) {
                afterImage.style.clipPath = `inset(0 ${100 - percentage}% 0 0)`;
            }
        };

        const handleStart = (e) => {
            isDragging = true;
            startX = e.type === 'mousedown' ? e.clientX : e.touches[0].clientX;
            sliderWidth = sliderContainer.offsetWidth;
            e.preventDefault();
        };

        const handleMove = (e) => {
            if (!isDragging) return;
            
            currentX = e.type === 'mousemove' ? e.clientX : e.touches[0].clientX;
            const rect = sliderContainer.getBoundingClientRect();
            const x = currentX - rect.left;
            
            updateSlider(x);
        };

        const handleEnd = () => {
            isDragging = false;
        };

        // Mouse events
        sliderHandle.addEventListener('mousedown', handleStart);
        document.addEventListener('mousemove', handleMove);
        document.addEventListener('mouseup', handleEnd);

        // Touch events
        sliderHandle.addEventListener('touchstart', handleStart);
        document.addEventListener('touchmove', handleMove);
        document.addEventListener('touchend', handleEnd);

        // Click on slider container
        sliderContainer.addEventListener('click', (e) => {
            if (e.target === sliderContainer || e.target.closest('.slider-container')) {
                const rect = sliderContainer.getBoundingClientRect();
                const x = e.clientX - rect.left;
                updateSlider(x);
            }
        });

        // Initialize at 50%
        setTimeout(() => {
            if (sliderContainer) {
                updateSlider(sliderContainer.offsetWidth / 2);
            }
        }, 100);
    };

    // ============================================
    // Contact Form Validation
    // ============================================
    const initFormValidation = () => {
        const contactForm = document.getElementById('contactForm');
        
        if (!contactForm) return;

        // Email validation regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        // Phone validation regex (flexible)
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;

        const validateField = (field, value) => {
            const fieldGroup = field.closest('.form-group');
            const errorElement = fieldGroup.querySelector('.error-message');
            let isValid = true;
            let errorMessage = '';

            // Remove previous error state
            fieldGroup.classList.remove('error');
            if (errorElement) {
                errorElement.classList.remove('show');
            }

            // Required field validation
            if (field.hasAttribute('required') && !value.trim()) {
                isValid = false;
                errorMessage = 'This field is required';
            }
            // Email validation
            else if (field.type === 'email' && value && !emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
            // Phone validation
            else if (field.type === 'tel' && value && !phoneRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid phone number';
            }
            // Message length validation
            else if (field.name === 'message' && value && value.trim().length < 10) {
                isValid = false;
                errorMessage = 'Message must be at least 10 characters';
            }

            // Show error if invalid
            if (!isValid) {
                fieldGroup.classList.add('error');
                if (errorElement) {
                    errorElement.textContent = errorMessage;
                    errorElement.classList.add('show');
                }
            }

            return isValid;
        };

        // Real-time validation
        const formFields = contactForm.querySelectorAll('input, textarea, select');
        formFields.forEach(field => {
            field.addEventListener('blur', () => {
                validateField(field, field.value);
            });

            field.addEventListener('input', () => {
                // Clear error on input
                const fieldGroup = field.closest('.form-group');
                fieldGroup.classList.remove('error');
                const errorElement = fieldGroup.querySelector('.error-message');
                if (errorElement) {
                    errorElement.classList.remove('show');
                }
            });
        });

        // Form submission
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isFormValid = true;
            const formData = {};

            // Validate all fields
            formFields.forEach(field => {
                const value = field.value;
                formData[field.name] = value;
                
                if (!validateField(field, value)) {
                    isFormValid = false;
                }
            });

            // Show success/error message
            const formMessage = document.getElementById('formMessage');
            
            if (isFormValid) {
                // In a real application, you would send the form data to a server
                console.log('Form data:', formData);
                
                // Show success message
                if (formMessage) {
                    formMessage.textContent = 'Thank you! Your message has been sent. We\'ll get back to you soon.';
                    formMessage.className = 'form-message success show';
                }
                
                // Reset form
                contactForm.reset();
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    if (formMessage) {
                        formMessage.classList.remove('show');
                    }
                }, 5000);
            } else {
                // Show error message
                if (formMessage) {
                    formMessage.textContent = 'Please correct the errors in the form.';
                    formMessage.className = 'form-message error show';
                }
                
                // Scroll to first error
                const firstError = contactForm.querySelector('.form-group.error');
                if (firstError) {
                    firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        });
    };

    // ============================================
    // Animate on Scroll
    // ============================================
    const initScrollAnimations = () => {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe elements
        const animateElements = document.querySelectorAll('.service-card, .portfolio-item, .value-card, .process-step');
        animateElements.forEach(el => {
            observer.observe(el);
        });
    };

    // ============================================
    // Stats Counter Animation
    // ============================================
    const initStatsCounter = () => {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        if (statNumbers.length === 0) return;

        const observerOptions = {
            threshold: 0.5
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseInt(entry.target.getAttribute('data-target'));
                    animateCounter(entry.target, target);
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        statNumbers.forEach(stat => {
            observer.observe(stat);
        });
    };

    const animateCounter = (element, target) => {
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                element.textContent = Math.floor(current) + (target >= 1000 ? '+' : '');
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + (target >= 1000 ? '+' : '');
            }
        };

        updateCounter();
    };

    // ============================================
    // Header Scroll Effect
    // ============================================
    const initHeaderScroll = () => {
        const header = document.querySelector('.header');
        let lastScroll = 0;

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 100) {
                header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.05)';
            }

            lastScroll = currentScroll;
        });
    };

    // ============================================
    // Initialize All
    // ============================================
    const init = () => {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', init);
            return;
        }

        // Initialize all features
        initMobileNav();
        initSmoothScroll();
        initPortfolioFilter();
        initLightbox();
        initFormValidation();
        initScrollAnimations();
        initStatsCounter();
        initHeaderScroll();
    };

    // Start initialization
    init();

})();




