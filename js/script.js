
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', function (event) {
    event.preventDefault();
    status.textContent = 'Thank you! We will get back to you soon.';
    form.reset();
});