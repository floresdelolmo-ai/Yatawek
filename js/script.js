(function () {
    const STORAGE_THEME = 'yatawek_theme';
    const STORAGE_LANG = 'yatawek_lang';
    const STORAGE_SOUND = 'yatawek_sound';
    const KEY_AUDIO_URL = 'assets/audio/key.mp3';

    let currentLang = localStorage.getItem(STORAGE_LANG) || 'es';
    let currentTheme = localStorage.getItem(STORAGE_THEME) || 'dark';
    let soundEnabled = localStorage.getItem(STORAGE_SOUND) !== 'off';
    let audioCtx = null;
    let keyRawBytes = null;
    let keyAudioBuffer = null;
    let keyDecoding = false;
    let activeProjectId = null;

    // ==========================================================
    // AUDIO REAL DE TECLA MECÁNICA (assets/audio/key.mp3)
    // ==========================================================
    function preloadKeyAudio() {
        fetch(KEY_AUDIO_URL)
            .then(r => (r.ok ? r.arrayBuffer() : null))
            .then(buf => { keyRawBytes = buf; })
            .catch(() => {});
    }

    function ensureAudioCtx() {
        if (!soundEnabled) return null;
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        if (!audioCtx) audioCtx = new Ctx();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        return audioCtx;
    }

    function decodeKeyBuffer(ctx) {
        if (!ctx || !keyRawBytes || keyAudioBuffer || keyDecoding) return;
        keyDecoding = true;
        ctx.decodeAudioData(keyRawBytes.slice(0))
            .then(decoded => { keyAudioBuffer = decoded; })
            .catch(() => {})
            .finally(() => { keyDecoding = false; });
    }

    function playRealKey(volume = 0.9, rateBase = 1.0) {
        if (!soundEnabled) return;
        try {
            const rate = rateBase * (0.96 + Math.random() * 0.08);
            const ctx = ensureAudioCtx();
            if (ctx) {
                if (keyAudioBuffer) {
                    const src = ctx.createBufferSource();
                    const gain = ctx.createGain();
                    src.buffer = keyAudioBuffer;
                    src.playbackRate.value = rate;
                    gain.gain.value = volume;
                    src.connect(gain).connect(ctx.destination);
                    src.start(0);
                    return;
                }
                decodeKeyBuffer(ctx);
            }
            const audio = new Audio(KEY_AUDIO_URL);
            audio.volume = Math.min(1, volume);
            audio.playbackRate = rate;
            audio.play().catch(() => {});
        } catch (_) {}
    }

    function playKeySound(type = 'down') {
        if (type === 'down') {
            playRealKey(0.95, 1.0);
        }
    }

    function playSoftTap() {
        playRealKey(0.35, 1.08);
    }

    window.YatawekAudio = { playKeySound, playSoft: playSoftTap };

    function wireMechanicalKey(el, onTrigger) {
        if (!el) return;
        const release = () => {
            if (el.classList.contains('is-pressed')) {
                el.classList.remove('is-pressed');
                playKeySound('up');
            }
        };

        el.addEventListener('pointerdown', () => {
            el.classList.add('is-pressed');
            playKeySound('down');
        });
        window.addEventListener('pointerup', release);
        el.addEventListener('pointercancel', release);

        el.addEventListener('keydown', e => {
            if ((e.key === 'Enter' || e.key === ' ') && !el.classList.contains('is-pressed')) {
                el.classList.add('is-pressed');
                playKeySound('down');
            }
        });
        el.addEventListener('keyup', e => {
            if (e.key === 'Enter' || e.key === ' ') release();
        });

        el.addEventListener('click', () => {
            if (typeof onTrigger === 'function') onTrigger();
        });
    }

    // ==========================================================
    // UTILIDADES I18N / FORMATO / TEMA / SONIDO
    // ==========================================================
    function getDict(lang) {
        return window.YATAWEK_I18N[lang] || window.YATAWEK_I18N.es;
    }

    function lookup(obj, path) {
        return path.split('.').reduce((acc, part) => (acc ? acc[part] : undefined), obj);
    }

    function esc(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function formatInline(str) {
        return esc(str)
            .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
            .replace(/\*([^*]+)\*/g, '<em>$1</em>');
    }

    function applyTheme(theme) {
        currentTheme = theme === 'light' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', currentTheme);
        localStorage.setItem(STORAGE_THEME, currentTheme);
        const btn = document.getElementById('themeToggle');
        if (btn) btn.textContent = currentTheme === 'dark' ? '☀' : '☾';
    }

    function applySoundBtn() {
        const btn = document.getElementById('soundToggle');
        if (!btn) return;
        btn.textContent = soundEnabled ? '[SND: ON]' : '[SND: OFF]';
        btn.classList.toggle('is-muted', !soundEnabled);
    }

    function applyTranslations() {
        const dict = getDict(currentLang);
        document.documentElement.lang = currentLang;

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const val = lookup(dict, el.dataset.i18n);
            if (val !== undefined) el.textContent = val;
        });

        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            const val = lookup(dict, el.dataset.i18nHtml);
            if (val !== undefined) el.innerHTML = val;
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const val = lookup(dict, el.dataset.i18nPlaceholder);
            if (val !== undefined) el.setAttribute('placeholder', val);
        });

        const langBtn = document.getElementById('langToggle');
        if (langBtn) langBtn.textContent = `[${currentLang.toUpperCase()}]`;

        renderProjectsGrid();
        renderCertifications();
        if (activeProjectId) {
            const proj = window.YATAWEK_PROJECTS.find(p => p.id === activeProjectId);
            if (proj) {
                renderCaseStudy(proj, { preserveDemoState: true });
            }
        }
        window.SopCopilotDemo?.updateLang(currentLang);
    }

    // ==========================================================
    // RENDER DE CERTIFICACIONES, TARJETAS Y CASOS DE ESTUDIO
    // ==========================================================
    function certCardHtml(c) {
        return `
            <a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer" class="cert-card" title="${esc(c.fullName || c.name)}">
                <div class="cert-badge-wrap">
                    <img src="${esc(c.img)}" alt="${esc(c.code)} ${esc(c.name)}" loading="lazy">
                </div>
                <span class="cert-code">[${esc(c.code)}]</span>
                <span class="cert-name">${esc(c.name)}</span>
            </a>
        `;
    }

    function renderCertifications() {
        const container = document.getElementById('certsGrid');
        const data = window.YATAWEK_CERTIFICATIONS;
        if (!container || !data) return;

        container.innerHTML = `
            <div class="certs-row-main">
                ${data.core.map(certCardHtml).join('')}
            </div>
            <div class="certs-row-fund">
                ${data.fundamentals.map(certCardHtml).join('')}
            </div>
        `;
    }

    function renderProjectsGrid() {
        const grid = document.getElementById('projectsGrid');
        if (!grid) return;
        const tp = getDict(currentLang).projects;

        grid.innerHTML = window.YATAWEK_PROJECTS.map(p => {
            const isInteractive = p.demoType === 'interactive';
            const cardCls = p.featured ? 'project-card is-featured' : 'project-card';
            const topBadge = isInteractive
                ? `<a href="#${esc(p.id)}/demo" class="badge badge-emerald badge-link">▶ ${esc(tp.featured)}</a>`
                : `<a href="${esc(p.videoUrl)}" target="_blank" rel="noopener noreferrer" class="badge badge-link">▶ ${esc(tp.videoBadge)}</a>`;

            const repoBtn = p.repoReady
                ? `<a href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn-brutal btn-secondary btn-sm">${esc(tp.code)}</a>`
                : `<span class="btn-brutal btn-secondary btn-sm btn-disabled" title="${esc(tp.repoSoonMsg)}">${esc(tp.repoSoon)}</span>`;

            const ctaLabel = tp.viewCase;

            const logosHtml = (p.logos && p.logos.length)
                ? `<div class="tech-stack-icons">${p.logos.map(l => {
                    const cls = [
                        l.invertDark ? 'icon-invert-dark' : '',
                        l.invertLight ? 'icon-invert-light' : ''
                    ].filter(Boolean).join(' ');
                    return `
                    <div class="tech-tooltip" title="${esc(l.title)}">
                        <img src="${esc(l.src)}" alt="${esc(l.alt)}" class="${cls}">
                    </div>`;
                }).join('')}</div>`
                : '';

            return `
                <article class="${cardCls}">
                    <div class="card-topbar">
                        <span class="card-date">${esc(p.date[currentLang])} · ${esc(p.category[currentLang])}</span>
                        ${topBadge}
                    </div>
                    <h3 class="card-title">${esc(p.title[currentLang])}</h3>
                    <p class="card-impact">${formatInline(p.impact[currentLang])}</p>
                    <div class="badge-list">
                        ${p.badges.map(b => `<span class="badge">[${esc(b)}]</span>`).join('')}
                    </div>
                    <div class="card-actions">
                        <a href="#${esc(p.id)}" class="btn-brutal btn-primary btn-sm">${esc(ctaLabel)}</a>
                        ${repoBtn}
                    </div>
                    ${logosHtml}
                </article>`;
        }).join('');
    }

    function renderCaseStudy(project, opts = {}) {
        const mount = document.getElementById('caseStudyContent');
        if (!mount) return;
        const tc = getDict(currentLang).case;
        const tp = getDict(currentLang).projects;

        const existingDemoEl = opts.preserveDemoState ? mount.querySelector('#sopDemoMount') : null;

        const repoAction = project.repoReady
            ? `<a href="${esc(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn-brutal btn-secondary">${esc(tc.openRepo)}</a>`
            : `<span class="btn-brutal btn-secondary btn-disabled" title="${esc(tp.repoSoonMsg)}">${esc(tc.repoPending)}</span>`;

        const videoActionInteractive = project.videoUrl
            ? `<a href="${esc(project.videoUrl)}" target="_blank" rel="noopener noreferrer" class="btn-brutal btn-primary">${esc(tc.openVideoReal || tc.openVideo)}</a>`
            : '';

        const demoBlock = project.demoType === 'interactive'
            ? `<div id="sopDemoMount"></div><div class="case-repo-row">${videoActionInteractive}${repoAction}</div>`
            : `<div class="case-repo-row">
                   <a href="${esc(project.videoUrl)}" target="_blank" rel="noopener noreferrer" class="btn-brutal btn-primary">${esc(tc.openVideo)}</a>
                   ${repoAction}
               </div>`;

        mount.innerHTML = `
            <article class="panel case-header-panel">
                <div class="case-meta-row">
                    <span class="badge badge-emerald">${esc(project.date[currentLang])}</span>
                    <span class="badge badge-accent">${esc(project.category[currentLang])}</span>
                </div>
                <h1 class="case-title">${esc(project.title[currentLang])}</h1>
                <p class="case-impact">${formatInline(project.impact[currentLang])}</p>
                <div class="badge-list">
                    ${project.badges.map(b => `<span class="badge">[${esc(b)}]</span>`).join('')}
                </div>
            </article>

            <div class="case-sections">
                <article class="panel">
                    <div class="panel-header">${esc(tc.secProblem)}</div>
                    <p class="case-text">${formatInline(project.problem[currentLang])}</p>
                </article>

                <article class="panel">
                    <div class="panel-header">${esc(tc.secArch)}</div>
                    <pre class="arch-diagram">${esc(project.architecture)}</pre>
                </article>

                <article class="panel">
                    <div class="panel-header">${esc(tc.secDecisions)}</div>
                    <ul class="decision-list">
                        ${project.decisions[currentLang].map(d => `<li>${formatInline(d)}</li>`).join('')}
                    </ul>
                </article>

                <article class="panel" id="caseDemoSection">
                    <div class="panel-header">${esc(tc.secDemoRepo)}</div>
                    ${demoBlock}
                </article>
            </div>
        `;

        if (project.demoType === 'interactive') {
            const newDemoSlot = mount.querySelector('#sopDemoMount');
            if (existingDemoEl && newDemoSlot) {
                newDemoSlot.replaceWith(existingDemoEl);
                window.SopCopilotDemo?.updateLang(currentLang);
            } else if (newDemoSlot) {
                window.SopCopilotDemo?.mount(newDemoSlot, currentLang);
            }
        }
    }

    // ==========================================================
    // ROUTING Y EVENTOS
    // ==========================================================
    function showView(viewId) {
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        const target = document.getElementById(viewId);
        if (target) target.classList.add('active');

        const navKey = viewId === 'case-study' ? 'home' : viewId;
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active', link.dataset.section === navKey);
        });

        closeMobileMenu();
    }

    function handleRoute() {
        const rawHash = (window.location.hash || '#home').replace(/^#/, '');
        const isDemoJump = rawHash.endsWith('/demo');
        const projectId = isDemoJump ? rawHash.replace(/\/demo$/, '') : rawHash;
        const project = window.YATAWEK_PROJECTS.find(p => p.id === projectId);

        if (project) {
            activeProjectId = project.id;
            renderCaseStudy(project, { preserveDemoState: false });
            showView('case-study');
            if (isDemoJump) {
                setTimeout(() => {
                    document.getElementById('caseDemoSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 80);
            } else {
                window.scrollTo({ top: 0, behavior: 'auto' });
            }
            return;
        }

        activeProjectId = null;
        if (rawHash === 'whoami') {
            showView('whoami');
            window.scrollTo({ top: 0, behavior: 'auto' });
        } else if (rawHash === 'contacto') {
            showView('contacto');
            window.scrollTo({ top: 0, behavior: 'auto' });
        } else if (rawHash === 'projects') {
            showView('home');
            setTimeout(() => {
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 60);
        } else {
            showView('home');
            window.scrollTo({ top: 0, behavior: 'auto' });
        }
    }

    function closeMobileMenu() {
        document.getElementById('mainNav')?.classList.remove('active');
        const hb = document.getElementById('hamburgerBtn');
        hb?.classList.remove('active');
        hb?.setAttribute('aria-expanded', 'false');
    }

    document.addEventListener('DOMContentLoaded', () => {
        preloadKeyAudio();
        applyTheme(currentTheme);
        applySoundBtn();
        applyTranslations();
        handleRoute();

        window.addEventListener('hashchange', handleRoute);

        wireMechanicalKey(document.getElementById('headerKeyBtn'), () => {
            if (window.location.hash === '#home' || !window.location.hash) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                window.location.hash = 'home';
            }
        });

        wireMechanicalKey(document.getElementById('heroKeyBtn'));

        document.getElementById('langToggle')?.addEventListener('click', () => {
            currentLang = currentLang === 'es' ? 'en' : 'es';
            localStorage.setItem(STORAGE_LANG, currentLang);
            playSoftTap();
            applyTranslations();
        });

        document.getElementById('soundToggle')?.addEventListener('click', () => {
            soundEnabled = !soundEnabled;
            localStorage.setItem(STORAGE_SOUND, soundEnabled ? 'on' : 'off');
            applySoundBtn();
            if (soundEnabled) playSoftTap();
        });

        document.getElementById('themeToggle')?.addEventListener('click', () => {
            applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
            playSoftTap();
        });

        const hb = document.getElementById('hamburgerBtn');
        hb?.addEventListener('click', () => {
            const nav = document.getElementById('mainNav');
            const open = nav.classList.toggle('active');
            hb.classList.toggle('active', open);
            hb.setAttribute('aria-expanded', String(open));
        });

        const copyLinkBtn = document.getElementById('copyLinkBtn');
        copyLinkBtn?.addEventListener('click', async () => {
            const tc = getDict(currentLang).case;
            try {
                await navigator.clipboard.writeText(window.location.href);
                copyLinkBtn.textContent = tc.copied;
                playSoftTap();
                setTimeout(() => { copyLinkBtn.textContent = tc.copyLink; }, 1600);
            } catch (_) {
                window.prompt('URL:', window.location.href);
            }
        });

        const copyEmailBtn = document.getElementById('copyEmailBtn');
        copyEmailBtn?.addEventListener('click', async () => {
            const tc = getDict(currentLang).contact;
            try {
                await navigator.clipboard.writeText('jfloresdelolmo@gmail.com');
                copyEmailBtn.textContent = tc.copied;
                playSoftTap();
                setTimeout(() => { copyEmailBtn.textContent = tc.copy; }, 1500);
            } catch (_) {}
        });

        const form = document.getElementById('contactForm');
        const statusEl = document.getElementById('formStatus');
        const submitBtn = document.getElementById('contactSubmitBtn');

        form?.addEventListener('submit', async e => {
            e.preventDefault();
            const tc = getDict(currentLang).contact;
            submitBtn.disabled = true;
            submitBtn.textContent = tc.sending;
            statusEl.className = 'form-status';
            statusEl.textContent = '';

            try {
                const res = await fetch(form.action, {
                    method: 'POST',
                    body: new FormData(form),
                    headers: { Accept: 'application/json' }
                });
                if (res.ok) {
                    statusEl.textContent = tc.ok;
                    statusEl.classList.add('is-ok');
                    form.reset();
                } else {
                    statusEl.textContent = tc.err;
                    statusEl.classList.add('is-err');
                }
            } catch (_) {
                statusEl.textContent = tc.netErr;
                statusEl.classList.add('is-err');
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = tc.send;
            }
        });
    });
})();