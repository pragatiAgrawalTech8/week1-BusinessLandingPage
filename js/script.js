// Wait for DOM to be ready
document.addEventListener("DOMContentLoaded", (event) => {
  
  // 1. Set initial states to prevent FOUC (Flash of Unstyled Content)
  //    This is crucial. Elements should be invisible before animating.
  gsap.set([".hero-tag", ".hero h1", ".hero-desc", ".hero .btn-row", ".hero-img"], {
    opacity: 0,
    y: 30 // Start slightly below their final position
  });

  // 2. Create the timeline
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  // 3. Animate elements in sequence
  tl.to(".hero-tag", { opacity: 1, y: 0, duration: 0.6 })
    .to(".hero h1", { opacity: 1, y: 0, duration: 0.8 }, "-=0.3") // Overlap with previous
    .to(".hero-desc", { opacity: 1, y: 0, duration: 0.6 }, "-=0.5")
    .to(".hero .btn-row", { opacity: 1, y: 0, duration: 0.5 }, "-=0.4")
    .to(".hero-img", { opacity: 1, y: 0, duration: 0.8 }, "-=0.6"); // Image comes in last

});
// Register ScrollTrigger plugin 
gsap.registerPlugin(ScrollTrigger);

// ===== Services Section Animation =====
// Section heading fade-in
gsap.from(".services .section-head", {
  opacity: 0,
  y: 40,
  duration: 0.8,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".services",
    start: "top 80%",   // jab section ka top viewport ke 80% par aaye
    toggleActions: "play none none none"
  }
});

// Cards stagger animation
gsap.from(".services .card", {
  opacity: 0,
  y: 60,
  duration: 0.7,
  ease: "power3.out",
  stagger: 0.15,        // har card 0.15s ke gap se aayega
  scrollTrigger: {
    trigger: ".services-grid",
    start: "top 85%",
    toggleActions: "play none none none"
  }
});
// ===== About Section Animation =====
// Text left slide-in
gsap.from(".about-text", {
  opacity: 0,
  x: -60,
  duration: 0.9,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".about",
    start: "top 80%",
    toggleActions: "play none none none"
  }
});

// Stats right slide-in + stagger
gsap.from(".stats li", {
  opacity: 0,
  x: 60,
  duration: 0.8,
  ease: "power3.out",
  stagger: 0.2,
  scrollTrigger: {
    trigger: ".about",
    start: "top 80%",
    toggleActions: "play none none none"
  }
});
// ===== Trust Section Animation =====
// Heading fade-in
gsap.from(".trust .section-head", {
  opacity: 0,
  y: 40,
  duration: 0.8,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".trust",
    start: "top 80%",
    toggleActions: "play none none none"
  }
});

// Testimonial cards stagger with slight scale
gsap.from(".trust .card", {
  opacity: 0,
  y: 50,
  scale: 0.95,
  duration: 0.7,
  ease: "power3.out",
  stagger: 0.18,
  scrollTrigger: {
    trigger: ".trust .grid",
    start: "top 85%",
    toggleActions: "play none none none"
  }
});
// ===== Contact Section Animation =====
// Intro text left  slide-in
gsap.from(".contact-intro", {
  opacity: 0,
  x: -60,
  duration: 0.9,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".contact",
    start: "top 80%",
    toggleActions: "play none none none"
  }
});

// Form right  slide-in
gsap.from(".contact-form", {
  opacity: 0,
  x: 60,
  duration: 0.9,
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".contact",
    start: "top 80%",
    toggleActions: "play none none none"
  }
});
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