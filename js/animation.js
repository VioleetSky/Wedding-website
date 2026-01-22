"use strict";

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
});
document.querySelectorAll('.animate').forEach(el => {
    observer.observe(el);
});

const burgerBtn = document.querySelector('.header__button-menu');
const burgerMenu = document.querySelector('.burger-menu');

burgerBtn.addEventListener('click', () => {
    burgerMenu.classList.toggle('active');
});

