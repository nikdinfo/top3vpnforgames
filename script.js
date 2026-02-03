document.addEventListener('DOMContentLoaded', function() {
    
    // Accordion Logic
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            
            // Toggle active class on header
            header.classList.toggle('active');
            
            // Toggle max-height
            if (header.classList.contains('active')) {
                content.style.maxHeight = content.scrollHeight + "px";
            } else {
                content.style.maxHeight = null;
            }

            // Optional: Close other items
            accordionHeaders.forEach(otherHeader => {
                if (otherHeader !== header && otherHeader.classList.contains('active')) {
                    otherHeader.classList.remove('active');
                    otherHeader.nextElementSibling.style.maxHeight = null;
                }
            });
        });
    });

    // Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
             // Simple toggle for demonstration. 
             // In a real app, you might want a sliding content or overlay.
             // For this structure, we'll just toggle a class to show/hide.
             if (navMenu.style.display === 'block') {
                 navMenu.style.display = 'none';
             } else {
                 navMenu.style.display = 'block';
                 navMenu.style.position = 'absolute';
                 navMenu.style.top = '70px';
                 navMenu.style.left = '0';
                 navMenu.style.width = '100%';
                 navMenu.style.background = 'rgba(5, 10, 20, 0.95)';
                 navMenu.style.padding = '20px';
                 navMenu.style.borderBottom = '1px solid var(--border-color)';
             }
        });
    }

    // Smooth Scroll for Anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Close mobile menu if open
                if (window.innerWidth <= 768 && navMenu.style.display === 'block') {
                    navMenu.style.display = 'none';
                }

                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

});
