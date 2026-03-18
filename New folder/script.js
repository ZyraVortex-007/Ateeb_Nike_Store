// Custom Cursor
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

// Only enable custom cursor if not on touch device
if (window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, {duration: 500, fill: "forwards"});
    });

    // Cursor hover effects
    const hoverElements = document.querySelectorAll('a, button, .product-card, input');
    
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.style.width = '60px';
            cursorOutline.style.height = '60px';
            cursorOutline.style.borderColor = 'rgba(255,255,255,1)';
            cursorOutline.style.background = 'rgba(255,255,255,0.1)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursorOutline.style.width = '40px';
            cursorOutline.style.height = '40px';
            cursorOutline.style.borderColor = 'rgba(255, 255, 255, 0.5)';
            cursorOutline.style.background = 'transparent';
        });
    });
}

// Global ambient glow follows cursor loosely
const mainGlow = document.querySelector('.main-glow');
window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;
    
    // Move glow with delay
    setTimeout(() => {
        mainGlow.style.left = `${posX - 300}px`;
        mainGlow.style.top = `${posY - 300}px`;
    }, 150);
});

// 3D Tilt Effect for cards
const tiltCards = document.querySelectorAll('.tilt-card, .hero-card');

tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const tiltX = (y - centerY) / 20;
        const tiltY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
    });
});

// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Hero Animation
const heroTimeline = gsap.timeline();

heroTimeline.from('.hero-content h1', {
    y: 100,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power4.out"
})
.from('.hero-desc', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out"
}, "-=0.5")
.from('.hero-buttons', {
    y: 20,
    opacity: 0,
    duration: 0.5,
    ease: "power2.out"
}, "-=0.3")
.from('.hero-card', {
    x: 100,
    opacity: 0,
    rotation: 15,
    duration: 1.5,
    ease: "elastic.out(1, 0.7)"
}, "-=1.2");

// Scroll Animations for Sections
gsap.utils.toArray('section').forEach(section => {
    if (section.id !== 'home') {
        gsap.from(section, {
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });
    }
});

// Stagger Product Cards
gsap.from('.product-card', {
    scrollTrigger: {
        trigger: '.products-grid',
        start: "top 75%",
    },
    y: 100,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: "power3.out"
});

// Active Link highlighting based on scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });

    // Navbar shrink on scroll
    const nav = document.querySelector('.glass-nav');
    if (window.scrollY > 50) {
        nav.style.padding = "10px 0";
    } else {
        nav.style.padding = "0";
    }
});

// Skin Filter Logic
const filterTabs = document.querySelectorAll('.filter-tab');
const productCards = document.querySelectorAll('.product-card');

const skinColors = {
    all: 'rgba(255,255,255,0.1)',
    lotus: 'rgba(45, 212, 191, 0.1)',
    lore: 'rgba(251, 191, 36, 0.1)',
    howl: 'rgba(239, 68, 68, 0.1)',
    print: 'rgba(255, 255, 255, 0.1)'
};

filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Remove active class from all tabs
        filterTabs.forEach(t => t.classList.remove('active'));
        
        // Add active class to clicked tab
        tab.classList.add('active');
        
        const targetSkin = tab.getAttribute('data-skin');
        
        // Change ambient glow color based on selected tab
        mainGlow.style.background = `radial-gradient(circle, ${skinColors[targetSkin]} 0%, transparent 70%)`;
        
        // Filter cards with animation
        productCards.forEach(card => {
            if (targetSkin === 'all' || card.getAttribute('data-category') === targetSkin) {
                gsap.to(card, {
                    scale: 1,
                    opacity: 1,
                    display: 'flex',
                    duration: 0.4,
                    ease: "power2.out"
                });
            } else {
                gsap.to(card, {
                    scale: 0.9,
                    opacity: 0,
                    display: 'none',
                    duration: 0.3,
                    ease: "power2.in"
                });
            }
        });
    });
});

// Smooth scrolling for Anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
