/** Public facts only. Gaps stay marked TODO.
 * Work at BDO is the supplied paragraph, unchanged.
 * No client, project, or system names beyond that paragraph.
 * No family, legal, or home-network details.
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
    status: "Nothing has flown yet. Most of the hardware is still planned.",
    portrait: `${import.meta.env.BASE_URL}images/luis-mountain.webp`,
    portraitFallback: `${import.meta.env.BASE_URL}images/luis-mountain.jpg`,
    portraitAlt:
        "Mountain ridge under a bright sky, the photograph Luis Mauel uses as a portrait.",
};

export const hardware = [
    {
        index: "01",
        title: "Recon Plane",
        domain: "Drones · Robotics",
        status: "Planned",
        state: "Drawing started · Not ordered · Not flown",
        summary:
            "Modular RC plane in FreeCAD and SolidCraft, from materials I already have. About 850 mm fuselage, folded foam-board wings, DIY Nano ESP32 controller. Geometry is not decided. Nothing ordered. Not flown.",
        todo: "Photos and a build log.",
    },
    {
        index: "02",
        title: "Fuselage Segment",
        domain: "CAD",
        status: "Not printed",
        state: "STL drawn",
        summary:
            "PLA tube for the plane, modeled in SolidCraft. v2 is Ø70 × 80 mm, about 59 g, and has not been printed. An 850 mm stack is about 604 g as drawn, or about 454 g with thinner walls.",
        todo: "Print photos.",
    },
    {
        index: "03",
        title: "ESP32 Rust",
        domain: "Hardware · ESP32",
        status: "Bench",
        state: "Working circuit · Not the flight controller",
        summary:
            "Rust on a Nano ESP32 (ESP32-S3). A 0–1000 counter runs through a 74HC595 into a four-digit display. Planned, not built: tilt sensor, LEDs, servo PWM, ADC, I2C IMU.",
        todo: "Wiring notes and a repo.",
    },
    {
        index: "04",
        title: "FPV drone",
        domain: "Drones · Robotics",
        status: "Planned",
        state: "Paused · Nothing bought",
        summary: "5-inch FPV quad, paused for the plane. Nothing bought.",
        todo: "A parts list, if it restarts.",
    },
];

export const bdo = {
    index: "05",
    title: "Work at BDO",
    domain: "Software",
    status: "Current",
    body: "Software Engineer at BDO Belgium. I build web applications end to end, from first idea to production, on Azure cloud platforms, for internal teams and for clients: business tools, data-platform software (APIs, data storage, identity, applied AI features) and business-process workflows.",
    tech: "Tech: React, Svelte, Azure, web APIs, authentication, SQL.",
};

export const software = [
    {
        index: "06",
        title: "KLJ Eynatten",
        domain: "Software",
        status: "Live",
        state: "Live rewrite",
        summary:
            "KLJ youth-group site, live on Cloudflare Workers. SvelteKit 2, Svelte 5, Tailwind 4, daisyUI, Drizzle, D1. Simpler than the old site.",
        todo: "Public URL.",
    },
    {
        index: "07",
        title: "Master's thesis",
        domain: "Software · ML",
        status: "2025",
        state: "Maastricht University",
        summary:
            "Predicting Operating Cash Flow: A Comparison of Machine Learning and Traditional Models. Random Forest and XGBoost compared with ordinary least squares.",
        href: "https://github.com/ScopeTV1/Master_Thesis",
        hrefLabel: "Master_Thesis on GitHub",
        todo: "A short abstract in my own words.",
    },
    {
        index: "08",
        title: "Home server / Home Assistant",
        domain: "Software",
        status: "Active",
        state: "Running at home",
        summary: "A home server running Home Assistant.",
        todo: "A public note on what it automates. Network and household details stay off this site.",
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
