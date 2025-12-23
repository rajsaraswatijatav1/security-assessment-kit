/**
 * Security Assessment Kit Portfolio
 * Main JavaScript File
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initTypingEffect();
    initScrollAnimations();
    initSkillBars();
    initCounterAnimation();
    initToolsFilter();
    initContactForm();
    initSmoothScroll();
});

/**
 * Navigation functionality
 */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Active link on scroll
    window.addEventListener('scroll', function() {
        var currentSection = '';
        var sections = document.querySelectorAll('section[id]');
        
        sections.forEach(function(section) {
            var sectionTop = section.offsetTop - 100;
            var sectionHeight = section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(function(link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + currentSection) {
                link.classList.add('active');
            }
        });
    });
}

/**
 * Typing effect for hero section
 */
function initTypingEffect() {
    var typingElement = document.getElementById('typing-text');
    if (!typingElement) return;

    var texts = [
        '$ ./security-scan --target system',
        '$ nmap -sV -sC target.com',
        '$ nikto -h https://target.com',
        '$ gobuster dir -u https://target.com',
        '$ sqlmap -u "target.com/page?id=1"',
        '$ hydra -l admin -P wordlist.txt target ssh'
    ];

    var textIndex = 0;
    var charIndex = 0;
    var isDeleting = false;
    var typingSpeed = 100;

    function type() {
        var currentText = texts[textIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentText.length) {
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typingSpeed = 500;
        }

        setTimeout(type, typingSpeed);
    }

    type();
}

/**
 * Scroll reveal animations
 */
function initScrollAnimations() {
    var revealElements = document.querySelectorAll('.skill-card, .tool-card, .service-card, .stat-item, .contact-item');
    
    revealElements.forEach(function(el) {
        el.classList.add('reveal');
    });

    function checkReveal() {
        var windowHeight = window.innerHeight;
        var revealPoint = 150;

        revealElements.forEach(function(element) {
            var elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', checkReveal);
    checkReveal(); // Initial check
}

/**
 * Animate skill progress bars
 */
function initSkillBars() {
    var skillBars = document.querySelectorAll('.skill-progress');
    var animated = false;

    function animateSkillBars() {
        if (animated) return;

        var skillsSection = document.getElementById('skills');
        if (!skillsSection) return;

        var sectionTop = skillsSection.getBoundingClientRect().top;
        var windowHeight = window.innerHeight;

        if (sectionTop < windowHeight - 100) {
            skillBars.forEach(function(bar) {
                var progress = bar.getAttribute('data-progress');
                bar.style.width = progress + '%';
            });
            animated = true;
        }
    }

    window.addEventListener('scroll', animateSkillBars);
    animateSkillBars(); // Initial check
}

/**
 * Counter animation for statistics
 */
function initCounterAnimation() {
    var counters = document.querySelectorAll('.stat-number');
    var animated = false;

    function animateCounters() {
        if (animated) return;

        var aboutSection = document.getElementById('about');
        if (!aboutSection) return;

        var sectionTop = aboutSection.getBoundingClientRect().top;
        var windowHeight = window.innerHeight;

        if (sectionTop < windowHeight - 100) {
            counters.forEach(function(counter) {
                var target = parseInt(counter.getAttribute('data-target'));
                var duration = 2000;
                var step = target / (duration / 16);
                var current = 0;

                function updateCounter() {
                    current += step;
                    if (current < target) {
                        counter.textContent = Math.floor(current).toLocaleString();
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target.toLocaleString();
                    }
                }

                updateCounter();
            });
            animated = true;
        }
    }

    window.addEventListener('scroll', animateCounters);
    animateCounters(); // Initial check
}

/**
 * Tools filter functionality
 */
function initToolsFilter() {
    var filterButtons = document.querySelectorAll('.filter-btn');
    var toolCards = document.querySelectorAll('.tool-card');

    filterButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            var filter = this.getAttribute('data-filter');

            // Update active button
            filterButtons.forEach(function(btn) {
                btn.classList.remove('active');
            });
            this.classList.add('active');

            // Filter cards
            toolCards.forEach(function(card) {
                var category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.classList.remove('hidden');
                    card.style.display = 'block';
                    // Re-trigger animation
                    card.classList.remove('active');
                    setTimeout(function() {
                        card.classList.add('active');
                    }, 10);
                } else {
                    card.classList.add('hidden');
                    card.style.display = 'none';
                }
            });
        });
    });
}

/**
 * Contact form handling
 */
function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        var formData = new FormData(form);
        var data = {};
        formData.forEach(function(value, key) {
            data[key] = value;
        });

        // Simulate form submission
        var submitButton = form.querySelector('button[type="submit"]');
        var originalText = submitButton.textContent;
        
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;

        // Simulate API call
        setTimeout(function() {
            submitButton.textContent = 'Message Sent!';
            submitButton.style.background = '#2ed573';
            form.reset();

            setTimeout(function() {
                submitButton.textContent = originalText;
                submitButton.style.background = '';
                submitButton.disabled = false;
            }, 3000);
        }, 1500);
    });
}

/**
 * Smooth scroll for anchor links
 */
function initSmoothScroll() {
    var anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            var href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            var target = document.querySelector(href);
            
            if (target) {
                var headerOffset = 80;
                var elementPosition = target.getBoundingClientRect().top;
                var offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Utility: Debounce function
 */
function debounce(func, wait) {
    var timeout;
    return function() {
        var context = this;
        var args = arguments;
        clearTimeout(timeout);
        timeout = setTimeout(function() {
            func.apply(context, args);
        }, wait);
    };
}

/**
 * Utility: Throttle function
 */
function throttle(func, limit) {
    var lastFunc;
    var lastRan;
    return function() {
        var context = this;
        var args = arguments;
        if (!lastRan) {
            func.apply(context, args);
            lastRan = Date.now();
        } else {
            clearTimeout(lastFunc);
            lastFunc = setTimeout(function() {
                if ((Date.now() - lastRan) >= limit) {
                    func.apply(context, args);
                    lastRan = Date.now();
                }
            }, limit - (Date.now() - lastRan));
        }
    };
}

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Escape key closes mobile menu
    if (e.key === 'Escape') {
        var navToggle = document.getElementById('nav-toggle');
        var navMenu = document.getElementById('nav-menu');
        if (navToggle && navMenu) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
});

// Log initialization
console.log('Security Assessment Kit Portfolio initialized successfully.');
