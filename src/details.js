/** Project sub pages. Public facts only, same rules as content.js.
 *
 * Every number here comes from the project's own notes (design files, bench
 * runs, repo README). Nothing is claimed that has not happened: the plane is
 * not ordered or flown, the fuselage is not printed, the FPV quad has no parts.
 * Stage words match the cards on the home page.
 *
 * Shape per project:
 *   lede      one paragraph under the title
 *   facts     [label, value] pairs shown as a spec table
 *   sections  { heading, paragraphs?: [], items?: [], ordered?: bool }
 *   map       optional system map (home server only): inputs, core, outputs, base
 *   links     external links { label, href }
 *   related   slugs of other project pages
 */

export const details = {
    "home-sensors": {
        lede: "My own sensors for the home: light, temperature and motion, built on ESP32 boards and reporting into my home server. It is the hardware work I want to do next, and the same pattern is used in production environments.",
        facts: [
            ["Stage", "Planned, nothing built yet"],
            ["Sensors", "Light, temperature (and humidity), motion"],
            ["Boards", "ESP32"],
            ["Network", "Zigbee, which I already run at home with 13 devices"],
            ["Data goes to", "Home Assistant on my home server"],
            ["Parts on hand", "Temperature sensors, light-dependent resistors, resistors, capacitors, breadboard, soldering iron"],
        ],
        sections: [
            {
                heading: "What I want to build",
                items: [
                    "A light sensor (lux), to see day and night behind glass.",
                    "A temperature and humidity sensor for the rooms that have none.",
                    "A motion or presence sensor.",
                    "Each as a small node: an ESP32, one sensor, a power supply, in a case I design and print.",
                ],
            },
            {
                heading: "Why my own sensors",
                paragraphs: [
                    "Off-the-shelf sensors tell me a number. Building them means I choose the sensor, the sampling, the power budget and how the data is sent, and I see where the errors come from. I already compare sensors on my home server against each other, so I know which questions matter.",
                ],
            },
            {
                heading: "How it carries over to production",
                paragraphs: [
                    "A production line or a plant uses the same pieces: a sensor node, a radio network, data collection into a system that stores and shows it. Learning to build and run that at home, small and cheap, is the same skill at a different scale. I have not done this in a factory yet.",
                ],
            },
            {
                heading: "Open decisions",
                items: [
                    "Wi-Fi nodes that report directly, or Zigbee sensors that join the network I already have.",
                    "Which boards to buy for permanent nodes, so the Nano ESP32 stays free for the plane.",
                    "Power: mains adapter or battery, and what that does to sampling.",
                ],
            },
        ],
        links: [],
        related: ["home-server", "recon-plane"],
    },

    "recon-plane": {
        lede: "My first aircraft project: a modular RC plane built around an ESP32 controller, so that sensors and flight software can be added later. It is the hardware direction I am moving into, and it is still in design.",
        facts: [
            ["Controller", "DIY Nano ESP32 (ESP32-S3)"],
            ["Airframe", "About 850 mm fuselage in printed segments, folded foam-board wings"],
            ["Next payloads", "Camera first, then LiDAR"],
            ["Parts ordered", "None yet"],
            ["Flown", "Not yet"],
        ],
        sections: [
            {
                heading: "The idea",
                paragraphs: [
                    "Build and fly a plane from my own design and materials. The first flight is the fun part, and the build teaches the rest.",
                    "The plane is modular: separate fuselage, wing and tail sections around a standard electronics bay. That is what lets flight software, then a camera, then more sensors go in without redrawing the plane.",
                ],
            },
            {
                heading: "Electronics and software",
                items: [
                    "A Nano ESP32 is the flight controller. Hardware and firmware integration and flight validation are work still to do.",
                    "At home I work with ESP32 boards and small circuits, to learn how the electronics work before they go into the plane.",
                ],
            },
            {
                heading: "Stages",
                ordered: true,
                items: [
                    "Build and fly a plane from my own design and materials.",
                    "Make it a modular platform: separate fuselage, wing and tail sections, with a standard electronics bay.",
                    "Add flight and ground software.",
                    "Add a camera first, then LiDAR, with a weight check for each payload.",
                    "Explore autonomy once flight is reliable.",
                ],
            },
            {
                heading: "Open checks",
                paragraphs: [
                    "The airframe geometry is not settled. Before anything is ordered:",
                ],
                items: [
                    "Weigh and fold-test the foam board, and size spar, joiner and linkages.",
                    "Check that the battery fits its bay and where the centre of gravity lands.",
                    "Measure thrust, current and servo loads.",
                    "Choose the control link between the controller and the plane.",
                ],
            },
        ],
        links: [],
        related: ["home-sensors", "home-server"],
    },

    bdo: {
        lede: "My day job: building web applications end to end at BDO Belgium, from first idea to production.",
        facts: [
            ["Employer", "BDO Belgium"],
            ["Role", "Software Engineer"],
            ["Stage", "Production"],
            ["Stack", "React, Svelte, Azure, web APIs, authentication, SQL"],
        ],
        sections: [
            {
                heading: "What I do",
                paragraphs: [
                    "I build web applications end to end, from first idea to production, on Azure cloud platforms, for internal teams and for clients: business tools, data-platform software (APIs, data storage, identity, applied AI features) and business-process workflows.",
                ],
            },
            {
                heading: "What is not here",
                paragraphs: [
                    "Client, project and system names are left out on purpose. If you want details of what I have shipped, get in touch.",
                ],
            },
        ],
        links: [],
        related: ["klj-eynatten", "masters-thesis"],
    },

    "klj-eynatten": {
        lede: "The website of the KLJ Eynatten youth group, rewritten as a simpler SvelteKit site that is live on Cloudflare Workers.",
        facts: [
            ["Stage", "Production"],
            ["Framework", "SvelteKit 2, Svelte 5"],
            ["Styling", "Tailwind 4, daisyUI"],
            ["Data", "Drizzle ORM on Cloudflare D1 (SQLite)"],
            ["Hosting", "Cloudflare Workers"],
            ["Replaces", "A Next.js 15 and Firebase site"],
        ],
        sections: [
            {
                heading: "The job",
                paragraphs: [
                    "The earlier site ran on Next.js 15 with Firebase and had gone down. The rewrite keeps the content and the intent, but is deliberately simpler than the old design, with updated data and group leaders.",
                ],
            },
            {
                heading: "How it is built",
                items: [
                    "All content lives in D1, including uploaded images, which are stored as database blobs and served by the site itself.",
                    "An admin area lets the group edit content without touching code.",
                    "Pushing to the main branch runs a GitHub Action that migrates the database, then deploys the Worker.",
                ],
            },
            {
                heading: "A trade-off I know about",
                paragraphs: [
                    "D1 caps a stored image at about 1.8 MB, so uploads have to be shrunk first. That is fine for a youth-group site and keeps everything in one place, but it is the first thing I would change if the site grew.",
                ],
            },
        ],
        links: [],
        related: ["bdo", "masters-thesis"],
    },

    "masters-thesis": {
        lede: "Predicting Operating Cash Flow: A Comparison of Machine Learning and Traditional Models. Does a Random Forest or XGBoost beat ordinary least squares at forecasting a company's operating cash flow?",
        facts: [
            ["Institution", "Maastricht University"],
            ["Programme", "International Business"],
            ["Year", "2025"],
            ["Models", "Random Forest, XGBoost, OLS regression"],
            ["Stack", "Python, pandas, scikit-learn, XGBoost, statsmodels"],
            ["Stage", "Complete"],
        ],
        sections: [
            {
                heading: "The question",
                paragraphs: [
                    "Two machine-learning methods, Random Forest and XGBoost, are compared against conventional OLS regression on the same prediction task, to see which gives the more accurate forecast.",
                ],
            },
            {
                heading: "The code",
                paragraphs: [
                    "The full implementation and analysis code is public, as Python and Jupyter notebooks. It was written to run on Windows, macOS and Linux.",
                ],
            },
        ],
        links: [
            {
                label: "Master_Thesis on GitHub",
                href: "https://github.com/ScopeTV1/Master_Thesis",
            },
        ],
        related: ["bdo", "klj-eynatten"],
    },

    "home-server": {
        lede: "Home Assistant on a small Ubuntu server at home, managed from my Mac over SSH. It is where I try software ideas on something I actually use every day.",
        facts: [
            ["Stage", "In use"],
            ["Software", "Home Assistant on Ubuntu"],
            ["Managed", "Over SSH, config kept in Git"],
            ["Rebuilt", "From a fresh install, November 2026"],
        ],
        sections: [
            {
                heading: "What it does",
                items: [
                    "Heating: the living-room radiators open and close from a room sensor with a small hysteresis band, instead of trusting each radiator's own sensor.",
                    "Presence: arrival and departure of both phones switch the house between Home and Away.",
                    "Alarm, and spoken announcements through a speaker using a local text-to-speech voice.",
                    "A dashboard of six pages: Start, Alarm, Heating, Light and Shutters, Energy, Settings.",
                    "A history database that logs every active entity on a 15-minute grid, so I can look for correlations.",
                ],
            },
            {
                heading: "How I work on it",
                paragraphs: [
                    "The configuration is modular and kept in its own Git repository. After the November rebuild, each change is checked against the live system before I rely on it.",
                    "The heating logic is still being tested against real data, so it is a work in progress, not a finished product.",
                ],
            },
        ],
        map: {
            title: "System map",
            note: "Counts read from the running system on 2026-12-15. Names of devices and rooms are left out.",
            inputs: {
                label: "In",
                items: [
                    { count: "13", name: "Zigbee devices", detail: "lights, blinds, sensors, plugs" },
                    { count: "10", name: "Hub devices", detail: "radiator valves, window sensors" },
                    { count: "2", name: "Phones", detail: "presence: home or away" },
                    { count: "2", name: "Outside feeds", detail: "weather forecast, sun position" },
                ],
            },
            core: {
                label: "Core",
                title: "Home Assistant",
                version: "2026.12.2",
                stats: [
                    ["313", "entities"],
                    ["30", "devices"],
                    ["20", "automations"],
                    ["8", "scripts"],
                ],
                parts: [
                    "Eight config packages: presence, alarm, heating, lights, blinds, buttons, announcements, system",
                    "Alarm panel with home, away and night modes",
                    "History database: every active entity on a 15-minute grid",
                ],
            },
            outputs: {
                label: "Out",
                items: [
                    { name: "Dashboard", detail: "six pages: Start, Alarm, Heating, Light and Shutters, Energy, Settings" },
                    { name: "Heating", detail: "radiator valves follow a room sensor" },
                    { name: "Lights and blinds", detail: "scenes by time of day" },
                    { name: "Speaker", detail: "announcements in a local text-to-speech voice" },
                    { name: "Phone", detail: "push when the house goes to Away" },
                ],
            },
            base: [
                ["Runs on", "a small mini PC with 7 GB RAM, Ubuntu 26.04, services in containers"],
                ["Config", "one Git repository, 112 commits; deploys run a check first and roll back on failure"],
                ["Kept safe", "nightly encrypted backup to two places, a firewall, remote access over a private VPN"],
            ],
        },
        links: [],
        related: ["home-sensors", "klj-eynatten"],
    },
};
