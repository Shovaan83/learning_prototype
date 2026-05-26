// Waiting for the DOM to load
console.log('DOM loaded: Script is running.');
document.addEventListener('DOMContentLoaded', function () {
    // Geting the form element by its ID
    const form = document.getElementById('registrationForm');

    // Get input fields
    const nameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const formMessage = document.getElementById('formMessage');

    // Show a message that JS is active and DOM manipulation is working
    if (formMessage) {
        formMessage.style.color = 'blue';
        formMessage.textContent = 'Form validation is enabled (JS loaded).';
        setTimeout(() => { formMessage.textContent = ''; }, 2000);
    }

    // Listen for form submission
    form.addEventListener('submit', function (event) {
        event.preventDefault();

        // Clear previous errors
        document.getElementById('usernameError').textContent = '';
        document.getElementById('emailError').textContent = '';
        document.getElementById('passwordError').textContent = '';
        formMessage.textContent = '';

        // Validation logic
        let errors = 0;

        // Name validation
        if (nameInput.value.trim() === '') {
            document.getElementById('usernameError').textContent = 'Username is required.';
            errors++;
        }

        // Email validation (simple regex)
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(emailInput.value.trim())) {
            document.getElementById('emailError').textContent = 'Enter a valid email address.';
            errors++;
        }

        // Password validation (at least 6 characters)
        if (passwordInput.value.length < 6) {
            document.getElementById('passwordError').textContent = 'Password must be at least 6 characters.';
            errors++;
        }

        // If errors exist, show message and stop submission
        if (errors > 0) {
            formMessage.style.color = 'red';
            formMessage.textContent = 'Please fix the errors above.';
            return;
        }

        // If no errors, show success message
        formMessage.style.color = 'green';
        formMessage.textContent = 'Form submitted successfully!';
        form.reset();
    });
});