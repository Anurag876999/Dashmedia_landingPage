document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const toggleIcon = document.querySelector('.mobile-menu-toggle i');

    mobileMenuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Change icon
        if (navLinks.classList.contains('active')) {
            toggleIcon.classList.remove('fa-bars');
            toggleIcon.classList.add('fa-times');
            mobileMenuToggle.classList.add('active');
        } else {
            toggleIcon.classList.remove('fa-times');
            toggleIcon.classList.add('fa-bars');
            mobileMenuToggle.classList.remove('active');
        }
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            toggleIcon.classList.remove('fa-times');
            toggleIcon.classList.add('fa-bars');
            mobileMenuToggle.classList.remove('active');
        });
    });

    // 2. Sticky Navbar & Active Link
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        // Sticky nav
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').startsWith('#')) {
                if (item.getAttribute('href').substring(1) === current) {
                    item.classList.add('active');
                }
            }
        });
    });

    // 3. Scroll Animations (Intersection Observer)
    const fadeElements = document.querySelectorAll('.fade-in-up, .reveal');

    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    fadeElements.forEach(el => {
        appearOnScroll.observe(el);
    });

    // Trigger animations for elements initially in view
    setTimeout(() => {
        fadeElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                el.classList.add('active');
            }
        });
    }, 100);

    // 4. Contact Form Handling
    const contactForm = document.getElementById('contact-form');
    const formMsg = document.getElementById('form-msg');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const msg = document.getElementById('message').value;

            // Simple validation
            if (name && email && msg) {
                // Here you would normally send the data to a server
                
                // Show success styling and message
                const btn = contactForm.querySelector('button[type="submit"]');
                const originalText = btn.innerHTML;
                
                btn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';
                btn.style.opacity = '0.8';

                setTimeout(() => {
                    contactForm.reset();
                    btn.innerHTML = 'Sent Successfully! <i class="fas fa-check"></i>';
                    btn.style.background = '#10b981'; // green
                    
                    formMsg.innerHTML = '<p style="color: #10b981; margin-top: 10px; font-weight: 500;">Thank you! We will get back to you soon.</p>';
                    
                    setTimeout(() => {
                        btn.innerHTML = originalText;
                        btn.style.background = ''; // reset to default
                        btn.style.opacity = '1';
                        // Keep message for a bit longer
                        setTimeout(() => {
                            formMsg.innerHTML = '';
                        }, 5000);
                    }, 3000);
                }, 1500);
            }
        });
    }
});
