// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initScrollAnimations();
    initContactForm();
    initTypingEffect();
    initSmoothScrolling();
    initNavbarScroll();
});

// Navigation functionality
function initNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Navbar scroll effect
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
    });
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Add fade-in class to elements
    const animatedElements = document.querySelectorAll('.about-content, .timeline-item, .skill-category, .project-card, .contact-content');
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    // Animate stats on scroll
    const stats = document.querySelectorAll('.stat h3');
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => {
        statsObserver.observe(stat);
    });
}

// Counter animation for stats
function animateCounter(element) {
    const target = parseInt(element.textContent);
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + '+';
    }, 16);
}

// Typing effect for hero title
function initTypingEffect() {
    const titleElement = document.querySelector('.hero-title');
    const originalText = titleElement.innerHTML;
    const text = "Hi, I'm Renascence Dey";
    
    titleElement.innerHTML = '';
    let i = 0;
    
    function typeWriter() {
        if (i < text.length) {
            if (text.charAt(i) === 'R' && i > 0) {
                titleElement.innerHTML = text.substring(0, i) + '<span class="highlight">' + text.charAt(i);
            } else if (text.charAt(i) === 'y' && i === text.length - 1) {
                titleElement.innerHTML = text.substring(0, i) + text.charAt(i) + '</span>';
            } else {
                titleElement.innerHTML = text.substring(0, i + 1);
            }
            i++;
            setTimeout(typeWriter, 100);
        }
    }
    
    // Start typing effect after a short delay
    setTimeout(typeWriter, 500);
}

// Contact form functionality
function initContactForm() {
    const form = document.querySelector('.contact-form form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(form);
            const name = form.querySelector('input[type="text"]').value;
            const email = form.querySelector('input[type="email"]').value;
            const subject = form.querySelectorAll('input[type="text"]')[1].value;
            const message = form.querySelector('textarea').value;
            
            // Basic validation
            if (!name || !email || !subject || !message) {
                showNotification('Please fill in all fields', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            // Simulate form submission
            showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
            form.reset();
        });
    }
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
    `;
    
    // Add to document
    document.body.appendChild(notification);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Add CSS for notifications
const notificationStyles = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        line-height: 1;
    }
    
    .notification-close:hover {
        opacity: 0.8;
    }
`;

// Inject notification styles
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

// Skill items hover effect
document.addEventListener('DOMContentLoaded', function() {
    const skillItems = document.querySelectorAll('.skill-item');
    
    skillItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});

// Project cards hover effect
document.addEventListener('DOMContentLoaded', function() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Active navigation link highlighting
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add active link styles
const activeLinkStyles = `
    .nav-link.active {
        color: #3498db;
    }
    
    .nav-link.active::after {
        width: 100%;
    }
`;

const activeStyleSheet = document.createElement('style');
activeStyleSheet.textContent = activeLinkStyles;
document.head.appendChild(activeStyleSheet);

// Loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Add loading styles
const loadingStyles = `
    body {
        opacity: 0;
        transition: opacity 0.5s ease;
    }
    
    body.loaded {
        opacity: 1;
    }
`;

const loadingStyleSheet = document.createElement('style');
loadingStyleSheet.textContent = loadingStyles;
document.head.appendChild(loadingStyleSheet);

// Console welcome message
console.log(`
    🚀 Welcome to Renascence Dey's Portfolio!
    
    👨‍💻 B.Tech CSE(AIML) Student
    🏫 JIS College of Engineering
    💻 Passionate about AI & ML
    
    Thanks for checking out my portfolio! 
    Feel free to explore and get in touch.
`);

// Easter egg - Konami code
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.keyCode);
    
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        showNotification('🎉 Konami Code activated! You found the easter egg!', 'success');
        document.body.style.animation = 'rainbow 2s linear infinite';
        
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
        
        konamiCode = [];
    }
});

// Add rainbow animation
const rainbowStyles = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;

const rainbowStyleSheet = document.createElement('style');
rainbowStyleSheet.textContent = rainbowStyles;
document.head.appendChild(rainbowStyleSheet);

// Edit Profile Functionality
function openEditModal() {
    const modal = document.getElementById('editProfileModal');
    modal.classList.add('show');
    
    // Load current values
    document.getElementById('edit-name').value = document.getElementById('profile-name').textContent;
    document.getElementById('edit-degree').value = document.getElementById('profile-degree').textContent;
    document.getElementById('edit-college').value = document.getElementById('profile-college').textContent;
    
    // Initialize photo preview
    const previewImg = document.getElementById('photo-preview-img');
    const placeholder = document.getElementById('photo-preview-placeholder');
    const currentPhoto = document.querySelector('.profile-photo');
    
    if (previewImg && placeholder) {
        if (currentPhoto && currentPhoto.src && !currentPhoto.src.includes('data:')) {
            previewImg.src = currentPhoto.src;
            previewImg.classList.add('show');
            placeholder.style.display = 'none';
        } else {
            previewImg.classList.remove('show');
            placeholder.style.display = 'flex';
        }
    }
    
    // Reset file input and variables
    const fileInput = document.getElementById('edit-photo-file');
    const urlInput = document.getElementById('edit-photo-url');
    if (fileInput) fileInput.value = '';
    if (urlInput) urlInput.value = '';
    selectedPhotoFile = null;
    selectedPhotoDataUrl = null;
}

function closeEditModal() {
    const modal = document.getElementById('editProfileModal');
    modal.classList.remove('show');
}

// Photo upload variables
let selectedPhotoFile = null;
let selectedPhotoDataUrl = null;

function openCamera() {
    const fileInput = document.getElementById('edit-photo-file');
    fileInput.setAttribute('capture', 'environment');
    fileInput.click();
}

function handlePhotoUpload(event) {
    const file = event.target.files[0];
    if (file) {
        selectedPhotoFile = file;
        if (!file.type.startsWith('image/')) {
            alert('Please select an image file.');
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            alert('Image size should be less than 5MB.');
            return;
        }
        const reader = new FileReader();
        reader.onload = function(e) {
            selectedPhotoDataUrl = e.target.result;
            const previewImg = document.getElementById('photo-preview-img');
            const placeholder = document.getElementById('photo-preview-placeholder');
            if (previewImg && placeholder) {
                previewImg.src = selectedPhotoDataUrl;
                previewImg.classList.add('show');
                placeholder.style.display = 'none';
            }
        };
        reader.readAsDataURL(file);
    }
}

function handlePhotoUrlChange() {
    const urlInput = document.getElementById('edit-photo-url');
    const url = urlInput ? urlInput.value.trim() : '';
    const previewImg = document.getElementById('photo-preview-img');
    const placeholder = document.getElementById('photo-preview-placeholder');
    
    if (url && previewImg && placeholder) {
        previewImg.src = url;
        previewImg.classList.add('show');
        placeholder.style.display = 'none';
        const fileInput = document.getElementById('edit-photo-file');
        if (fileInput) fileInput.value = '';
        selectedPhotoFile = null;
        selectedPhotoDataUrl = null;
        previewImg.onerror = function() {
            previewImg.classList.remove('show');
            placeholder.style.display = 'flex';
            alert('Failed to load image from URL.');
        };
    } else if (previewImg && placeholder) {
        const currentPhoto = document.querySelector('.profile-photo');
        if (currentPhoto && currentPhoto.src && !currentPhoto.src.includes('data:')) {
            previewImg.src = currentPhoto.src;
            previewImg.classList.add('show');
            placeholder.style.display = 'none';
        } else {
            previewImg.classList.remove('show');
            placeholder.style.display = 'flex';
        }
    }
}

// Handle form submission
document.addEventListener('DOMContentLoaded', function() {
    const editForm = document.getElementById('editProfileForm');
    if (editForm) {
        editForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('edit-name').value;
            const degree = document.getElementById('edit-degree').value;
            const college = document.getElementById('edit-college').value;
            const photoUrl = document.getElementById('edit-photo-url') ? document.getElementById('edit-photo-url').value.trim() : '';
            
            // Update profile info
            document.getElementById('profile-name').textContent = name;
            document.getElementById('profile-degree').textContent = degree;
            document.getElementById('profile-college').textContent = college;
            
            // Update profile picture - prioritize file upload, then URL
            const profilePhoto = document.querySelector('.profile-photo');
            if (profilePhoto) {
                if (selectedPhotoDataUrl) {
                    profilePhoto.src = selectedPhotoDataUrl;
                    localStorage.setItem('profilePhoto', selectedPhotoDataUrl);
                } else if (photoUrl !== '') {
                    profilePhoto.src = photoUrl;
                    profilePhoto.onerror = function() {
                        alert('Failed to load image. Please check the URL.');
                        this.src = 'profile.jpg';
                    };
                    localStorage.setItem('profilePhoto', photoUrl);
                }
            }
            
            // Save to localStorage
            localStorage.setItem('profileName', name);
            localStorage.setItem('profileDegree', degree);
            localStorage.setItem('profileCollege', college);
            
            // Close modal
            closeEditModal();
            
            // Show success message
            alert('Profile updated successfully!');
        });
    }
    
    // Load saved profile data on page load
    const savedName = localStorage.getItem('profileName');
    const savedDegree = localStorage.getItem('profileDegree');
    const savedCollege = localStorage.getItem('profileCollege');
    const savedPhoto = localStorage.getItem('profilePhoto');
    
    if (savedName) document.getElementById('profile-name').textContent = savedName;
    if (savedDegree) document.getElementById('profile-degree').textContent = savedDegree;
    if (savedCollege) document.getElementById('profile-college').textContent = savedCollege;
    if (savedPhoto) {
        const profilePhoto = document.querySelector('.profile-photo');
        if (profilePhoto) profilePhoto.src = savedPhoto;
    }
    
    // Close modal when clicking outside
    const modal = document.getElementById('editProfileModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeEditModal();
            }
        });
    }
    
    // Add event listeners for photo upload
    const fileInput = document.getElementById('edit-photo-file');
    const urlInput = document.getElementById('edit-photo-url');
    
    if (fileInput) {
        fileInput.addEventListener('change', handlePhotoUpload);
    }
    
    if (urlInput) {
        urlInput.addEventListener('input', handlePhotoUrlChange);
    }
});
