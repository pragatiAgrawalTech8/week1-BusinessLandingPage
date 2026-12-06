
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', function (event) {
    event.preventDefault();
    status.textContent = 'Thank you! We will get back to you soon.';
    form.reset();
});
const menuBtn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');

function closeMenu() {
    menu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
}

menuBtn.addEventListener('click', function () {
    const isOpen = menu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', isOpen);
});

menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
        closeMenu();
        menuBtn.focus();
    }
});