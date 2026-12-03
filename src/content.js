/** Public facts only.
 * Work at BDO is the supplied paragraph, unchanged.
 * No client, project, or system names beyond that paragraph.
 * No family, legal, or home-network details.
 *
 * TODO (not rendered):
 * - Recon Plane photos and a public build log
 * - Fuselage print photos
 * - ESP32 wiring notes and a public repo
 * - FPV parts list
 * - KLJ public URL
 * - Thesis abstract in his own words
 * - What the home server automates
 */

export const person = {
    name: "Luis Mauel",
    handle: "ScopeTV1",
    github: "https://github.com/ScopeTV1",
    githubLabel: "github.com/ScopeTV1",
    linkedin: "https://be.linkedin.com/in/luismauel",
    linkedinLabel: "linkedin.com/in/luismauel",
    tagline: "Make the concept reality.",
    role: "Software Engineer at BDO Belgium.",
    positioning:
        "Software engineer becoming a hardware and software engineer by building real projects.",
    status: "Aircraft work is in design. One ESP32 circuit is bench-tested.",
    avatar: `${import.meta.env.BASE_URL}images/luis-avatar.webp`,
    avatarFallback: `${import.meta.env.BASE_URL}images/luis-avatar.jpg`,
};

export const hardware = [
    {
        index: "01",
        title: "Recon Plane",
        domain: "Drones · Robotics",
        stage: "Design",
        summary:
            "Modular RC plane in FreeCAD and SolidCraft, from materials I already have: about 850 mm fuselage, folded foam-board wings, and a DIY Nano ESP32 controller. The geometry is not settled, and it has not been ordered or flown.",
    },
    {
        index: "02",
        title: "Fuselage Segment",
        domain: "CAD",
        stage: "Design",
        summary:
            "PLA tube for the plane, modeled in SolidCraft. v2 is Ø70 × 80 mm, about 59 g, drawn and not printed. An 850 mm stack is about 604 g as drawn, or about 454 g with thinner walls.",
    },
    {
        index: "03",
        title: "ESP32 Rust",
        domain: "Hardware · ESP32",
        stage: "Bench-tested",
        summary:
            "Rust on a Nano ESP32 (ESP32-S3). A 0–1000 counter runs through a 74HC595 into a four-digit display. A tilt sensor, LEDs, servo PWM, ADC, and an I2C IMU come after this circuit.",
    },
    {
        index: "04",
        title: "FPV drone",
        domain: "Drones · Robotics",
        stage: "Design",
        summary:
            "A 5-inch FPV quad, set aside for the plane. No parts have been bought.",
    },
];

export const bdo = {
    index: "05",
    title: "Work at BDO",
    domain: "Software",
    stage: "Production",
    body: "Software Engineer at BDO Belgium. I build web applications end to end, from first idea to production, on Azure cloud platforms, for internal teams and for clients: business tools, data-platform software (APIs, data storage, identity, applied AI features) and business-process workflows.",
    tech: "Tech: React, Svelte, Azure, web APIs, authentication, SQL.",
};

export const software = [
    {
        index: "06",
        title: "KLJ Eynatten",
        domain: "Software",
        stage: "Production",
        summary:
            "KLJ youth-group site, live on Cloudflare Workers. SvelteKit 2, Svelte 5, Tailwind 4, daisyUI, Drizzle, D1. Simpler than the old site.",
    },
    {
        index: "07",
        title: "Master's thesis",
        domain: "Software · ML",
        stage: "Complete",
        summary:
            "Predicting Operating Cash Flow: A Comparison of Machine Learning and Traditional Models. Maastricht University, 2025. Random Forest and XGBoost compared with ordinary least squares.",
        href: "https://github.com/ScopeTV1/Master_Thesis",
        hrefLabel: "Master_Thesis on GitHub",
    },
    {
        index: "08",
        title: "Home server / Home Assistant",
        domain: "Software",
        stage: "In use",
        summary: "A home server running Home Assistant.",
    },
];

export const practice = [
    { label: "Drawing", value: "FreeCAD, SolidCraft" },
    { label: "Print", value: "Bambu A1, PLA" },
    { label: "Embedded", value: "Rust, Nano ESP32 (ESP32-S3), 74HC595" },
    {
        label: "Own sites",
        value: "SvelteKit, Vite, Tailwind, daisyUI, Drizzle, Cloudflare Workers, D1",
    },
    {
        label: "Data",
        value: "Python, pandas, scikit-learn, XGBoost, statsmodels",
    },
    { label: "Git", value: "Git, GitHub" },
];
