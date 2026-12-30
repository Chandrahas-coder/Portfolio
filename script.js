// Hero letter-by-letter kinetic reveal + cursor on page load
const heroTitle = document.getElementById('hero-title');
const typedName = document.getElementById('typed-name');
const typeCaret = document.querySelector('.type-caret');

if (heroTitle && typedName) {
    const fullText = heroTitle.dataset.text || 'CHANDRAHAS';
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
        typedName.textContent = fullText;
        if (typeCaret) typeCaret.classList.add('done');
    } else {
        typedName.innerHTML = Array.from(fullText).map((ch, idx) =>
            ch === ' '
                ? '<span class="hero-char space">&nbsp;</span>'
                : `<span class="hero-char" style="animation-delay:${idx * 55}ms">${ch}</span>`
        ).join('');
        if (typeCaret) {
            setTimeout(() => typeCaret.classList.add('done'), fullText.length * 55 + 950);
        }
    }
}

// ---- 3D MacBook Pro Projects Showcase ----
(() => {
    const stage = document.getElementById('mbp-stage');
    const rig = document.getElementById('mbp-rig');
    const kb = document.getElementById('mbp-kb');
    const viewport = document.getElementById('demo-panel');
    if (!rig || !viewport) return;

    // Build realistic 6-row chiclet keyboard
    if (kb) {
        const rows = [
            Array(14).fill(''),
            ['', '', '', '', '', '', '', '', '', '', '', '', '', 'w15'],
            ['w15', '', '', '', '', '', '', '', '', '', '', '', '', ''],
            ['w15', '', '', '', '', '', '', '', '', '', '', '', 'w2'],
            ['w2', '', '', '', '', '', '', '', '', '', '', 'w2'],
            ['', '', '', 'space', '', '', '', '']
        ];
        kb.innerHTML = rows.map(r => `<div class="kb-r">${r.map(c => `<span class="kb-k ${c}"></span>`).join('')}</div>`).join('');
    }

    // Live menu bar clock
    const clockEl = document.getElementById('mb-clock');
    const tickClock = () => {
        if (!clockEl) return;
        const d = new Date();
        clockEl.textContent = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    };
    tickClock();
    setInterval(tickClock, 30000);

    // Subtle 3D tilt following cursor over the MacBook stage
    if (stage && window.matchMedia('(hover: hover)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        stage.addEventListener('pointermove', (e) => {
            const r = stage.getBoundingClientRect();
            const nx = (e.clientX - r.left) / r.width - 0.5;
            const ny = (e.clientY - r.top) / r.height - 0.5;
            rig.style.setProperty('--ry', `${(nx * 6).toFixed(2)}deg`);
            rig.style.setProperty('--rx', `${(-ny * 3.8).toFixed(2)}deg`);
        });
        stage.addEventListener('pointerleave', () => {
            rig.style.setProperty('--ry', '0deg');
            rig.style.setProperty('--rx', '0deg');
        });
    }

    // Project metadata (exact live & GitHub URLs preserved)
    const PROJECTS = {
        fileley: {
            num: '01 / 05',
            app: 'FileLey',
            title: 'Fileley — Student Portal',
            url: 'https://fileley.vercel.app',
            github: 'https://github.com/Chandrahas-coder/fileley',
            desc: 'Built by Team HACK for students to search and download question banks, model papers, lab manuals, syllabi, and PYQs in one free portal (900+ users).'
        },
        handcrick: {
            num: '02 / 05',
            app: 'HandCrick',
            title: 'Handcrick — Video Hand Cricket',
            url: 'https://handcrick.vercel.app',
            github: 'https://github.com/Chandrahas-coder/HandCrick',
            desc: 'Play hand cricket over video. Create a room, pick wickets (1–3), share the code with a friend, and show 1–6 fingers to the camera while the game keeps score.'
        },
        tymtabler: {
            num: '03 / 05',
            app: 'TymTabler',
            title: 'TymTabler — Smart Timetable Generator',
            url: 'https://tymtabler.vercel.app',
            github: 'https://github.com/Chandrahas-coder/tymtabler',
            desc: 'Manage profiles, add subjects with faculty, weekly hours, type & color, generate a balanced Mon–Fri timetable automatically, and export to PNG, JPEG, or Excel.'
        },
        orderley: {
            num: '04 / 05',
            app: 'OrderLey',
            title: 'OrderLey — Movie Theatre Snacks',
            url: 'https://orderley.vercel.app',
            github: 'https://github.com/Chandrahas-coder/Theatreorder',
            desc: 'Fast seat-side food ordering for movie theatres during interval. Browse snacks, manage your cart, enter your seat number, and check out seamlessly.'
        },
        snapevaluator: {
            num: '05 / 05',
            app: 'SnapEvaluator',
            title: 'SnapEvaluator — Bulk Scan to Marksheet',
            url: 'https://snapevaluator.onrender.app',
            github: 'https://github.com/Chandrahas-coder/SnapEvaluator',
            desc: 'ML-powered evaluation pipeline: scan a stack of answer sheets or multi-page PDF to extract roll numbers and question-wise marks straight into a formatted marksheet.'
        }
    };

    const urlEl = document.getElementById('mbp-url');
    const ghEl = document.getElementById('mbp-github-link');
    const liveEl = document.getElementById('mbp-live-link');
    const appEl = document.getElementById('mb-active-app');
    const metaBadge = document.getElementById('meta-badge');
    const metaTitle = document.getElementById('meta-title');
    const metaDesc = document.getElementById('meta-desc');
    const metaGh = document.getElementById('meta-github');
    const metaLive = document.getElementById('meta-live');
    const framesWrap = document.getElementById('mbp-frames');
    const loaderEl = document.getElementById('mbp-loader');
    const loaderText = document.getElementById('mbp-loader-text');
    const reloadBtn = document.getElementById('mbp-reload');

    const loadedFrames = {};
    let currentKey = 'fileley';

    function setLoading(show, label) {
        if (!loaderEl) return;
        if (label && loaderText) loaderText.textContent = label;
        loaderEl.classList.toggle('hidden', !show);
    }

    function getOrCreateFrame(key, info) {
        if (loadedFrames[key]) return loadedFrames[key];
        const frame = document.createElement('iframe');
        frame.className = 'mbp-live-frame';
        frame.title = info.title;
        frame.src = info.url;
        frame.loading = 'eager';
        frame.allow = 'camera; microphone; clipboard-write; fullscreen; autoplay';
        frame.referrerPolicy = 'strict-origin-when-cross-origin';
        frame.dataset.loaded = 'false';

        frame.addEventListener('load', () => {
            frame.dataset.loaded = 'true';
            if (currentKey === key) setLoading(false);
        });

        framesWrap.appendChild(frame);
        loadedFrames[key] = frame;
        return frame;
    }

    const allTabs = document.querySelectorAll('.mbp-tab');
    const allPills = document.querySelectorAll('.idx-pill');

    function selectProject(key) {
        const info = PROJECTS[key];
        if (!info || !framesWrap) return;
        currentKey = key;

        allTabs.forEach(t => {
            const on = t.dataset.proj === key;
            t.classList.toggle('active', on);
            t.setAttribute('aria-selected', String(on));
        });
        allPills.forEach(p => p.classList.toggle('active', p.dataset.proj === key));

        if (urlEl) urlEl.textContent = info.url;
        if (ghEl) ghEl.href = info.github;
        if (liveEl) liveEl.href = info.url;
        if (appEl) appEl.textContent = info.app;
        if (metaBadge) metaBadge.textContent = info.num;
        if (metaTitle) {
            metaTitle.textContent = info.title;
            metaTitle.classList.remove('meta-swap');
            void metaTitle.offsetWidth;
            metaTitle.classList.add('meta-swap');
        }
        if (metaDesc) {
            metaDesc.textContent = info.desc;
            metaDesc.classList.remove('meta-swap');
            void metaDesc.offsetWidth;
            metaDesc.classList.add('meta-swap');
        }
        if (metaGh) metaGh.href = info.github;
        if (metaLive) metaLive.href = info.url;

        Object.values(loadedFrames).forEach(f => f.classList.remove('active'));
        const activeFrame = getOrCreateFrame(key, info);
        activeFrame.classList.add('active');

        if (activeFrame.dataset.loaded === 'true') {
            setLoading(false);
        } else {
            setLoading(true, `Loading ${info.app}…`);
            // Safety fade in case a slow/offline host hangs
            setTimeout(() => {
                if (currentKey === key) setLoading(false);
            }, 6000);
        }
    }

    if (reloadBtn) {
        reloadBtn.addEventListener('click', () => {
            const info = PROJECTS[currentKey];
            const frame = loadedFrames[currentKey];
            if (!frame || !info) return;
            reloadBtn.classList.add('spin');
            frame.dataset.loaded = 'false';
            setLoading(true, `Reloading ${info.app}…`);
            frame.src = info.url;
            setTimeout(() => reloadBtn.classList.remove('spin'), 450);
        });
    }

    allTabs.forEach(t => t.addEventListener('click', () => selectProject(t.dataset.proj)));
    allPills.forEach(p => p.addEventListener('click', () => selectProject(p.dataset.proj)));

    selectProject('fileley');
})();

// Word-by-word masked split reveal for major headings + ABOUT ME outline fill
function splitWords(el) {
    if (!el || el.dataset.splitDone) return;
    el.dataset.splitDone = 'true';
    let wordIdx = 0;
    const walk = (node) => {
        if (node.nodeType === Node.TEXT_NODE) {
            const parts = node.textContent.split(/(\s+)/);
            const frag = document.createDocumentFragment();
            parts.forEach((part) => {
                if (!part) return;
                if (/^\s+$/.test(part)) {
                    frag.appendChild(document.createTextNode(part));
                } else {
                    const outer = document.createElement('span');
                    outer.className = 'kw';
                    const inner = document.createElement('span');
                    inner.className = 'kw-i';
                    inner.style.transitionDelay = `${wordIdx * 65}ms`;
                    inner.textContent = part;
                    outer.appendChild(inner);
                    frag.appendChild(outer);
                    wordIdx += 1;
                }
            });
            node.replaceWith(frag);
        } else if (node.nodeType === Node.ELEMENT_NODE && node.tagName !== 'BR') {
            Array.from(node.childNodes).forEach(walk);
        }
    };
    Array.from(el.childNodes).forEach(walk);
    el.classList.add('split-reveal');
}

const aboutTitle = document.querySelector('.stroke-fill');
const splitTargets = document.querySelectorAll(
    '.skills .big-title, .mbp-title, .hl-title, .contact-left h2, .footer-name'
);
splitTargets.forEach(splitWords);

const revealItems = document.querySelectorAll(
    '.about-copy, .about .pill-grad, .skills-subtitle, .skill-tablet, .mbp-subtitle, .mbp-project-meta, .hl-card, .contact-email, .contact-form, .footer-cols'
);
revealItems.forEach((el, i) => {
    el.classList.add('reveal');
    if (el.classList.contains('hl-card')) {
        el.style.transitionDelay = `${(i % 6) * 65}ms`;
    } else if (el.classList.contains('skill-tablet')) {
        el.style.transitionDelay = `${(i % 7) * 45}ms`;
    }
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
}, { threshold: 0.2 });

if (aboutTitle) io.observe(aboutTitle);
splitTargets.forEach((el) => io.observe(el));
revealItems.forEach((el) => io.observe(el));

// Scroll-driven motion: tile strip + individual About shapes + active nav
const navLinks = document.querySelectorAll('.nav a');
const sections = ['about', 'skills', 'projects', 'contact'].map((id) => document.getElementById(id)).filter(Boolean);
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

// ---- Interactive Negative-Filter Circle Cursor (desktop fine pointers) ----
(() => {
    const cursor = document.getElementById('fx-cursor');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!cursor || !finePointer || reduceMotion) return;

    document.documentElement.classList.add('has-fx-cursor');

    let tx = -100;
    let ty = -100;
    let cx = -100;
    let cy = -100;
    let scale = 1;
    let targetScale = 1;
    let visible = false;

    const states = ['is-link', 'is-pill', 'is-media', 'is-heading', 'is-input'];
    const setState = (next) => {
        states.forEach((cls) => cursor.classList.toggle(cls, cls === next));
    };

    document.addEventListener('pointermove', (e) => {
        tx = e.clientX;
        ty = e.clientY;
        if (!visible) {
            cx = tx;
            cy = ty;
            visible = true;
            cursor.classList.add('is-visible');
        }

        // Hide over live embedded iframes so native cursor works seamlessly inside sites
        const inFrame = Boolean(e.target.closest('.mbp-iframe-viewport, iframe'));
        cursor.classList.toggle('is-hidden-frame', inFrame);
        if (inFrame) {
            setState('');
            return;
        }

        if (e.target.closest('input, textarea')) {
            setState('is-input');
        } else if (e.target.closest('.hero-title, .big-title, .hl-title, .contact-left h2, .footer-name')) {
            setState('is-heading');
        } else if (e.target.closest('.hero-avatar, .tile-marquee img')) {
            setState('is-media');
        } else if (e.target.closest('.skill-tablet, .hl-card, .g')) {
            setState('is-pill');
        } else if (e.target.closest('a, button, .mbp-tab, .idx-pill')) {
            setState('is-link');
        } else {
            setState('');
        }
    }, { passive: true });

    document.addEventListener('pointerdown', () => { targetScale = 0.78; });
    document.addEventListener('pointerup', () => { targetScale = 1; });

    document.addEventListener('pointerleave', () => {
        visible = false;
        cursor.classList.remove('is-visible');
    });

    const renderCursor = () => {
        cx += (tx - cx) * 0.22;
        cy += (ty - cy) * 0.22;
        scale += (targetScale - scale) * 0.25;
        cursor.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        requestAnimationFrame(renderCursor);
    };
    requestAnimationFrame(renderCursor);
})();
