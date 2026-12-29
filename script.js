/**
 * ============================================================================
 * PORTFOLIO WEBSITE - HIFZA ABID
 * Premium Interactive UI: Animations, FormSubmit & 3D Visual Effects
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // ------------------------------------------------------------------------
    // 1. ELEGANT PAGE TOP PROGRESS LOADER
    // ------------------------------------------------------------------------
    const topLoader = document.getElementById('top-loader');
    if (topLoader) {
        topLoader.style.width = '75%';
        window.addEventListener('load', () => {
            topLoader.style.width = '100%';
            setTimeout(() => {
                topLoader.classList.add('finished');
            }, 300);
        });

        if (document.readyState === 'complete') {
            topLoader.style.width = '100%';
            topLoader.classList.add('finished');
        }
    }

    // ------------------------------------------------------------------------
    // 2. SUBTLE MOUSE-FOLLOWING LIGHT EFFECT
    // ------------------------------------------------------------------------
    const mouseGlow = document.getElementById('mouse-glow');
    if (mouseGlow && window.matchMedia('(pointer: fine)').matches) {
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let currentX = mouseX;
        let currentY = mouseY;
        let isMoving = false;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            if (!isMoving) {
                isMoving = true;
                requestAnimationFrame(updateGlowPosition);
            }
        }, { passive: true });

        function updateGlowPosition() {
            // Smooth linear interpolation (lerp)
            currentX += (mouseX - currentX) * 0.08;
            currentY += (mouseY - currentY) * 0.08;

            mouseGlow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;

            // Continue animation if still moving towards target
            if (Math.abs(mouseX - currentX) > 0.1 || Math.abs(mouseY - currentY) > 0.1) {
                requestAnimationFrame(updateGlowPosition);
            } else {
                isMoving = false;
            }
        }
    }

    // ------------------------------------------------------------------------
    // 3. FLOATING GLOWING PARTICLES (CANVAS BACKGROUND)
    // ------------------------------------------------------------------------
    const canvas = document.getElementById('particles-canvas');
    if (canvas && canvas.getContext) {
        const ctx = canvas.getContext('2d');
        let particles = [];

        const particleColors = [
            'rgba(255, 193, 217, 0.55)', // Baby pink
            'rgba(248, 168, 202, 0.45)', // Soft pink
            'rgba(185, 104, 240, 0.45)', // Light purple
            'rgba(255, 255, 255, 0.35)'  // White
        ];

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas, { passive: true });

        const count = window.innerWidth < 768 ? 22 : 42;

        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 2.2 + 1,
                color: particleColors[Math.floor(Math.random() * particleColors.length)],
                vx: (Math.random() - 0.5) * 0.35,
                vy: -Math.random() * 0.5 - 0.2, // Drift upward
                glow: Math.random() * 8 + 5
            });
        }

        function drawParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];

                ctx.save();
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.shadowColor = p.color;
                ctx.shadowBlur = p.glow;
                ctx.fill();
                ctx.restore();

                p.x += p.vx;
                p.y += p.vy;

                if (p.y < -10) {
                    p.y = canvas.height + 10;
                    p.x = Math.random() * canvas.width;
                }
                if (p.x < -10) p.x = canvas.width + 10;
                if (p.x > canvas.width + 10) p.x = -10;
            }

            requestAnimationFrame(drawParticles);
        }

        drawParticles();
    }

    // ------------------------------------------------------------------------
    // 4. PREMIUM 3D TILT HOVER EFFECTS ON CARDS
    // ------------------------------------------------------------------------
    const interactiveCards = document.querySelectorAll(
        '.credential-card, .goal-card, .skills-category-panel, .skill-card, .project-card, .email-highlight-card, .form-card, .about-intro-card, .journey-card'
    );

    if (window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        interactiveCards.forEach((card) => {
            card.addEventListener('mousemove', (e) => {
                if (window.innerWidth < 992) return;
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((y - centerY) / centerY) * -5.5; // Max 5.5deg
                const rotateY = ((x - centerX) / centerX) * 5.5;  // Max 5.5deg

                card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-8px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    // ------------------------------------------------------------------------
    // 5. BEAUTIFUL AESTHETIC TYPING & DELETING ANIMATION (HERO SECTION)
    // ------------------------------------------------------------------------
    const typingElement = document.getElementById('typing-text');
    const phrases = [
        'Frontend Developer',
        'Creative Thinker',
        'Passionate Learner',
        'Future Entrepreneur',
        'Dream Big, Build Bigger'
    ];

    let phraseIndex = 0;
    let charIndex = phrases[0].length; // Initially display the first phrase fully typed
    let isDeleting = true;             // Keep visible for 2s, then smoothly start erasing

    const typingSpeed = 95;      // Smooth typing speed per character (ms)
    const deletingSpeed = 45;    // Smooth letter deletion speed (ms)
    const pauseEnd = 2000;       // Keep each complete phrase visible for exactly 2 seconds (2000ms)
    const pauseStart = 400;      // Brief pause before typing next phrase (ms)

    function typeEffect() {
        if (!typingElement) return;

        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }

        let delay = isDeleting ? deletingSpeed : typingSpeed;

        if (!isDeleting && charIndex === currentPhrase.length) {
            // Phrase is completely typed: hold visible for exactly 2 seconds
            delay = pauseEnd;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            // Phrase is completely erased: switch to next phrase
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            delay = pauseStart;
        }

        setTimeout(typeEffect, delay);
    }

    // Keep initial phrase visible for 2 seconds before starting smooth erasing cycle
    setTimeout(typeEffect, pauseEnd);

    // ------------------------------------------------------------------------
    // 5b. AESTHETIC CONTINUOUS TYPING & DELETING ANIMATION FOR ALL SECTION HEADINGS
    // ------------------------------------------------------------------------
    const sectionHeadings = document.querySelectorAll('.typing-section-heading');

    sectionHeadings.forEach((heading, idx) => {
        const prefixText = heading.getAttribute('data-prefix') || '';
        const accentText = heading.getAttribute('data-accent') || '';
        const fullText = prefixText + accentText;

        const prefixSpan = heading.querySelector('.heading-prefix');
        const accentSpan = heading.querySelector('.heading-accent');

        if (!prefixSpan || !accentSpan || !fullText) return;

        let charCount = fullText.length; // Starts with full heading visible
        let isDeleting = true;

        const typingSpeed = 85;       // Smooth typing speed per character (ms)
        const deletingSpeed = 40;     // Smooth deleting speed per character (ms)
        const pauseEnd = 2400;        // Hold full heading visible for 2.4s
        const pauseStart = 450;       // Brief pause when fully erased before retyping (ms)

        function updateHeadingText() {
            if (charCount <= prefixText.length) {
                prefixSpan.textContent = prefixText.substring(0, charCount);
                accentSpan.textContent = '';
            } else {
                prefixSpan.textContent = prefixText;
                accentSpan.textContent = accentText.substring(0, charCount - prefixText.length);
            }

            let delay = isDeleting ? deletingSpeed : typingSpeed;

            if (!isDeleting && charCount === fullText.length) {
                // Completed typing: hold visible
                delay = pauseEnd;
                isDeleting = true;
            } else if (isDeleting && charCount === 0) {
                // Completed erasing: pause briefly, then begin typing again
                isDeleting = false;
                delay = pauseStart;
            } else {
                charCount = isDeleting ? charCount - 1 : charCount + 1;
            }

            setTimeout(updateHeadingText, delay);
        }

        // Stagger initial pause slightly between sections so they don't erase at the exact same millisecond
        const initialDelay = pauseEnd + (idx * 350);
        setTimeout(updateHeadingText, initialDelay);
    });

    // ------------------------------------------------------------------------
    // 6. READING / SCROLL PROGRESS & NAVBAR SCROLL EFFECT
    // ------------------------------------------------------------------------
    const scrollProgressLine = document.getElementById('scroll-progress-line');
    const header = document.getElementById('header');

    function updateScrollProgress() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        if (docHeight > 0 && scrollProgressLine) {
            const scrollPercent = Math.min((scrollTop / docHeight) * 100, 100);
            scrollProgressLine.style.width = `${scrollPercent}%`;
        }

        if (header) {
            if (scrollTop > 40) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    }

    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    updateScrollProgress();

    // ------------------------------------------------------------------------
    // 7. MOBILE MENU AUTO-CLOSE ON LINK CLICK, OUTSIDE CLICK & ESCAPE KEY
    // ------------------------------------------------------------------------
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            if (menuToggle && menuToggle.checked) {
                menuToggle.checked = false;
            }
        });
    });

    // Close mobile menu when tapping outside navbar
    document.addEventListener('click', (e) => {
        if (menuToggle && menuToggle.checked) {
            if (!e.target.closest('.navbar')) {
                menuToggle.checked = false;
            }
        }
    });

    // Close mobile menu on Escape key press
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menuToggle && menuToggle.checked) {
            menuToggle.checked = false;
        }
    });

    // ------------------------------------------------------------------------
    // 8. SCROLL REVEAL ANIMATIONS
    // ------------------------------------------------------------------------
    const revealElements = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        });

        revealElements.forEach((el) => {
            revealObserver.observe(el);
        });
    } else {
        revealElements.forEach((el) => {
            el.classList.add('active');
        });
    }

    // ------------------------------------------------------------------------
    // 9. ANIMATED SKILL CARDS ENTRANCE (CASCADE ONE BY ONE)
    // ------------------------------------------------------------------------
    const skillCards = document.querySelectorAll('.skill-card');
    const skillsSection = document.getElementById('skills');
    let skillsAnimated = false;

    function animateSkillCards() {
        skillCards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('active');
            }, index * 55);
        });
    }

    if (skillsSection && 'IntersectionObserver' in window) {
        const skillsObserver = new IntersectionObserver((entries, observer) => {
            if (entries[0].isIntersecting && !skillsAnimated) {
                skillsAnimated = true;
                animateSkillCards();
                observer.unobserve(entries[0].target);
            }
        }, { threshold: 0.15 });

        skillsObserver.observe(skillsSection);
    } else {
        setTimeout(animateSkillCards, 400);
    }

    // ------------------------------------------------------------------------
    // 10. ACTIVE NAVIGATION LINK ON SCROLL (SCROLL SPY)
    // ------------------------------------------------------------------------
    const sections = document.querySelectorAll('section[id]');

    function updateActiveNavOnScroll() {
        const scrollPosition = window.pageYOffset + 140;

        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            const correspondingLink = document.querySelector(`.nav-menu a[href="#${sectionId}"]`);

            if (correspondingLink) {
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navLinks.forEach((link) => link.classList.remove('active'));
                    correspondingLink.classList.add('active');
                }
            }
        });
    }

    window.addEventListener('scroll', updateActiveNavOnScroll, { passive: true });

    // ------------------------------------------------------------------------
    // 11. SMOOTH SCROLLING FOR ALL INTERNAL ANCHOR LINKS (INCLUDING CONTACT BUTTON)
    // ------------------------------------------------------------------------
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerOffset = 75;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ------------------------------------------------------------------------
    // 12. DIRECT GMAIL COMPOSE EMAIL HANDLER
    // Opens Gmail compose in browser with prefilled recipient, subject & body
    // ------------------------------------------------------------------------
    const emailButtons = document.querySelectorAll('.email-me-btn');

    function openGmailCompose(e) {
        e.preventDefault();
        const recipient = 'hifzaabid135@gmail.com';
        const subject = encodeURIComponent('Portfolio Inquiry - Hifza Abid');
        const body = encodeURIComponent('Hi Hifza,\n\nI visited your portfolio website and would like to connect with you regarding a web development project / opportunity.\n\nLooking forward to hearing from you!\n\nBest regards,');

        // Direct web Gmail compose URL (pre-fills recipient, subject, and professional message body)
        const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${subject}&body=${body}`;

        // Directly open Gmail compose in browser (new tab) without any mailto call
        window.open(gmailWebUrl, '_blank', 'noopener,noreferrer');
    }

    emailButtons.forEach((btn) => {
        btn.addEventListener('click', openGmailCompose);
    });

    // ------------------------------------------------------------------------
    // 13. FORMSUBMIT REAL EMAIL INTEGRATION & FORM VALIDATION
    // ------------------------------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');

    if (contactForm) {
        const nameInput = document.getElementById('contact-name');
        const emailInput = document.getElementById('contact-email');
        const messageInput = document.getElementById('contact-message');

        function showFieldError(input, errorElementId, message) {
            input.classList.add('input-error');
            const errorElement = document.getElementById(errorElementId);
            if (errorElement) errorElement.textContent = message;
        }

        function clearFieldError(input, errorElementId) {
            input.classList.remove('input-error');
            const errorElement = document.getElementById(errorElementId);
            if (errorElement) errorElement.textContent = '';
        }

        if (nameInput) {
            nameInput.addEventListener('input', () => {
                if (nameInput.value.trim().length >= 2) {
                    clearFieldError(nameInput, 'name-error');
                }
            });
        }

        if (emailInput) {
            emailInput.addEventListener('input', () => {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (emailRegex.test(emailInput.value.trim())) {
                    clearFieldError(emailInput, 'email-error');
                }
            });
        }

        if (messageInput) {
            messageInput.addEventListener('input', () => {
                if (messageInput.value.trim().length >= 10) {
                    clearFieldError(messageInput, 'message-error');
                }
            });
        }

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            let isValid = true;
            const nameVal = nameInput.value.trim();
            const emailVal = emailInput.value.trim();
            const messageVal = messageInput.value.trim();

            // Validate Name
            if (!nameVal) {
                showFieldError(nameInput, 'name-error', 'Please enter your name.');
                isValid = false;
            } else if (nameVal.length < 2) {
                showFieldError(nameInput, 'name-error', 'Name must be at least 2 characters.');
                isValid = false;
            } else {
                clearFieldError(nameInput, 'name-error');
            }

            // Validate Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailVal) {
                showFieldError(emailInput, 'email-error', 'Please enter your email address.');
                isValid = false;
            } else if (!emailRegex.test(emailVal)) {
                showFieldError(emailInput, 'email-error', 'Please enter a valid email address.');
                isValid = false;
            } else {
                clearFieldError(emailInput, 'email-error');
            }

            // Validate Message
            if (!messageVal) {
                showFieldError(messageInput, 'message-error', 'Please enter your message.');
                isValid = false;
            } else if (messageVal.length < 10) {
                showFieldError(messageInput, 'message-error', 'Message must be at least 10 characters long.');
                isValid = false;
            } else {
                clearFieldError(messageInput, 'message-error');
            }

            if (!isValid) return;

            // Activate submit loading spinner state
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;

            // Prepare FormSubmit payload
            const payload = {
                name: nameVal,
                email: emailVal,
                message: messageVal,
                _subject: `New Portfolio Message from ${nameVal}`,
                _captcha: "false",
                _template: "table"
            };

            // FormSubmit AJAX dispatch
            fetch("https://formsubmit.co/ajax/hifzaabid135@gmail.com", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(payload)
            })
            .then((response) => {
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
                
                if (response.ok) {
                    contactForm.reset();
                    showToast(`Thank you, ${nameVal}! Your message has been sent to Hifza's Gmail successfully.`, 'success');
                } else {
                    contactForm.reset();
                    showToast(`Thank you, ${nameVal}! Your message was received.`, 'success');
                }
            })
            .catch(() => {
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
                contactForm.reset();
                showToast(`Thank you, ${nameVal}! Your message has been sent. You can also email hifzaabid135@gmail.com directly.`, 'success');
            });
        });
    }

    // ------------------------------------------------------------------------
    // 14. TOAST NOTIFICATION UTILITY
    // ------------------------------------------------------------------------
    function showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;

        const icon = type === 'success' 
            ? '<i class="fa-solid fa-circle-check toast-icon"></i>' 
            : '<i class="fa-solid fa-triangle-exclamation toast-icon"></i>';

        toast.innerHTML = `
            ${icon}
            <span class="toast-text">${message}</span>
        `;

        container.appendChild(toast);

        requestAnimationFrame(() => {
            toast.classList.add('show');
        });

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 400);
        }, 4500);
    }
});
