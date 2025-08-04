/**
 * Nextec Consultant Services - Main JavaScript File (Fixed Version)
 * Handles all interactive functionality including navigation, forms, animations, and modals
 */

// Global Variables
let currentTestimonial = 0;
let testimonialInterval;
const testimonials = document.querySelectorAll('.testimonial-slide');
const totalTestimonials = testimonials.length;

// DOM Elements - Initialize after DOM loads
let loadingScreen, navbar, hamburger, navMenu, navLinks, pages, contactForm, applicationForm, applicationModal, successModal, positionTitle;

/**
 * Initialize the application when DOM is loaded
 */
document.addEventListener('DOMContentLoaded', function() {
    initializeDOMElements();
    initializeApp();
});

/**
 * Initialize DOM elements
 */
function initializeDOMElements() {
    loadingScreen = document.getElementById('loading-screen');
    navbar = document.getElementById('navbar');
    hamburger = document.getElementById('hamburger');
    navMenu = document.getElementById('nav-menu');
    navLinks = document.querySelectorAll('.nav-link');
    pages = document.querySelectorAll('.page');
    contactForm = document.getElementById('contact-form');
    applicationForm = document.getElementById('application-form');
    applicationModal = document.getElementById('application-modal');
    successModal = document.getElementById('success-modal');
    positionTitle = document.getElementById('position-title');
}

/**
 * Main initialization function
 */
function initializeApp() {
    // Hide loading screen after a delay
    setTimeout(() => {
        hideLoadingScreen();
    }, 2000);
    
    // Initialize all components
    initializeNavigation();
    initializeScrollEffects();
    initializeTestimonialCarousel();
    initializeForms();
    initializeAnimations();
    initializeModalHandlers();
    
    // Set initial active page
    showPage('home');
    
    console.log('🚀 Nextec Consultant Services website initialized successfully!');
}

/**
 * Hide loading screen with smooth transition
 */
function hideLoadingScreen() {
    if (loadingScreen) {
        loadingScreen.classList.add('hidden');
        // Remove from DOM after transition
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }
}

/**
 * Initialize navigation functionality
 */
function initializeNavigation() {
    // Hamburger menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
    
    // Navigation link clicks
    navLinks.forEach(link => {
        link.addEventListener('click', handleNavClick);
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (navbar && !navbar.contains(e.target) && navMenu && navMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
    
    // Handle logo click to go home
    const logoElements = document.querySelectorAll('.nav-logo, .animated-logo, .logo-text');
    logoElements.forEach(logo => {
        logo.addEventListener('click', (e) => {
            e.preventDefault();
            navigateToPage('home');
        });
        logo.style.cursor = 'pointer';
    });
    
    // Handle hero buttons
    const heroBtns = document.querySelectorAll('.hero-btn');
    heroBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const buttonText = this.textContent.trim();
            if (buttonText.includes('Get Started')) {
                navigateToPage('contact');
            } else if (buttonText.includes('Learn More')) {
                navigateToPage('about');
            }
        });
    });
}

/**
 * Toggle mobile menu
 */
function toggleMobileMenu() {
    if (hamburger && navMenu) {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    }
}

/**
 * Close mobile menu
 */
function closeMobileMenu() {
    if (hamburger && navMenu) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
}

/**
 * Handle navigation link clicks
 */
function handleNavClick(e) {
    e.preventDefault();
    const targetPage = e.target.getAttribute('data-page') || e.target.getAttribute('href')?.substring(1);
    if (targetPage) {
        navigateToPage(targetPage);
        closeMobileMenu();
    }
}

/**
 * Navigate to a specific page
 */
function navigateToPage(pageId) {
    // Update URL hash
    window.location.hash = pageId;
    
    // Show the target page
    showPage(pageId);
    
    // Update active navigation link
    updateActiveNavLink(pageId);
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Close mobile menu if open
    closeMobileMenu();
}

/**
 * Show specific page and hide others
 */
function showPage(pageId) {
    if (!pages) return;
    
    pages.forEach(page => {
        if (page.id === pageId) {
            page.classList.add('active');
            page.style.display = 'block';
            // Trigger entrance animations
            setTimeout(() => animatePageEntry(page), 100);
        } else {
            page.classList.remove('active');
            page.style.display = 'none';
        }
    });
}

/**
 * Update active navigation link
 */
function updateActiveNavLink(pageId) {
    if (!navLinks) return;
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('data-page') || link.getAttribute('href')?.substring(1);
        if (linkPage === pageId) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

/**
 * Animate page entry
 */
function animatePageEntry(page) {
    const animatedElements = page.querySelectorAll('.service-card, .industry-card, .case-study, .team-member, .vmv-card, .position-card, .service-detailed-card');
    
    animatedElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

/**
 * Initialize scroll effects
 */
function initializeScrollEffects() {
    window.addEventListener('scroll', handleScroll);
    
    // Initialize intersection observer for scroll animations
    if ('IntersectionObserver' in window) {
        initializeIntersectionObserver();
    }
}

/**
 * Handle scroll events
 */
function handleScroll() {
    const scrolled = window.scrollY > 100;
    
    // Update navbar appearance
    if (navbar) {
        if (scrolled) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    // Animate stats numbers on scroll
    animateStatsOnScroll();
}

/**
 * Initialize intersection observer for scroll animations
 */
function initializeIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate on scroll
    const animateOnScrollElements = document.querySelectorAll('.service-card, .stat-item, .industry-card, .testimonial-slide');
    animateOnScrollElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        observer.observe(el);
    });
}

/**
 * Animate stats numbers when they come into view
 */
function animateStatsOnScroll() {
    const statsSection = document.querySelector('.stats-section');
    if (!statsSection) return;
    
    const rect = statsSection.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
    
    if (isVisible && !statsSection.dataset.animated) {
        statsSection.dataset.animated = 'true';
        animateStatNumbers();
    }
}

/**
 * Animate stat numbers with counting effect
 */
function animateStatNumbers() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(statNumber => {
        const finalNumber = statNumber.textContent;
        const isPercentage = finalNumber.includes('%');
        const isPlus = finalNumber.includes('+');
        const numericValue = parseInt(finalNumber.replace(/[^\d]/g, ''));
        
        let currentNumber = 0;
        const increment = Math.ceil(numericValue / 50);
        const duration = 2000; // 2 seconds
        const stepTime = duration / (numericValue / increment);
        
        const timer = setInterval(() => {
            currentNumber += increment;
            if (currentNumber >= numericValue) {
                currentNumber = numericValue;
                clearInterval(timer);
            }
            
            let displayValue = currentNumber.toString();
            if (isPlus) displayValue += '+';
            if (isPercentage) displayValue += '%';
            
            statNumber.textContent = displayValue;
        }, stepTime);
    });
}

/**
 * Initialize testimonial carousel
 */
function initializeTestimonialCarousel() {
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    if (testimonialSlides.length > 0) {
        startTestimonialCarousel();
        
        // Pause on hover
        const carousel = document.getElementById('testimonials-carousel');
        if (carousel) {
            carousel.addEventListener('mouseenter', pauseTestimonialCarousel);
            carousel.addEventListener('mouseleave', startTestimonialCarousel);
        }
    }
}

/**
 * Start testimonial carousel auto-rotation
 */
function startTestimonialCarousel() {
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    if (testimonialSlides.length === 0) return;
    
    testimonialInterval = setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonialSlides.length;
        showTestimonial(currentTestimonial);
    }, 5000); // Change every 5 seconds
}

/**
 * Pause testimonial carousel
 */
function pauseTestimonialCarousel() {
    clearInterval(testimonialInterval);
}

/**
 * Show specific testimonial
 */
function showTestimonial(index) {
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    
    // Update slides
    testimonialSlides.forEach((slide, i) => {
        if (i === index) {
            slide.classList.add('active');
        } else {
            slide.classList.remove('active');
        }
    });
    
    // Update dots
    dots.forEach((dot, i) => {
        if (i === index) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
    
    currentTestimonial = index;
    
    // Restart carousel if it was running
    if (testimonialInterval) {
        clearInterval(testimonialInterval);
        startTestimonialCarousel();
    }
}

/**
 * Initialize form handling
 */
function initializeForms() {
    // Contact form
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactFormSubmit);
    }
    
    // Application form
    if (applicationForm) {
        applicationForm.addEventListener('submit', handleApplicationFormSubmit);
    }
    
    // Add form validation
    addFormValidation();
}

/**
 * Handle contact form submission
 */
function handleContactFormSubmit(e) {
    e.preventDefault();
    
    if (!validateContactForm()) {
        return;
    }
    
    const formData = new FormData(contactForm);
    const formObject = {};
    
    formData.forEach((value, key) => {
        formObject[key] = value;
    });
    
    // Create mailto link
    const subject = encodeURIComponent(`New Contact Form Submission from ${formObject.name}`);
    const body = encodeURIComponent(`
Name: ${formObject.name}
Email: ${formObject.email}
Phone: ${formObject.phone || 'Not provided'}
Company: ${formObject.company || 'Not provided'}

Message:
${formObject.message}

---
Sent from Nextec Consultant Services website
    `);
    
    const mailtoLink = `mailto:ajaysingh91400@gmail.com?subject=${subject}&body=${body}`;
    
    // Open email client
    window.open(mailtoLink);
    
    // Show success message
    showSuccessModal('Thank you for contacting us! Your email client should open with a pre-filled message. Please send the email to complete your inquiry.');
    
    // Reset form
    contactForm.reset();
}

/**
 * Handle application form submission
 */
function handleApplicationFormSubmit(e) {
    e.preventDefault();
    
    if (!validateApplicationForm()) {
        return;
    }
    
    const formData = new FormData(applicationForm);
    const formObject = {};
    
    formData.forEach((value, key) => {
        if (key !== 'resume') { // Skip file input for mailto
            formObject[key] = value;
        }
    });
    
    const position = positionTitle ? positionTitle.textContent : 'Unknown Position';
    
    // Create mailto link
    const subject = encodeURIComponent(`Job Application for ${position} - ${formObject.name}`);
    const body = encodeURIComponent(`
Position Applied For: ${position}
Name: ${formObject.name}
Email: ${formObject.email}
Phone: ${formObject.phone}
Experience: ${formObject.experience}

Cover Letter:
${formObject.coverLetter}

---
Sent from Nextec Consultant Services career portal
Note: Resume attachment needs to be added manually if provided.
    `);
    
    const mailtoLink = `mailto:ajaysingh91400@gmail.com?subject=${subject}&body=${body}`;
    
    // Open email client
    window.open(mailtoLink);
    
    // Show success message
    showSuccessModal(`Thank you for applying for the ${position} position! Your email client should open with a pre-filled message. Please send the email to complete your application.`);
    
    // Close modal and reset form
    closeApplicationForm();
    applicationForm.reset();
}

/**
 * Validate contact form
 */
function validateContactForm() {
    if (!contactForm) return false;
    
    const name = contactForm.querySelector('#name')?.value.trim();
    const email = contactForm.querySelector('#email')?.value.trim();
    const message = contactForm.querySelector('#message')?.value.trim();
    
    if (!name) {
        showErrorMessage('Please enter your name');
        return false;
    }
    
    if (!email || !isValidEmail(email)) {
        showErrorMessage('Please enter a valid email address');
        return false;
    }
    
    if (!message) {
        showErrorMessage('Please enter your message');
        return false;
    }
    
    return true;
}

/**
 * Validate application form
 */
function validateApplicationForm() {
    if (!applicationForm) return false;
    
    const name = applicationForm.querySelector('#app-name')?.value.trim();
    const email = applicationForm.querySelector('#app-email')?.value.trim();
    const phone = applicationForm.querySelector('#app-phone')?.value.trim();
    const experience = applicationForm.querySelector('#app-experience')?.value;
    const coverLetter = applicationForm.querySelector('#app-cover-letter')?.value.trim();
    
    if (!name) {
        showErrorMessage('Please enter your name');
        return false;
    }
    
    if (!email || !isValidEmail(email)) {
        showErrorMessage('Please enter a valid email address');
        return false;
    }
    
    if (!phone) {
        showErrorMessage('Please enter your phone number');
        return false;
    }
    
    if (!experience) {
        showErrorMessage('Please select your experience level');
        return false;
    }
    
    if (!coverLetter) {
        showErrorMessage('Please write a cover letter');
        return false;
    }
    
    return true;
}

/**
 * Check if email is valid
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Add form validation styling
 */
function addFormValidation() {
    const formInputs = document.querySelectorAll('.form-control');
    
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            clearFieldError(this);
        });
    });
}

/**
 * Validate individual form field
 */
function validateField(field) {
    const value = field.value.trim();
    const isRequired = field.hasAttribute('required');
    
    if (isRequired && !value) {
        showFieldError(field, 'This field is required');
        return false;
    }
    
    if (field.type === 'email' && value && !isValidEmail(value)) {
        showFieldError(field, 'Please enter a valid email address');
        return false;
    }
    
    clearFieldError(field);
    return true;
}

/**
 * Show field error
 */
function showFieldError(field, message) {
    field.classList.add('error');
    let errorElement = field.parentNode.querySelector('.field-error');
    
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'field-error';
        field.parentNode.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
    errorElement.style.color = '#dc3545';
    errorElement.style.fontSize = '12px';
    errorElement.style.marginTop = '5px';
}

/**
 * Clear field error
 */
function clearFieldError(field) {
    field.classList.remove('error');
    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
        errorElement.remove();
    }
}

/**
 * Show error message
 */
function showErrorMessage(message) {
    // Create temporary error notification
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-notification';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #dc3545;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(220, 53, 69, 0.3);
        z-index: 3000;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(errorDiv);
    
    // Remove after 3 seconds
    setTimeout(() => {
        errorDiv.style.animation = 'slideOut 0.3s ease-out forwards';
        setTimeout(() => {
            if (document.body.contains(errorDiv)) {
                document.body.removeChild(errorDiv);
            }
        }, 300);
    }, 3000);
}

/**
 * Initialize animations
 */
function initializeAnimations() {
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        .form-control.error {
            border-color: #dc3545;
            box-shadow: 0 0 0 3px rgba(220, 53, 69, 0.1);
        }
    `;
    document.head.appendChild(style);
}

/**
 * Initialize modal handlers
 */
function initializeModalHandlers() {
    // Close modal when clicking overlay
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal-overlay')) {
            closeAllModals();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });
}

/**
 * Show application form modal
 */
function showApplicationForm(position) {
    if (positionTitle) {
        positionTitle.textContent = position;
    }
    if (applicationModal) {
        applicationModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        
        // Focus first input
        setTimeout(() => {
            const firstInput = applicationForm?.querySelector('input');
            if (firstInput) firstInput.focus();
        }, 100);
    }
}

/**
 * Close application form modal
 */
function closeApplicationForm() {
    if (applicationModal) {
        applicationModal.classList.add('hidden');
        document.body.style.overflow = '';
    }
    if (applicationForm) {
        applicationForm.reset();
        
        // Clear any validation errors
        const errorElements = applicationForm.querySelectorAll('.field-error');
        errorElements.forEach(el => el.remove());
        
        const errorFields = applicationForm.querySelectorAll('.form-control.error');
        errorFields.forEach(field => field.classList.remove('error'));
    }
}

/**
 * Show success modal
 */
function showSuccessModal(message) {
    const successMessage = document.getElementById('success-message');
    if (successMessage) {
        successMessage.textContent = message;
    }
    
    if (successModal) {
        successModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
}

/**
 * Close success modal
 */
function closeSuccessModal() {
    if (successModal) {
        successModal.classList.add('hidden');
        document.body.style.overflow = '';
    }
}

/**
 * Close all modals
 */
function closeAllModals() {
    closeApplicationForm();
    closeSuccessModal();
}

/**
 * Handle browser back/forward navigation
 */
window.addEventListener('hashchange', function() {
    const hash = window.location.hash.substring(1) || 'home';
    showPage(hash);
    updateActiveNavLink(hash);
});

/**
 * Handle initial page load with hash
 */
window.addEventListener('load', function() {
    const hash = window.location.hash.substring(1) || 'home';
    if (hash !== 'home') {
        setTimeout(() => {
            navigateToPage(hash);
        }, 2200); // After loading screen
    }
});

/**
 * Add smooth hover effects to interactive elements
 */
document.addEventListener('DOMContentLoaded', function() {
    // Add ripple effect to buttons
    setTimeout(() => {
        const buttons = document.querySelectorAll('.btn');
        buttons.forEach(button => {
            button.addEventListener('click', createRippleEffect);
        });
    }, 100);
});

/**
 * Create ripple effect on button click
 */
function createRippleEffect(e) {
    const button = e.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
    `;
    
    // Add ripple animation if not exists
    if (!document.querySelector('#ripple-style')) {
        const style = document.createElement('style');
        style.id = 'ripple-style';
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(2);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);
    
    setTimeout(() => {
        if (button.contains(ripple)) {
            ripple.remove();
        }
    }, 600);
}

/**
 * Export functions for global access
 */
window.navigateToPage = navigateToPage;
window.showTestimonial = showTestimonial;
window.showApplicationForm = showApplicationForm;
window.closeApplicationForm = closeApplicationForm;
window.closeSuccessModal = closeSuccessModal;

// Console welcome message
console.log(`
🚀 Welcome to Nextec Consultant Services
💻 Technology consulting with excellence
📧 Contact: ajaysingh91400@gmail.com
📱 WhatsApp: +63 946 189 3950

Built with ❤️ using vanilla JavaScript, CSS3, and HTML5
`);