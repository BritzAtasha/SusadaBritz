document.addEventListener('DOMContentLoaded', () => {
    // ====== MENU TOGGLE ======
    const menuToggle = document.getElementById('menuToggle');
    const nav = document.getElementById('nav');

    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.toggle('bx-menu');
        icon.classList.toggle('bx-x');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.add('bx-menu');
            icon.classList.remove('bx-x');
        });
    });

    // ====== HEADER SCROLL EFFECT ======
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ====== ACTIVE NAV LINK ON SCROLL ======
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // ====== LEARN MORE BUTTONS ======
    const buttons = document.querySelectorAll('.learn-more-btn');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const toolName = this.parentElement.querySelector('h3').textContent;
            console.log(`Learn more about ${toolName}`);
            // window.location.href = `/tools/${toolName.toLowerCase()}`;
        });
    });

    // ====== CARD HOVER & SCROLL ANIMATION ======
    const cards = document.querySelectorAll('.experience-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        observer.observe(card);

        card.addEventListener('mouseenter', () => card.style.zIndex = '10');
        card.addEventListener('mouseleave', () => card.style.zIndex = '1');
    });

    // ====== CONTACT FORM ======
    const form = document.querySelector('.contact-form form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const submitBtn = form.querySelector('.submit-btn');
    const successMessage = document.querySelector('.success-message');
    const charCount = document.querySelector('.char-count');

    // Character counter
    messageInput.addEventListener('input', () => {
        const count = messageInput.value.length;
        charCount.textContent = `${count}/500`;
        charCount.style.color = count > 450 ? '#ff6b6b' : 'rgba(255, 255, 255, 0.5)';
    });

    // Validation helpers
    const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const validateField = (field, isValid) => {
        const formGroup = field.parentElement;
        formGroup.classList.toggle('error', !isValid);
        formGroup.classList.toggle('success', isValid);
    };

    // Real-time validation
    nameInput.addEventListener('blur', () => validateField(nameInput, nameInput.value.trim().length >= 2));
    emailInput.addEventListener('blur', () => validateField(emailInput, validateEmail(emailInput.value)));
    messageInput.addEventListener('blur', () => validateField(messageInput, messageInput.value.trim().length >= 10));

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const isNameValid = nameInput.value.trim().length >= 2;
        const isEmailValid = validateEmail(emailInput.value);
        const isMessageValid = messageInput.value.trim().length >= 10;

        validateField(nameInput, isNameValid);
        validateField(emailInput, isEmailValid);
        validateField(messageInput, isMessageValid);

        if (isNameValid && isEmailValid && isMessageValid) {
            submitBtn.classList.add('loading');

            // Prepare form data
            const formData = new FormData(form);

            try {
                const res = await fetch(form.action, { method: 'POST', body: formData });
                const data = await res.json();

                if (data.success) {
                    successMessage.style.display = 'block';
                    form.reset();
                    charCount.textContent = '0/500';
                    document.querySelectorAll('.form-group').forEach(group => group.classList.remove('success', 'error'));
                    setTimeout(() => successMessage.style.display = 'none', 5000);
                } else {
                    alert('Error sending message: ' + (data.message || 'Unknown error'));
                }
            } catch (err) {
                alert('Error sending message: ' + err.message);
            } finally {
                submitBtn.classList.remove('loading');
            }
        }
    });

    // ====== SCROLL TO TOP BUTTON ======
    const scrollTopBtn = document.getElementById('scrollTop');
    window.addEventListener('scroll', () => scrollTopBtn.classList.toggle('show', window.pageYOffset > 300));

    scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // ====== SMOOTH SCROLL FOR ANCHORS ======
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});
