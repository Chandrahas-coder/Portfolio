// Custom Cursor Logic
const cursor = document.querySelector('.cursor');
let mouseX = -100;
let mouseY = -100;
let cursorX = -100;
let cursorY = -100;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateCursor() {
    let dx = mouseX - cursorX;
    let dy = mouseY - cursorY;
    cursorX += dx * 0.15;
    cursorY += dy * 0.15;

    cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;

    requestAnimationFrame(animateCursor);
}
animateCursor();

// Hover effect for links and buttons
const interactables = document.querySelectorAll('a, button, .image-wrapper');
interactables.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.width = '50px';
        cursor.style.height = '50px';
    });
    el.addEventListener('mouseleave', () => {
        cursor.style.width = '30px';
        cursor.style.height = '30px';
    });
});

// Scroll Animations using Intersection Observer
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Run once
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-up, .fade-in').forEach(element => {
    observer.observe(element);
});

// Split text into words for animation
const wordAnimTexts = document.querySelectorAll('.word-anim-text');
wordAnimTexts.forEach(textEl => {
    const words = textEl.innerText.split(' ');
    textEl.innerHTML = '';
    words.forEach((word, index) => {
        const span = document.createElement('span');
        span.innerText = word;
        span.style.transitionDelay = `${index * 0.04}s`;
        textEl.appendChild(span);
        textEl.appendChild(document.createTextNode(' '));
    });
    observer.observe(textEl);
});

// Page Transition Logic
const transitionOverlay = document.createElement('div');
transitionOverlay.classList.add('page-transition');
const transitionText = document.createElement('h1');
let pageTitle = document.title.split('-')[0].trim().toUpperCase();
if(pageTitle === "DOCUMENT" || pageTitle === "") pageTitle = "HOME";
transitionText.innerText = pageTitle;
transitionOverlay.appendChild(transitionText);
document.body.appendChild(transitionOverlay);

// Initial load animation (slide out)
setTimeout(() => {
    transitionOverlay.classList.add('slide-out');
}, 500);

// Link click animation (slide in)
const transitionLinks = document.querySelectorAll('a');
transitionLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const target = link.getAttribute('href');
        // Only trigger on internal HTML links that don't open in a new tab
        if (target && target.includes('.html') && link.target !== '_blank') {
            e.preventDefault();
            const pageName = link.innerText.toUpperCase() || 'LOADING';
            transitionText.innerText = pageName;
            
            // Prepare to slide in from bottom
            transitionOverlay.classList.remove('slide-out');
            transitionOverlay.style.transition = 'none'; 
            transitionOverlay.style.transform = 'translateY(100%)';
            
            // Trigger reflow
            void transitionOverlay.offsetWidth;
            
            // Animate to center
            transitionOverlay.style.transition = 'transform 0.8s cubic-bezier(0.85, 0, 0.15, 1)';
            transitionOverlay.style.transform = 'translateY(0)';
            
            setTimeout(() => {
                window.location.href = link.href;
            }, 800);
        }
    });
});

// Scroll-linked text reveal (Word by Word on scroll)
const scrollRevealTexts = document.querySelectorAll('.scroll-reveal-text');

scrollRevealTexts.forEach(textEl => {
    // Split into words
    const words = textEl.innerText.split(' ');
    textEl.innerHTML = '';
    words.forEach(word => {
        const span = document.createElement('span');
        span.innerText = word;
        textEl.appendChild(span);
        textEl.appendChild(document.createTextNode(' '));
    });
});

window.addEventListener('scroll', () => {
    const windowHeight = window.innerHeight;
    
    scrollRevealTexts.forEach(textEl => {
        const rect = textEl.getBoundingClientRect();
        
        // The animation starts when the top of the element is near the bottom of the screen
        // and ends when the element is near the top of the screen
        const start = windowHeight * 0.9;
        const end = windowHeight * 0.3;
        
        let progress = 0;
        
        if (rect.top > start) {
            progress = 0;
        } else if (rect.top < end) {
            progress = 1;
        } else {
            progress = (start - rect.top) / (start - end);
        }
        
        const spans = textEl.querySelectorAll('span');
        const totalSpans = spans.length;
        const activeCount = Math.floor(progress * totalSpans);
        
        spans.forEach((span, index) => {
            if (index < activeCount) {
                span.style.opacity = '1';
            } else {
                span.style.opacity = '0.2';
            }
        });
    });
});
// Trigger once on load to set initial state
setTimeout(() => {
    window.dispatchEvent(new Event('scroll'));
}, 100);
