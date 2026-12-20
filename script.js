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

// Active nav highlight on scroll
const navLinks = document.querySelectorAll('.nav a');
const sections = ['about', 'services', 'projects', 'contact'].map((id) => document.getElementById(id)).filter(Boolean);
window.addEventListener('scroll', () => {
    const y = window.scrollY + 220;
    let active = '';
    sections.forEach((s) => { if (s.offsetTop <= y) active = s.id; });
    navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${active}`));
}, { passive: true });

// Smooth mouse parallax for hero avatar + big About 3D shapes
const avatar = document.querySelector('.hero-avatar');
const decos = document.querySelectorAll('.deco');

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
