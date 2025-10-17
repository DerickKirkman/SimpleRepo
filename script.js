// Add subtle animation to buttons on page load
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.animated-btn');
    
    buttons.forEach((button, index) => {
        button.style.opacity = '0';
        button.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            button.style.transition = 'all 0.5s ease';
            button.style.opacity = '1';
            button.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// Add click animation
document.querySelectorAll('.animated-btn').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        
        // Add click animation
        this.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            window.location.href = href;
        }, 200);
    });
});
