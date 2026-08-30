/* ============================================
   YANG JIAHE - ACADEMIC PORTFOLIO
   JavaScript: Navigation and Interactions
   ============================================ */

// Smooth scroll behavior for navigation links
document.addEventListener('DOMContentLoaded', function() {
    setupNavigation();
    handleMissingImages();
});

// Setup navigation click handlers
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            // Get the target section
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                // Update active state
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');

                // Smooth scroll (native browser behavior via scroll-behavior: smooth in CSS)
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Set initial active link based on scroll position
    window.addEventListener('scroll', updateActiveNavLink);
}

// Update active navigation link based on scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
}

// Graceful handling of missing images
function handleMissingImages() {
    const images = document.querySelectorAll('img');

    images.forEach(img => {
        // Check if image fails to load
        img.addEventListener('error', function() {
            // Create a placeholder div
            const placeholder = document.createElement('div');
            placeholder.className = 'image-placeholder';
            placeholder.style.cssText = `
                width: 100%;
                height: 100%;
                background-color: #f5f5f5;
                border: 1px solid #e0e0e0;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 0.75rem;
                color: #999999;
                text-align: center;
                padding: 0.5rem;
                box-sizing: border-box;
            `;

            // Determine placeholder text based on image class
            let placeholderText = 'Image';
            if (this.classList.contains('profile-image')) {
                placeholderText = 'Profile Image';
            } else if (this.classList.contains('logo-image')) {
                placeholderText = 'Logo';
            } else if (this.classList.contains('hobby-image')) {
                placeholderText = 'Photo';
            }

            placeholder.textContent = placeholderText;

            // Get parent container and maintain aspect ratio
            const parent = this.parentElement;
            if (parent) {
                parent.appendChild(placeholder);
                this.style.display = 'none';
            }
        });
    });
}

// Subtle hover effects on interactive elements
document.addEventListener('DOMContentLoaded', function() {
    addHoverEffects();
});

function addHoverEffects() {
    // Subtle hover on hobby images
    const hobbyImages = document.querySelectorAll('.hobby-image');
    hobbyImages.forEach(img => {
        img.style.transition = 'opacity 0.3s ease';
        img.addEventListener('mouseenter', function() {
            this.style.opacity = '0.9';
        });
        img.addEventListener('mouseleave', function() {
            this.style.opacity = '1';
        });
    });

    // Subtle hover on profile image
    const profileImage = document.querySelector('.profile-image');
    if (profileImage) {
        profileImage.style.transition = 'opacity 0.3s ease';
        profileImage.addEventListener('mouseenter', function() {
            this.style.opacity = '0.95';
        });
        profileImage.addEventListener('mouseleave', function() {
            this.style.opacity = '1';
        });
    }
}
