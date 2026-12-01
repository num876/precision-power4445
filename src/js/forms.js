import { hapticFeedback } from './utils.js';

export const initContactForm = () => {
    const contactForm = document.querySelector('#contact-form');
    const formStatus = document.querySelector('.form-status');
    const stepEls = document.querySelectorAll('.progress-step');

    if (!contactForm) return;

    // Interactive choice chips (Project Type & Timeline)
    contactForm.querySelectorAll('.chip-group').forEach(group => {
        const chips = group.querySelectorAll('.choice-chip');
        const hiddenInput = group.querySelector('input[type="hidden"]');
        chips.forEach(chip => {
            chip.addEventListener('click', () => {
                chips.forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                if (hiddenInput) hiddenInput.value = chip.dataset.value || chip.textContent.trim();
                hapticFeedback(10);
            });
        });
    });

    // Dynamic progress indicator as user fills form
    const nameInput = contactForm.querySelector('input[name="name"]');
    const emailInput = contactForm.querySelector('input[name="email"]');
    const detailsInput = contactForm.querySelector('textarea[name="details"]');

    const updateProgress = () => {
        if (!stepEls.length) return;
        const hasInfo = (nameInput?.value.trim().length > 0) && (emailInput?.value.trim().length > 0);
        const hasDetails = (detailsInput?.value.trim().length > 5);

        stepEls.forEach(step => {
            const num = Number(step.dataset.step);
            if (num === 1) step.classList.add('active');
            if (num === 2) step.classList.toggle('active', hasInfo);
            if (num === 3) step.classList.toggle('active', hasInfo && hasDetails);
        });
    };

    [nameInput, emailInput, detailsInput].forEach(el => {
        el?.addEventListener('input', updateProgress);
    });

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button[type="submit"]');
        if (!btn) return;

        const originalText = btn.innerText;
        const senderName = nameInput?.value.trim() || 'there';
        const projectType = contactForm.querySelector('input[name="projectType"]')?.value || 'website';

        btn.disabled = true;
        btn.innerText = 'Sending...';
        if (formStatus) formStatus.innerHTML = '';

        hapticFeedback(50);

        setTimeout(() => {
            btn.disabled = false;
            btn.innerText = originalText;
            if (formStatus) {
                formStatus.innerHTML = `<span class="form-success">Thanks, ${senderName.replace(/</g, '&lt;')} — got your ${projectType.toLowerCase()} note. I'll reply personally from Oxford within 24 hours.</span>`;
            }
            contactForm.reset();
            updateProgress();
            hapticFeedback([100, 50, 100]);
        }, 900);
    });
};
