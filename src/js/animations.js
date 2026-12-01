import { isMobile, isHoverable } from './utils.js';

const REVEAL_TARGETS = [
    '.section-header',
    '.client-roster',
    '.services-sticky-col',
    '.service-row',
    '.process-item',
    '.about-image-wrapper',
    '.about-title',
    '.about-lead',
    '.about-bio',
    '.tools-strip',
    '.signature-row',
    '.work-controls',
    '.project-card',
    '.faq-item',
    '.contact-direct-card',
    '.contact-form-container',
].join(',');

/**
 * Deterministic, compositor-only scroll reveal for both desktop and mobile.
 * - Hero elements are never hidden (instant LCP / first paint).
 * - Batches layout reads once per rAF on scroll (zero layout thrash).
 * - Reveals any element on screen OR already scrolled past so fast flicks
 *   and anchor jumps (#contact, #projects) can never leave blank sections.
 * - Unbinds scroll/resize listeners automatically once all items are shown.
 */
export const initRevealAnimations = () => {
    document.querySelectorAll('.reveal, .reveal-child').forEach(el => el.classList.add('active'));

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const targets = [...document.querySelectorAll(REVEAL_TARGETS)]
        .filter(el => !el.closest('.hero'));

    const triggerInitial = window.innerHeight * 0.94;
    const pending = targets.filter(el => el.getBoundingClientRect().top > triggerInitial);
    if (!pending.length) return;

    pending.forEach(el => el.classList.add('fx-reveal'));

    const remaining = new Set(pending);
    let ticking = false;

    const check = () => {
        ticking = false;
        const trigger = window.innerHeight * 0.92;
        const due = [];

        // Read pass
        remaining.forEach(el => {
            const r = el.getBoundingClientRect();
            if (r.top < trigger) due.push([el, r.bottom <= 0]);
        });

        // Write pass
        let i = 0;
        due.forEach(([el, alreadyPast]) => {
            remaining.delete(el);
            if (alreadyPast) {
                el.classList.remove('fx-reveal');
                return;
            }
            const delay = Math.min(i++, 4) * 50;
            el.style.transitionDelay = `${delay}ms`;
            el.classList.add('fx-in');
            setTimeout(() => {
                el.style.transitionDelay = '';
                el.classList.remove('fx-reveal', 'fx-in');
            }, 480 + delay);
        });

        if (!remaining.size) {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        }
    };

    const onScroll = () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(check);
        }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();
};

export const initCustomCursor = () => {
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    if (!isHoverable || isMobile() || !cursorDot || !cursorOutline) return;

    let mouseX = -100;
    let mouseY = -100;
    let outlineX = -100;
    let outlineY = -100;
    let isHovered = false;
    let isRunning = false;

    const render = () => {
        if (!isRunning) return;
        outlineX += (mouseX - outlineX) * 0.22;
        outlineY += (mouseY - outlineY) * 0.22;

        cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
        cursorOutline.style.transform = `translate3d(${outlineX}px, ${outlineY}px, 0) translate(-50%, -50%) scale(${isHovered ? 1.45 : 1})`;

        if (Math.abs(mouseX - outlineX) < 0.15 && Math.abs(mouseY - outlineY) < 0.15) {
            isRunning = false;
            return;
        }
        requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!isRunning) {
            isRunning = true;
            requestAnimationFrame(render);
        }
    }, { passive: true });

    document.addEventListener('mouseover', (e) => {
        const hit = e.target.closest('a, button, .project-card, .project-row-item, .faq-trigger');
        isHovered = Boolean(hit);
        cursorOutline.style.background = isHovered ? 'rgba(224, 122, 56, 0.1)' : 'transparent';
    }, { passive: true });
};

// Keep legacy no-op exports if referenced elsewhere
export const initHeroEffects = () => {};
export const initTilts = () => {};
export const initHeroAnimations = () => {};
export const initMagneticButtons = () => {};
export const initMarqueePerformance = () => {};
