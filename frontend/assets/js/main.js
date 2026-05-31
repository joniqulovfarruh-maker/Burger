
// Frontend application bootstrap.
// This file wires page interactions, animations, and optional API integration.

import { initHomePage } from '../../pages/homePage.js';

const navLinks = document.querySelectorAll('.nav-link');

const setActiveNavigation = () => {
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.forEach(item => item.classList.remove('active'));
            link.classList.add('active');
        });
    });
};

const updateHeaderOnScroll = () => {
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '10px 0';
            header.style.backgroundColor = 'rgba(15, 15, 15, 0.98)';
        } else {
            header.style.padding = '20px 0';
            header.style.backgroundColor = 'rgba(15, 15, 15, 0.95)';
        }
    });
};

const enhanceCounterAnimations = () => {
    const counters = document.querySelectorAll('.counter');

    counters.forEach(counter => {
        counter.addEventListener('mouseover', () => {
            counter.style.transform = 'scale(1.1)';
            counter.style.transition = '0.3s';
        });

        counter.addEventListener('mouseout', () => {
            counter.style.transform = 'scale(1)';
        });
    });
};

const bindContactForm = () => {
    const form = document.querySelector('.contact-form');

    if (!form) {
        return;
    }

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        alert('Xabaringiz yuborildi! Tez orada mutaxassislarimiz boglanishadi.');
        form.reset();
    });
};

const bootstrap = async () => {
    setActiveNavigation();
    updateHeaderOnScroll();
    enhanceCounterAnimations();
    bindContactForm();

    try {
        await initHomePage();
    } catch (error) {
        console.error('[frontend] Home page bootstrap failed:', error.message);
    }
};

bootstrap();