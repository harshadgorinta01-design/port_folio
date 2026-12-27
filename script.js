(() => {
    const contactForm = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    const charCount = document.getElementById('charCount');
    const formStatus = document.getElementById('formStatus');
    const backToTopBtn = document.getElementById('backToTop');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id], header[id]');

    // Character counter for message textarea
    if (messageInput && charCount) {
        const maxLength = Number(messageInput.getAttribute('maxlength')) || 500;
        const updateCount = () => {
            charCount.textContent = `${messageInput.value.length}/${maxLength}`;
        };
        messageInput.addEventListener('input', updateCount);
        updateCount();
    }

    // Contact form validation & demo submission
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const nameError = document.getElementById('nameError');
            const emailError = document.getElementById('emailError');
            const subjectError = document.getElementById('subjectError');
            const messageError = document.getElementById('messageError');

            [nameError, emailError, subjectError, messageError].forEach((el) => {
                if (el) el.textContent = '';
            });
            if (formStatus) {
                formStatus.textContent = '';
                formStatus.className = 'form-status';
            }

            let isValid = true;
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!nameInput.value.trim()) {
                nameError.textContent = 'Please enter your full name.';
                isValid = false;
            }
            if (!emailPattern.test(emailInput.value.trim())) {
                emailError.textContent = 'Please enter a valid email address.';
                isValid = false;
            }
            if (!subjectInput.value.trim()) {
                subjectError.textContent = 'Please enter a subject.';
                isValid = false;
            }
            if (!messageInput.value.trim()) {
                messageError.textContent = 'Please enter a message.';
                isValid = false;
            }

            if (!isValid) {
                formStatus.textContent = 'Please fix the highlighted fields.';
                formStatus.classList.add('error');
                return;
            }

            const submitBtn = contactForm.querySelector('.submit-btn');
            if (submitBtn) submitBtn.disabled = true;

            // Replace this block with fetch() to a backend or Formspree endpoint
            formStatus.textContent = 'Message validated locally. Connect a backend endpoint to send emails.';
            formStatus.classList.add('success');
            contactForm.reset();
            if (charCount) charCount.textContent = '0/500';
            if (submitBtn) submitBtn.disabled = false;
        });
    }

    // Back-to-top visibility and active nav link highlighting
    const onScroll = () => {
        if (backToTopBtn) {
            backToTopBtn.classList.toggle('visible', window.scrollY > 300);
        }

        let currentId = '';
        sections.forEach((section) => {
            const top = section.offsetTop - 120;
            if (window.scrollY >= top) {
                currentId = section.id;
            }
        });

        navLinks.forEach((link) => {
            const href = link.getAttribute('href') || '';
            link.classList.toggle('active', href === `#${currentId}`);
        });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
})();
