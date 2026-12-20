// Hero typing animation on page load
const heroTitle = document.getElementById('hero-title');
const typedName = document.getElementById('typed-name');
const typeCaret = document.querySelector('.type-caret');

if (heroTitle && typedName) {
    const fullText = heroTitle.dataset.text || 'CHANDRAHAS';
    let i = 0;
    const typeNext = () => {
        if (i <= fullText.length) {
            typedName.textContent = fullText.slice(0, i);
            i += 1;
            setTimeout(typeNext, 70);
        } else if (typeCaret) {
            setTimeout(() => typeCaret.classList.add('done'), 900);
        }
    };
    typeNext();
}

// Automatically compute sticky stack offset for ANY number of projects
function layoutProjectStack() {
    const cards = document.querySelectorAll('.proj-card');
    let topOffset = 64;
    cards.forEach((card, idx) => {
        card.style.setProperty('--stack-top', `${topOffset}px`);
        card.style.zIndex = String(idx + 1);
        const head = card.querySelector('.proj-head');
        const step = head ? Math.round(head.getBoundingClientRect().height + 28) : 90;
        topOffset += step;
    });
}
layoutProjectStack();
window.addEventListener('resize', layoutProjectStack, { passive: true });

// Scroll reveal + ABOUT ME outline-to-fill
const aboutTitle = document.querySelector('.stroke-fill');
const revealItems = document.querySelectorAll('.service-row, .hl-card, .contact-grid, .about-copy');

revealItems.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 4) * 60}ms`;
});

const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        if (entry.target === aboutTitle) {
            entry.target.classList.add('filled');
        } else {
            entry.target.classList.add('in');
        }
        io.unobserve(entry.target);
    });
}, { threshold: 0.25 });

if (aboutTitle) io.observe(aboutTitle);
revealItems.forEach((el) => io.observe(el));

// Scroll-driven motion: tile strip + individual About shapes + active nav
const navLinks = document.querySelectorAll('.nav a');
const sections = ['about', 'services', 'projects', 'contact'].map((id) => document.getElementById(id)).filter(Boolean);
const tileTrack = document.getElementById('tile-track');
const scrollStrip = document.getElementById('scroll-strip');
const aboutSec = document.getElementById('about');
const decos = document.querySelectorAll('.deco');

function onScroll() {
    const y = window.scrollY;

    // Active nav link
    let active = '';
    sections.forEach((s) => { if (s.offsetTop <= y + 220) active = s.id; });
    navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${active}`));

    // Horizontal on-scroll motion for picture strip below skills
    if (tileTrack && scrollStrip) {
        const rect = scrollStrip.getBoundingClientRect();
        const maxShift = Math.max(0, tileTrack.scrollWidth - scrollStrip.clientWidth);
        const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
        tileTrack.style.transform = `translateX(${(-progress * maxShift).toFixed(1)}px)`;
    }

    // Independent scroll parallax for each About 3D shape
    if (aboutSec && decos.length) {
        const delta = aboutSec.getBoundingClientRect().top;
        decos.forEach((d) => {
            const factor = Number(d.dataset.scroll || 0);
            d.style.setProperty('--sy', `${(delta * factor).toFixed(1)}px`);
        });
    }
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mouse parallax for hero avatar + individual About shapes
const avatar = document.querySelector('.hero-avatar');
if (window.matchMedia('(hover: hover)').matches) {
    window.addEventListener('pointermove', (e) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;

        if (avatar) {
            avatar.style.transform = `translate(${(nx * 14).toFixed(1)}px, ${(ny * 10).toFixed(1)}px)`;
        }
        decos.forEach((d) => {
            const sp = Number(d.dataset.speed || 22);
            d.style.setProperty('--px', `${(nx * sp).toFixed(1)}px`);
            d.style.setProperty('--py', `${(ny * sp * 0.8).toFixed(1)}px`);
        });
    }, { passive: true });
}

// Simple mailto contact form handler
const form = document.getElementById('contact-form');
const msg = document.getElementById('form-msg');

if (form && msg) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('cf-name').value.trim();
        const email = document.getElementById('cf-email').value.trim();
        const body = document.getElementById('cf-message').value.trim();

        if (!name || !email || !body) {
            msg.textContent = 'Please fill all fields.';
            msg.style.color = '#dc2626';
            return;
        }

        const subject = encodeURIComponent(`Inquiry from ${name}`);
        const text = encodeURIComponent(`Hi Chandrahas,\n\n${body}\n\n— ${name} (${email})`);
        window.location.href = `mailto:kch143602@gmail.com?subject=${subject}&body=${text}`;
        msg.textContent = 'Opening your email app ✓';
        msg.style.color = '#16a34a';
        form.reset();
    });
}
