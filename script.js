// Surprise Modal Functions
function showSurprise() {
    const modal = document.getElementById('surprise-modal');
    modal.style.display = 'block';
    
    // Add confetti effect
    createConfetti();
}

function closeSurprise() {
    const modal = document.getElementById('surprise-modal');
    modal.style.display = 'none';
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    const modal = document.getElementById('surprise-modal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// Confetti Effect
function createConfetti() {
    const colors = ['#ff6b5a', '#ffd23f', '#4a9b8e', '#a8e6cf'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-10px';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = '50%';
            confetti.style.zIndex = '9999';
            confetti.style.pointerEvents = 'none';
            confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }, i * 50);
    }
}

// Add falling animation for confetti
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        from {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
        }
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Smooth scrolling and entrance animations
document.addEventListener('DOMContentLoaded', function() {
    // Add staggered animation to elements
    const elements = document.querySelectorAll('.title-section, .message-section, .chart-container, .student-name, .event-section');
    
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, (index + 1) * 200);
    });
});

// Add hover effects to data points
document.addEventListener('DOMContentLoaded', function() {
    const dataPoints = document.querySelectorAll('.data-point');
    
    dataPoints.forEach(point => {
        point.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.5)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        point.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});
