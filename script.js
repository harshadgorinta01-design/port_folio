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

           formStatus.textContent =
    'Contact form is not connected yet. Please contact me by email.';

formStatus.classList.add('error');

if (submitBtn) {
    submitBtn.disabled = false;
}

   // Back-to-top visibility
const onScroll = () => {
    if (backToTopBtn) {
        backToTopBtn.classList.toggle(
            'visible',
            window.scrollY > 300
        );
    }
};

window.addEventListener('scroll', onScroll, {
    passive: true
});

onScroll();

// Active navigation for multiple pages
const currentPage = window.location.pathname
    .split('/')
    .pop() || 'index.html';

navLinks.forEach((link) => {
    const href = link.getAttribute('href');

    link.classList.toggle(
        'active',
        href === currentPage
    );
});
