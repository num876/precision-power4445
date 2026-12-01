import { isMobile, hapticFeedback } from './utils.js';
import { projects, renderProjects } from './projects.js';
import { stopScroll, startScroll } from './scroll.js';

export const initHeroSwitcher = () => {
    const tabs = document.querySelectorAll('.preview-tab');
    const img = document.querySelector('#hero-preview-img');
    const urlEl = document.querySelector('#hero-preview-url');
    const linkEl = document.querySelector('#hero-preview-link');
    const tagEl = document.querySelector('#hero-preview-tag');
    const titleEl = document.querySelector('#hero-preview-title');
    if (!tabs.length || !img) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const p = projects.find(item => item.id === tab.dataset.featuredId);
            if (!p) return;
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            img.src = p.image;
            img.alt = `${p.title} built by Numayr`;
            if (linkEl) {
                linkEl.href = p.link;
                linkEl.setAttribute('aria-label', `Explore ${p.title} live site`);
            }
            if (urlEl) {
                urlEl.href = p.link;
                urlEl.textContent = `${p.link.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')} \u2197`;
            }
            if (tagEl) tagEl.textContent = p.category.toUpperCase();
            if (titleEl) titleEl.textContent = `${p.title} \u2014 ${p.result}`;
            hapticFeedback(10);
        });
    });
};

export const initScrollProgress = () => {
    const bar = document.querySelector('.scroll-progress');
    if (!bar) return;

    let ticking = false;
    const update = () => {
        ticking = false;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        bar.style.transform = `scaleX(${pct})`;
    };

    window.addEventListener('scroll', () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
        }
    }, { passive: true });
    update();
};

export const initOxfordClock = () => {
    const targets = document.querySelectorAll('[data-oxford-clock]');
    if (!targets.length) return;

    const fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/London',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
    });

    const update = () => {
        const timeStr = fmt.format(new Date());
        targets.forEach(el => { el.textContent = timeStr; });
    };

    update();
    setInterval(update, 30000);
};

export const initNavigation = () => {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    let isScrolled = false;
    const checkScroll = () => {
        const threshold = isMobile() ? 20 : 50;
        const shouldBeScrolled = window.scrollY > threshold;
        if (shouldBeScrolled !== isScrolled) {
            isScrolled = shouldBeScrolled;
            navbar.classList.toggle('scrolled', isScrolled);
        }
    };

    window.addEventListener('scroll', checkScroll, { passive: true });
    checkScroll();

    // Mobile Menu
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', (e) => {
            e.preventDefault();
            const isOpen = mobileMenu.classList.contains('active');
            mobileMenu.classList.toggle('active', !isOpen);
            hamburger.classList.toggle('open', !isOpen);
            hamburger.setAttribute('aria-expanded', !isOpen);
            document.body.style.overflow = isOpen ? '' : 'hidden';
            isOpen ? startScroll() : stopScroll();
            hapticFeedback(isOpen ? 20 : [20, 10, 20]);
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const href = link.getAttribute('href');
                hapticFeedback(15);
                mobileMenu.classList.remove('active');
                hamburger.classList.remove('open');
                hamburger.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
                startScroll();
                
                const target = document.querySelector(href);
                if (target) {
                    setTimeout(() => {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 150);
                }
            });
        });
    }
};

export const initProjectFilters = () => {
    const filterBtns = document.querySelectorAll('.filter-pill');
    const viewBtns = document.querySelectorAll('.view-toggle-btn');
    if (!filterBtns.length && !viewBtns.length) return;

    let activeFilter = 'all';
    let activeView = 'grid';

    const update = () => {
        renderProjects(activeFilter, activeView);
    };

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeFilter = btn.dataset.filter || 'all';
            hapticFeedback(10);
            update();
        });
    });

    viewBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            viewBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeView = btn.dataset.view || 'grid';
            hapticFeedback(10);
            update();
        });
    });
};

export const initCopyEmail = () => {
    const copyBtns = document.querySelectorAll('[data-copy-email]');
    if (!copyBtns.length) return;

    copyBtns.forEach(btn => {
        btn.addEventListener('click', async () => {
            const email = btn.dataset.copyEmail;
            const label = btn.querySelector('.copy-label');
            try {
                await navigator.clipboard.writeText(email);
                if (label) {
                    const prev = label.textContent;
                    label.textContent = 'Copied to clipboard';
                    btn.classList.add('copied');
                    setTimeout(() => {
                        label.textContent = prev;
                        btn.classList.remove('copied');
                    }, 2200);
                }
                hapticFeedback(15);
            } catch {
                window.location.href = `mailto:${email}`;
            }
        });
    });
};

export const initModals = () => {
    const modal = document.querySelector('#project-modal');
    const modalContent = document.querySelector('.modal-content');
    const closeBtn = document.querySelector('.close-modal');

    if (!modal) return;

    window.openProjectModal = (projectId) => {
        const idx = projects.findIndex(p => p.id === projectId);
        if (idx === -1) return;
        const project = projects[idx];
        const prevProject = projects[(idx - 1 + projects.length) % projects.length];
        const nextProject = projects[(idx + 1) % projects.length];

        const modalBody = document.querySelector('.modal-body');
        modalBody.innerHTML = `
            <div class="modal-top-meta">
                <span class="modal-category" style="color: ${project.color};">${project.num} / ${project.category}</span>
                <span class="modal-year mono">${project.year} &bull; ${project.result}</span>
            </div>
            <h2 class="modal-title">${project.title}</h2>
            <p class="modal-lead">${project.description}</p>

            <div class="modal-preview-wrap">
                <img src="${project.image}" alt="${project.title} preview" class="modal-preview-img" loading="lazy">
            </div>

            <div class="modal-grid">
                <div class="modal-col">
                    <h4 class="modal-col-heading">The Brief</h4>
                    <p>${project.problem}</p>
                </div>
                <div class="modal-col">
                    <h4 class="modal-col-heading modal-col-heading-accent">What I Built</h4>
                    <p>${project.solution}</p>
                </div>
            </div>

            <div class="modal-dev-note">
                <span class="dev-note-label mono">Developer's Note</span>
                <p>"${project.devNote}"</p>
            </div>

            <div class="modal-deliverables">
                ${(project.deliverables || project.tags).map(d => `<span class="deliverable-tag">${d}</span>`).join('')}
            </div>

            <div class="modal-footer-actions">
                <div class="modal-nav-group">
                    <button type="button" class="btn btn-outline btn-sm modal-step-btn" data-jump-project="${prevProject.id}">&larr; ${prevProject.title.split(' ')[0]}</button>
                    <button type="button" class="btn btn-outline btn-sm modal-step-btn" data-jump-project="${nextProject.id}">${nextProject.title.split(' ')[0]} &rarr;</button>
                </div>
                <a href="${project.link}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Visit Live Site &nearr;</a>
            </div>
        `;

        modalBody.querySelectorAll('[data-jump-project]').forEach(btn => {
            btn.addEventListener('click', () => {
                hapticFeedback(10);
                if (modalContent) modalContent.scrollTop = 0;
                window.openProjectModal(btn.dataset.jumpProject);
            });
        });

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        stopScroll();
    };

    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        startScroll();
    };

    closeBtn?.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    if (modalContent) {
        let touchStartY = 0;
        
        modalContent.addEventListener('touchstart', (e) => {
            touchStartY = e.touches[0].clientY;
        }, { passive: true });

        modalContent.addEventListener('touchend', (e) => {
            const touchEndY = e.changedTouches[0].clientY;
            const swipeDistance = touchEndY - touchStartY;
            if (swipeDistance > 80 && modalContent.scrollTop <= 5) {
                closeModal();
            }
        }, { passive: true });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
    });
};

export const initFAQAccordion = () => {
    const faqItems = document.querySelectorAll('.faq-item');
    if (!faqItems.length) return;

    faqItems.forEach(item => {
        const trigger = item.querySelector('.faq-trigger');
        if (!trigger) return;

        trigger.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
                }
            });

            item.classList.toggle('active', !isActive);
            trigger.setAttribute('aria-expanded', !isActive);
            hapticFeedback(15);
        });
    });
};
