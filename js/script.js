 document.addEventListener('DOMContentLoaded', function () {
            const heroSlider = new Swiper('.hero-slider', {
                loop: true, autoplay: { delay: 4000, disableOnInteraction: false, },
                effect: 'fade', fadeEffect: { crossFade: true },
                pagination: { el: '.hero-pagination', clickable: true, },
                navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev', },
            });
            const menuToggle = document.getElementById('menu-toggle');
            const navLinks = document.querySelector('.nav-links');
            if (menuToggle && navLinks) {
                menuToggle.addEventListener('click', () => {
                    navLinks.classList.toggle('active');
                    const icon = menuToggle.querySelector('i');
                    icon.classList.toggle('fa-bars');
                    icon.classList.toggle('fa-times');
                });
            }
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    const href = this.getAttribute('href');
                    if (href.length > 1 && href.startsWith('#')) {
                        e.preventDefault();
                        const targetElement = document.querySelector(href);
                        if (targetElement) {
                            if (navLinks.classList.contains('active')) {
                                navLinks.classList.remove('active');
                                menuToggle.querySelector('i').classList.remove('fa-times');
                                menuToggle.querySelector('i').classList.add('fa-bars');
                            }
                            targetElement.scrollIntoView({ behavior: 'smooth' });
                        }
                    }
                });
            });
            const currentYearElement = document.getElementById('current-year');
            if (currentYearElement) {
                currentYearElement.textContent = new Date().getFullYear();
            }
            const logoTrigger = document.getElementById('logo-trigger');
            const logoOverlay = document.getElementById('logo-overlay');
            const closeBtn = logoOverlay.querySelector('.close-btn');
            if (logoTrigger && logoOverlay) {
                logoTrigger.addEventListener('click', function() {
                    logoOverlay.style.display = 'flex';
                });
                closeBtn.addEventListener('click', function() {
                    logoOverlay.style.display = 'none';
                });
                logoOverlay.addEventListener('click', function(e) {
                    if (e.target === logoOverlay) {
                        logoOverlay.style.display = 'none';
                    }
                });
            }
        });