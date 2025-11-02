// animations.js
document.addEventListener('DOMContentLoaded', function() {
    // Door opening animation
    setTimeout(function() {
        document.querySelector('.door-container').classList.add('door-open');
        
        // After animation completes, show main content
        setTimeout(function() {
            document.querySelector('.main-content').style.display = 'block';
            document.querySelector('.main-content').classList.add('fade-in');
            
            // Remove door elements after animation
            setTimeout(function() {
                document.querySelector('.door-container').style.display = 'none';
            }, 1000);
        }, 1500);
    }, 500);
    
    // Add smooth scrolling to all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add scroll animation to elements
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.food-card, .featured h2, .featured p, .cta-button');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.classList.add('fade-in');
            }
        });
    };
    
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Run once on page load
});
