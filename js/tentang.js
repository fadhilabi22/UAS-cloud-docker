document.addEventListener('DOMContentLoaded', function() {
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

            const currentYearElement = document.getElementById('current-year');
            if (currentYearElement) {
                currentYearElement.textContent = new Date().getFullYear();
            }
        });