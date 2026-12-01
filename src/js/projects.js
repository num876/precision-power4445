import luminaImg from '../../assets/lumina-mockup.webp';
import oxfordImg from '../../assets/oxford-mockup.webp';
import contextlyImg from '../../assets/contextly-mockup.webp';
import lexisImg from '../../assets/lexis-mockup.webp';
import counterCombatImg from '../../assets/counter-combat-mockup.webp';
import formaImg from '../../assets/forma-mockup.webp';
import comsImg from '../../assets/coms-mockup.webp';

export const projects = [
    {
        id: "lumina",
        num: "01",
        year: "2026",
        filterGroup: "local",
        title: "Lumina Dental Studio",
        category: "Healthcare & Clinic",
        result: "Live Calendar Booking",
        description: "A calm, patient-friendly clinic website with a built-in appointment calendar so patients can book a slot in under a minute without ringing reception.",
        problem: "Most dental clinics rely on slow enquiry forms or phone-only booking, which leads to missed calls and patients dropping off after hours.",
        solution: "Built an interactive booking calendar backed by a live database, paired with a clean clinical layout that works smoothly on mobile.",
        deliverables: ["Custom React UI", "Live Appointment Calendar", "Mobile Booking Flow"],
        devNote: "I kept the colour palette warm and unhurried—most dental sites feel cold or dated, which makes anxious patients bounce before booking.",
        tags: ["React", "Live Booking", "Bespoke UI"],
        image: luminaImg,
        link: "https://v0-lumina-dental-landing-page-blond.vercel.app/",
        color: "#e07a38"
    },
    {
        id: "oxford",
        num: "02",
        year: "2026",
        filterGroup: "sports",
        title: "Oxford Wrestling Academy",
        category: "Sports & Academy",
        result: "Fast-Load Enrollment",
        description: "A fast, high-contrast membership site built for Oxford Wrestling Academy to handle seasonal intake spikes and turn local visitors into trial members.",
        problem: "Local clubs often lose prospective members to buried timetables, slow pages, and confusing sign-up forms on phones.",
        solution: "Structured clear class schedules, upfront coaching info, and a lightweight mobile sign-up flow that loads in under a second.",
        deliverables: ["Mobile-First Architecture", "Class Timetable UI", "Trial Sign-Up Flow"],
        devNote: "Built right here in Oxford—the priority was making sure someone searching on 4G outside the gym can see tonight's class time and book in two taps.",
        tags: ["Mobile-First", "Performance", "Membership UI"],
        image: oxfordImg,
        link: "https://www.oxfordwrestlingacademy.com/",
        color: "#f59e0b"
    },
    {
        id: "coms",
        num: "03",
        year: "2026",
        filterGroup: "local",
        title: "Central Oxford Mosque Society",
        category: "Community & PWA",
        result: "Live Timetable & PWA",
        description: "An installable community web app for Oxford's central mosque featuring daily prayer times, a Zakat calculator, and a CMS for instant updates.",
        problem: "Community organisations often get stuck with outdated static pages that are hard to read on phones and slow to update for daily schedules.",
        solution: "Built a Progressive Web App synced with Sanity CMS so daily prayer times stay accurate and volunteers can publish notices from anywhere.",
        deliverables: ["Installable PWA", "Sanity CMS Integration", "Zakat Calculator"],
        devNote: "Designed specifically so non-technical volunteers can update Ramadan or Eid schedules in 30 seconds from their phone without touching code.",
        tags: ["React / Vite", "PWA", "Sanity CMS", "Oxford, UK"],
        image: comsImg,
        link: "https://coms-website-omega.vercel.app/",
        color: "#14b8a6"
    },
    {
        id: "counter-combat",
        num: "04",
        year: "2026",
        filterGroup: "sports",
        title: "Counter Combat Club",
        category: "Martial Arts & MMA",
        result: "Direct Trial Booking",
        description: "A bold, mobile-first website for Birmingham's Sambo and MMA training centre, focused on getting new starters straight onto the mat via WhatsApp or phone.",
        problem: "Combat sports sites are notorious for cluttered menus and slow contact forms that put off first-time visitors.",
        solution: "Put coach credentials, clear weekly schedules, and single-tap trial booking front and centre on every screen size.",
        deliverables: ["Next.js Build", "Coach & Schedule Pages", "WhatsApp Trial CTA"],
        devNote: "Parents and beginners check two things first: who is coaching and what time is the beginner session. Both sit above the fold on mobile.",
        tags: ["Next.js", "Tailwind CSS", "Mobile-First"],
        image: counterCombatImg,
        link: "https://counter-combat-club.vercel.app/",
        color: "#ef4444"
    },
    {
        id: "forma",
        num: "05",
        year: "2026",
        filterGroup: "sports",
        title: "Forma",
        category: "Football Media & Live Scores",
        result: "Live Scores & Archives",
        description: "A neobrutalist football publication and web app combining live match scoreboards, tactical writing, and historical fixture archives without ad clutter.",
        problem: "Mainstream football score sites are packed with pop-up ads and trackers that slow down reading on mobile.",
        solution: "Crafted a sharp editorial layout with live fixture telemetry, clean match pages, and fast archival search.",
        deliverables: ["Neobrutalist Editorial UI", "Live Scoreboard Feed", "Fixture Archive"],
        devNote: "Wanted a football site that feels like an independent print magazine—thick rules, crisp tabular numbers for scores, and zero ad noise.",
        tags: ["Next.js", "Neobrutalism", "Live Scores"],
        image: formaImg,
        link: "https://forma-two-navy.vercel.app/",
        color: "#fbbf24"
    },
    {
        id: "contextly",
        num: "06",
        year: "2025",
        filterGroup: "saas",
        title: "Contextly",
        category: "SaaS & Outreach Tool",
        result: "Automated Lead Research",
        description: "A sales intelligence web app that reads a prospect's live website to draft tailored outreach emails and track replies in one clean workspace.",
        problem: "Writing genuine, researched outreach emails takes hours manually, while generic templates get ignored.",
        solution: "Built a clean SaaS interface connecting live URL scraping, custom prompt pipelines, and real-time Supabase persistence.",
        deliverables: ["Next.js App Router", "URL Scraping Pipeline", "Supabase Auth & DB"],
        devNote: "Focused heavily on keeping the dashboard calm—showing only the prospect's context and the editable draft side-by-side.",
        tags: ["Next.js", "AI Integration", "Supabase"],
        image: contextlyImg,
        link: "https://v0-contextly-alpha.vercel.app/",
        color: "#818cf8"
    },
    {
        id: "lexis",
        num: "07",
        year: "2025",
        filterGroup: "saas",
        title: "Lexis AI",
        category: "SaaS Writing Workspace",
        result: "Multi-Format Drafting",
        description: "A distraction-free writing workspace for founders and creators to draft, refine, and export blog posts, newsletters, and product copy.",
        problem: "Writing tools often bury simple drafting workflows under dozens of cluttered menus and popups.",
        solution: "Built a focused dark-mode editor with reusable brand-voice presets and one-click markdown/HTML export.",
        deliverables: ["Next.js Editor UI", "Template Presets", "Clean Export Flow"],
        devNote: "Treated typography and line-length as the main UI feature so long-form editing actually feels comfortable.",
        tags: ["Next.js", "Tailwind CSS", "SaaS UI"],
        image: lexisImg,
        link: "https://v0-lexis-ai-backend-ruddy.vercel.app/",
        color: "#3b82f6"
    }
];

export const renderProjects = (filter = 'all', view = 'grid') => {
    const projectGrid = document.querySelector('.project-grid');
    if (!projectGrid) return;

    const filtered = filter === 'all'
        ? projects
        : projects.filter(p => p.filterGroup === filter);

    projectGrid.classList.toggle('project-list-view', view === 'list');

    if (view === 'list') {
        projectGrid.innerHTML = filtered.map((project) => `
            <article class="project-row-item" data-id="${project.id}" tabindex="0" role="button" aria-label="Open ${project.title} case study">
                <span class="project-row-num mono">${project.num}</span>
                <div class="project-row-main">
                    <h3 class="project-row-title">${project.title}</h3>
                    <span class="project-row-cat">${project.category}</span>
                </div>
                <span class="project-row-result mono">${project.result}</span>
                <span class="project-row-year mono">${project.year}</span>
                <span class="project-row-arrow" aria-hidden="true">&#8599;</span>
            </article>
        `).join('');
        return;
    }

    projectGrid.innerHTML = filtered.map((project, index) => `
        <article class="project-card reveal active" data-tilt data-id="${project.id}">
            <div class="project-image-link" style="cursor: pointer;">
                <div class="project-image-container">
                    <img src="${project.image}" 
                         alt="${project.title}" 
                         class="project-img"
                         width="800" 
                         height="500"
                         loading="${index < 2 ? 'eager' : 'lazy'}"
                         decoding="async"
                         ${index === 0 ? 'fetchpriority="high"' : ''}>
                    <div class="project-overlay">
                        <span class="btn btn-primary btn-sm">Read Case Study</span>
                    </div>
                </div>
            </div>
            <div class="project-info">
                <div class="project-meta-row">
                    <span class="project-category" style="color: ${project.color};">${project.category}</span>
                    <span class="project-year mono">${project.num} / ${project.year}</span>
                </div>
                <h3 class="project-title">${project.title}</h3>
                <p class="project-desc">${project.description}</p>
                <div class="project-card-foot">
                    <div class="project-tags">
                        ${project.tags.map(tag => `<span>${tag}</span>`).join('')}
                    </div>
                    <span class="project-result-inline mono">${project.result}</span>
                </div>
            </div>
        </article>
    `).join('');
};
