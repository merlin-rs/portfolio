/* ==========================================================================
   Interactive JS Features for Merlin RS Portfolio
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. Set Current Year in Footer
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // 3. Header Scrolled Effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 4. Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const menuOpenIcon = document.querySelector('.menu-open');
    const menuCloseIcon = document.querySelector('.menu-close');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            const isActive = navMenu.classList.toggle('active');
            
            if (isActive) {
                menuOpenIcon.classList.add('hidden');
                menuCloseIcon.classList.remove('hidden');
                document.body.style.overflow = 'hidden'; // Stop scrolling behind menu
            } else {
                menuOpenIcon.classList.remove('hidden');
                menuCloseIcon.classList.add('hidden');
                document.body.style.overflow = '';
            }
        });

        // Close mobile menu when clicking nav links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuOpenIcon.classList.remove('hidden');
                menuCloseIcon.classList.add('hidden');
                document.body.style.overflow = '';
            });
        });
    }

    // 5. Custom Cursor & Interactive Glows (Desktop only)
    const cursor = document.getElementById('custom-cursor');
    const cursorDot = document.getElementById('custom-cursor-dot');
    const orb1 = document.getElementById('orb-1');
    const orb2 = document.getElementById('orb-2');
    
    const isMobile = window.matchMedia('(max-width: 768px)').matches;

    if (!isMobile) {
        if (cursor && cursorDot) {
            cursor.style.display = 'block';
            cursorDot.style.display = 'block';

            document.addEventListener('mousemove', (e) => {
                // Smooth follow effect for cursor outline
                cursor.animate({
                    left: `${e.clientX}px`,
                    top: `${e.clientY}px`
                }, { duration: 500, fill: 'forwards' });

                // Instant track for cursor dot
                cursorDot.style.left = `${e.clientX}px`;
                cursorDot.style.top = `${e.clientY}px`;

                // Interactive Glow follow effect
                if (orb1 && orb2) {
                    const xPercent = (e.clientX / window.innerWidth - 0.5) * 50;
                    const yPercent = (e.clientY / window.innerHeight - 0.5) * 50;
                    orb1.style.transform = `translate(${xPercent}px, ${yPercent}px)`;
                    orb2.style.transform = `translate(${-xPercent}px, ${-yPercent}px)`;
                }
            });

            // Hover state triggering
            const interactiveElements = document.querySelectorAll('a, button, input, textarea, .filter-btn, .project-card');
            interactiveElements.forEach(elem => {
                elem.addEventListener('mouseenter', () => {
                    document.body.classList.add('hovered-link');
                });
                elem.addEventListener('mouseleave', () => {
                    document.body.classList.remove('hovered-link');
                });
            });
        }
    }

    // 6. Intersection Observer for Scroll Reveal
    const revealItems = document.querySelectorAll('.reveal-item');
    if (revealItems.length > 0) {
        const revealCallback = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target); // Reveal only once
                }
            });
        };

        const revealObserver = new IntersectionObserver(revealCallback, {
            root: null, // viewport
            threshold: 0.1, // trigger when 10% is visible
            rootMargin: '0px 0px -50px 0px' // offset to reveal slightly before entering screen
        });

        revealItems.forEach(item => {
            revealObserver.observe(item);
        });
    }

    // 7. Projects Grid Filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterButtons.length > 0 && projectCards.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Set active class
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                projectCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-category');
                    
                    if (filterValue === 'all' || cardCategory === filterValue) {
                        // Show card with scale transition
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        // Hide card
                        card.style.opacity = '0';
                        card.style.transform = 'scale(0.95)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // 8. Contact Form Validation & Simulated Submission
    const contactForm = document.getElementById('contact-form');
    const formSuccess = document.getElementById('form-success');
    const resetFormBtn = document.getElementById('reset-form-btn');
    const submitBtn = document.getElementById('submit-btn');

    if (contactForm && formSuccess) {
        // Validate single group
        const validateGroup = (group) => {
            const input = group.querySelector('input, textarea');
            if (!input) return true;

            let isValid = true;
            if (input.required && !input.value.trim()) {
                isValid = false;
            } else if (input.type === 'email' && input.value.trim()) {
                // Email format regex
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                isValid = emailRegex.test(input.value.trim());
            }

            if (isValid) {
                group.classList.remove('invalid');
            } else {
                group.classList.add('invalid');
            }
            return isValid;
        };

        // Form Submit Handler
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const formGroups = contactForm.querySelectorAll('.form-group');
            let isFormValid = true;

            formGroups.forEach(group => {
                const isGroupValid = validateGroup(group);
                if (!isGroupValid) {
                    isFormValid = false;
                }
            });

            if (isFormValid) {
                // Simulation loading state
                const submitText = submitBtn.querySelector('span');
                const submitIcon = submitBtn.querySelector('i');
                const originalText = submitText.textContent;

                submitBtn.disabled = true;
                submitText.textContent = 'Sending...';
                if (submitIcon) submitIcon.style.opacity = '0.5';

                setTimeout(() => {
                    // Success state transition
                    formSuccess.classList.remove('hidden');
                    contactForm.reset();
                    
                    // Reset submit button state
                    submitBtn.disabled = false;
                    submitText.textContent = originalText;
                    if (submitIcon) submitIcon.style.opacity = '1';
                }, 1500);
            }
        });

        // Add real-time keyup validation for invalid fields
        contactForm.addEventListener('input', (e) => {
            const group = e.target.closest('.form-group');
            if (group && group.classList.contains('invalid')) {
                validateGroup(group);
            }
        });

        // Reset success state to fill again
        if (resetFormBtn) {
            resetFormBtn.addEventListener('click', () => {
                formSuccess.classList.add('hidden');
            });
        }
    }
});
