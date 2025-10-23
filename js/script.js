// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('JavaScript loaded successfully!');
    
    // Initialize the application
    init();
});

// Main initialization function
function init() {
    setupDemoButton();
    setupCounter();
    setupSmoothScrolling();
}

// Demo Button Functionality
function setupDemoButton() {
    const demoButton = document.getElementById('demo-button');
    
    if (demoButton) {
        demoButton.addEventListener('click', function() {
            alert('Hello! This is your interactive JavaScript demo. 🚀');
            this.textContent = 'Clicked!';
            this.style.backgroundColor = '#10b981';
            
            // Reset button after 2 seconds
            setTimeout(() => {
                this.textContent = 'Click Me!';
                this.style.backgroundColor = '';
            }, 2000);
        });
    }
}

// Counter Functionality
function setupCounter() {
    let count = 0;
    
    const counterDisplay = document.getElementById('counter');
    const incrementBtn = document.getElementById('increment-btn');
    const decrementBtn = document.getElementById('decrement-btn');
    const resetBtn = document.getElementById('reset-btn');
    
    // Update counter display
    function updateCounter() {
        if (counterDisplay) {
            counterDisplay.textContent = count;
            
            // Add color based on value
            if (count > 0) {
                counterDisplay.style.color = '#10b981'; // green
            } else if (count < 0) {
                counterDisplay.style.color = '#ef4444'; // red
            } else {
                counterDisplay.style.color = '#3b82f6'; // blue
            }
        }
    }
    
    // Increment counter
    if (incrementBtn) {
        incrementBtn.addEventListener('click', function() {
            count++;
            updateCounter();
            animateButton(this);
        });
    }
    
    // Decrement counter
    if (decrementBtn) {
        decrementBtn.addEventListener('click', function() {
            count--;
            updateCounter();
            animateButton(this);
        });
    }
    
    // Reset counter
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            count = 0;
            updateCounter();
            animateButton(this);
        });
    }
}

// Button animation helper
function animateButton(button) {
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 100);
}

// Smooth scrolling for navigation links
function setupSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Utility Functions

// Format date helper
function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(date).toLocaleDateString(undefined, options);
}

// Get element helper with error handling
function getElement(selector) {
    const element = document.querySelector(selector);
    if (!element) {
        console.warn(`Element not found: ${selector}`);
    }
    return element;
}

// Get all elements helper
function getElements(selector) {
    return document.querySelectorAll(selector);
}

// Add class helper
function addClass(element, className) {
    if (element) {
        element.classList.add(className);
    }
}

// Remove class helper
function removeClass(element, className) {
    if (element) {
        element.classList.remove(className);
    }
}

// Toggle class helper
function toggleClass(element, className) {
    if (element) {
        element.classList.toggle(className);
    }
}

// Export functions for use in other scripts if needed
window.appUtils = {
    formatDate,
    getElement,
    getElements,
    addClass,
    removeClass,
    toggleClass
};
