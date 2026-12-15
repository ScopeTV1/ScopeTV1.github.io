/** Public facts only.
 * Work at BDO is the supplied paragraph, unchanged.
 * No client, project, or system names beyond that paragraph.
 * No family, legal, or home-network details.
 *
 * Direction (Luis, 2026-12-15): software experience first, hardware as the
 * direction he is moving in (his own sensors, embedded systems, drones; IT
 * hardware, not CAD modelling). One hardware project is shown: the Recon Plane.
 * ESP32 circuits, the FPV quad and the fuselage CAD are left off for now.
 *
 * TODO (not rendered):
 * - Dates and measurable results for the BDO role
 * - Language levels, degree title and dates, email and phone
 * - Recon Plane photos and a public build log
 * - KLJ public URL
 * - Thesis abstract and results in his own words
 * - Sub pages (details.js) for the home server draw on private notes: check before publishing
 */

export const person = {
    name: "Luis Mauel",
    handle: "ScopeTV1",
    github: "https://github.com/ScopeTV1",
    githubLabel: "github.com/ScopeTV1",
    linkedin: "https://be.linkedin.com/in/luismauel",
    linkedinLabel: "linkedin.com/in/luismauel",
    tagline: "Software meets hardware in the age of AI.",
    role: "Software Engineer at BDO Belgium.",
    positioning:
        "I build software for a living and I am learning to build the hardware too: my own sensors, embedded systems and drones.",
    avatar: `${import.meta.env.BASE_URL}images/luis-github.webp`,
    avatarFallback: `${import.meta.env.BASE_URL}images/luis-github.jpg`,
};

export const bdo = {
    index: "01",
    slug: "bdo",
    title: "Work at BDO",
    domain: "Software",
    stage: "Production",
    body: "Software Engineer at BDO Belgium. I build web applications end to end, from first idea to production, on Azure cloud platforms, for internal teams and for clients: business tools, data-platform software (APIs, data storage, identity, applied AI features) and business-process workflows.",
    tech: "Tech: React, Svelte, Azure, web APIs, authentication, SQL.",
};

export const software = [
    {
        index: "02",
        slug: "klj-eynatten",
        title: "KLJ Eynatten",
        domain: "Software",
        stage: "Production",
        summary:
            "KLJ youth-group site, live on Cloudflare Workers. SvelteKit 2, Svelte 5, Tailwind 4, daisyUI, Drizzle, D1. Simpler than the old site.",
    },
    {
        index: "03",
        slug: "masters-thesis",
        title: "Master's thesis",
        domain: "Software · ML",
        stage: "Complete",
        summary:
            "Predicting Operating Cash Flow: A Comparison of Machine Learning and Traditional Models. Maastricht University, 2025. Random Forest and XGBoost compared with ordinary least squares.",
        href: "https://github.com/ScopeTV1/Master_Thesis",
        hrefLabel: "Master_Thesis on GitHub",
    },
    {
        index: "04",
        slug: "home-server",
        title: "Home server / Home Assistant",
        domain: "Software",
        stage: "In use",
        summary: "A home server running Home Assistant.",
    },
];

export const hardware = [
    {
        index: "05",
        slug: "home-sensors",
        title: "Own sensors for the home",
        domain: "Sensors · Embedded",
        stage: "Planned",
        summary:
            "My own light, temperature and motion sensors for the home, on ESP32 boards, reporting into my home server alongside the Zigbee network I already run. The same building blocks carry over to production environments. Some parts are on hand, nothing is built yet.",
    },
    {
        index: "06",
        slug: "recon-plane",
        title: "Recon Plane",
        domain: "Drones · Robotics",
        stage: "Design",
        summary:
            "A modular RC plane around a DIY Nano ESP32 controller, from materials I already have: about 850 mm fuselage and folded foam-board wings. Sensors, a camera and autonomy come after the first flight. The geometry is not settled, and it has not been ordered or flown.",
    },
];

export const practice = [
    { label: "Web", value: "React, Svelte, SvelteKit, Tailwind, daisyUI" },
    { label: "Cloud and data stores", value: "Azure, Cloudflare Workers, D1, Drizzle, SQL" },
    {
        label: "Data science",
        value: "Python, pandas, scikit-learn, XGBoost, statsmodels",
    },
    { label: "Git", value: "Git, GitHub" },
];

/** Home-page order, also the order of the previous / next links on sub pages. */
export const projects = [
    { ...bdo, summary: bdo.body, group: "software", groupLabel: "Software" },
    ...software.map((p) => ({ ...p, group: "software", groupLabel: "Software" })),
    ...hardware.map((p) => ({ ...p, group: "hardware", groupLabel: "Hardware" })),
];
