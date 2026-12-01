/**
 * Built by Numayr - Main Entry Point
 * -----------------------------------
 */

import { initScroll } from './src/js/scroll.js';
import { renderProjects } from './src/js/projects.js';
import { 
    initNavigation, 
    initModals,
    initFAQAccordion,
    initOxfordClock,
    initProjectFilters,
    initCopyEmail,
    initHeroSwitcher,
    initScrollProgress
} from './src/js/ui.js';
import { 
    initRevealAnimations, 
    initCustomCursor, 
    initHeroEffects, 
    initTilts,
    initHeroAnimations,
    initMagneticButtons,
    initMarqueePerformance
} from './src/js/animations.js';
import { initContactForm } from './src/js/forms.js';

document.addEventListener('DOMContentLoaded', () => {
    // 1. Core behavior
    initScroll();
    
    // 2. Data management & rendering
    renderProjects();
    
    // 3. UI logic
    initScrollProgress();
    initOxfordClock();
    initHeroSwitcher();
    initNavigation();
    initProjectFilters();
    initCopyEmail();
    initModals();
    initFAQAccordion();
    
    // 4. Visual effects & animations
    initRevealAnimations();
    initCustomCursor();
    initHeroEffects();
    initTilts(); 
    initHeroAnimations();
    initMagneticButtons();
    initMarqueePerformance();
    
    // 5. Functional components
    initContactForm();

    // Delegate project clicks for both Grid Cards and Index List Rows
    const projectGrid = document.querySelector('.project-grid');
    if (projectGrid) {
        projectGrid.addEventListener('click', (e) => {
            const card = e.target.closest('.project-card');
            const imageLink = e.target.closest('.project-image-link');
            const row = e.target.closest('.project-row-item');

            if (card && imageLink && window.openProjectModal) {
                window.openProjectModal(card.dataset.id);
            } else if (row && window.openProjectModal) {
                window.openProjectModal(row.dataset.id);
            }
        });

        projectGrid.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                const row = e.target.closest('.project-row-item');
                if (row && window.openProjectModal) {
                    e.preventDefault();
                    window.openProjectModal(row.dataset.id);
                }
            }
        });
    }

    let lastWidth = window.innerWidth;
    window.addEventListener('resize', () => {
        const currentWidth = window.innerWidth;
        if ((lastWidth <= 768 && currentWidth > 768) || (lastWidth > 768 && currentWidth <= 768)) {
            lastWidth = currentWidth;
        }
    });
});
