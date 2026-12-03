/** Facts from Luis Mauel's notes and the existing site.
 * Gaps are explicit TODOs. No employer, family, legal, financial-account,
 * or home-network details.
 */

export const person = {
    name: "Luis Mauel",
    handle: "ScopeTV1",
    github: "https://github.com/ScopeTV1",
    linkedin: "https://be.linkedin.com/in/luismauel",
    tagline: "Make the concept reality.",
    positioning:
        "Software engineer becoming a hardware / software engineer by building real projects.",
    deck: "I want the in-between: hardware and software, learned by building. Working prototypes over theory. Nothing has flown yet, and a lot of what is drawn is not printed or ordered.",
    portrait: "./images/luis-mountain.jpg",
    portraitAlt:
        "Mountain ridge under a bright sky, the photograph Luis Mauel uses as a portrait.",
};

export const hardware = [
    {
        index: "01",
        title: "Recon Plane",
        domain: "Drones · Robotics",
        status: "Active",
        honesty: "In design · Nothing ordered · Not flown",
        summary:
            "First project. A modular RC plane I am drawing in FreeCAD and SolidCraft, to build from materials I already have. Software, a camera or LiDAR, and autonomy come after a first flight.",
        points: [
            "Baseline under study: about 850 mm 3D-printed fuselage, folded foam-board wings, DIY Nano ESP32 controller.",
            "Geometry is not decided. Nothing has been ordered.",
            "A parallel controller path — SpeedyBee F405 WING, iNav first, my own Rust firmware later — stays on the bench. It is not the first thing flown on the plane.",
        ],
        todo: "Photos and a public build log.",
    },
    {
        index: "02",
        title: "Fuselage Segment",
        domain: "CAD",
        status: "Active",
        honesty: "STL ready · Not printed",
        summary:
            "PLA tube tests on a Bambu A1, modeled in SolidCraft, to lock size and bolt joints for the plane.",
        points: [
            "v2 is a watertight STL, Ø70 × 80 mm, about 59 g. Not printed.",
            "Later segments and a sleeve/M3 joint are drawn and also unprinted.",
            "Simulated full 850 mm stack: about 604 g as drawn, about 454 g with thinner walls.",
        ],
        todo: "Print photos — nothing in this series has been printed yet.",
    },
    {
        index: "03",
        title: "ESP32 Rust experiments",
        domain: "Hardware · ESP32",
        status: "Active",
        honesty: "Bench result · Not flight hardware",
        summary:
            "Rust on a Nano ESP32 (ESP32-S3), to learn electronics and Rust before any of it goes into the plane or the drone.",
        points: [
            "Working result: a 0–1000 counter through a 74HC595 and a four-digit display.",
            "Not built yet: tilt sensor, LEDs, servo PWM, ADC, I2C IMU.",
            "This is not the maiden-flight autopilot.",
        ],
        todo: "Wiring notes and a public repo.",
    },
    {
        index: "04",
        title: "FPV drone",
        domain: "Drones · Robotics",
        status: "Paused",
        honesty: "Paused for the plane · Nothing bought",
        summary:
            "A 5-inch FPV freestyle quad was the plan, then sensors, an ESP32, and autonomy. Paused in favor of the recon plane. Nothing has been bought.",
        points: [],
        todo: "A parts list, if the project restarts.",
    },
];

export const software = [
    {
        index: "05",
        title: "KLJ Eynatten",
        domain: "Software",
        status: "Live",
        honesty: "Live rewrite",
        summary:
            "Rewrite of the KLJ youth-group website, live on Cloudflare Workers. SvelteKit 2, Svelte 5, Tailwind 4, daisyUI, Drizzle, and D1. The aim is a simpler site than the old one.",
        points: [],
        href: null,
        todo: "Public URL.",
    },
    {
        index: "06",
        title: "Master's thesis",
        domain: "Software · ML",
        status: "2025",
        honesty: "Maastricht University",
        summary:
            "Predicting Operating Cash Flow: A Comparison of Machine Learning and Traditional Models. Compares Random Forest and XGBoost with ordinary least squares.",
        points: [],
        href: "https://github.com/ScopeTV1/Master_Thesis",
        hrefLabel: "Master_Thesis on GitHub",
        todo: "A short abstract in my own words, beyond the title and the models compared.",
    },
    {
        index: "07",
        title: "Home server / Home Assistant",
        domain: "Software",
        status: "Active",
        honesty: "Running at home",
        summary: "A home server running Home Assistant.",
        points: [],
        todo: "A public description of what it automates. Network and household details stay off this site.",
    },
];
