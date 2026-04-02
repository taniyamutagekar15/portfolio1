// --- Navbar Scroll Effect ---
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- Mobile Menu Toggle ---
const mobileBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
const mobileBtnIcon = document.querySelector('.mobile-menu-btn i');

mobileBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    if (navLinks.classList.contains('active')) {
        mobileBtnIcon.classList.remove('ph-list');
        mobileBtnIcon.classList.add('ph-x');
    } else {
        mobileBtnIcon.classList.remove('ph-x');
        mobileBtnIcon.classList.add('ph-list');
    }
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links li a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileBtnIcon.classList.remove('ph-x');
        mobileBtnIcon.classList.add('ph-list');
    });
});

// --- Active Link Switching on Scroll ---
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100;
        const sectionId = current.getAttribute('id');
        const navLink = document.querySelector(`.nav-links a[href*=${sectionId}]`);

        if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            if(navLink) navLink.classList.add('active');
        } else {
            if(navLink) navLink.classList.remove('active');
        }
    });
});

// --- Set Current Year in Footer ---
document.getElementById('year').textContent = new Date().getFullYear();

// --- Contact Form Submission Handling (Demo) ---
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Change button text temporarily
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = 'Message Sent Successfully! <i class="ph ph-check-circle"></i>';
        submitBtn.style.background = 'linear-gradient(135deg, #10b981, #047857)';
        
        // Reset form
        contactForm.reset();
        
        // Restore button after 3 seconds
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.style.background = '';
        }, 3000);
    });
}
