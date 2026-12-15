<script>
    import ServerDiagrams from "./ServerDiagrams.svelte";
    import { tick } from "svelte";
    import { person, hardware, bdo, software, practice, projects } from "./content.js";
    import { details } from "./details.js";

    // Hash routing keeps this a plain static site: #/p/<slug> is a project page,
    // any other hash (#hardware, #contact, none) is the home page.
    const baseTitle = "Luis Mauel — ScopeTV1";
    const parse = (hash) => {
        const match = hash.match(/^#\/p\/([a-z0-9-]+)\/?$/);
        return match && details[match[1]] ? match[1] : "";
    };
    let hash = $state(window.location.hash);
    const slug = $derived(parse(hash));
    const at = $derived(projects.findIndex((item) => item.slug === slug));
    const project = $derived(at >= 0 ? projects[at] : null);
    const detail = $derived(slug ? details[slug] : null);
    const prev = $derived(at > 0 ? projects[at - 1] : null);
    const next = $derived(at >= 0 && at < projects.length - 1 ? projects[at + 1] : null);
    const related = $derived(
        detail ? detail.related.map((id) => projects.find((item) => item.slug === id)).filter(Boolean) : [],
    );
    const pageTitle = $derived(project ? `${project.title} — Luis Mauel` : baseTitle);

    $effect(() => {
        const onHash = () => {
            hash = window.location.hash;
        };
        window.addEventListener("hashchange", onHash);
        return () => window.removeEventListener("hashchange", onHash);
    });

    // After a route change: project pages start at the top; the home page goes to
    // the anchor in the hash (back from a project lands on its card section).
    $effect(() => {
        const open = slug;
        let cancelled = false;
        tick().then(() => {
            if (cancelled) return;
            const id = open ? "" : window.location.hash.slice(1);
            const target = id ? document.getElementById(id) : null;
            if (target) target.scrollIntoView({ behavior: "instant" });
            else window.scrollTo({ top: 0, behavior: "instant" });
        });
        return () => {
            cancelled = true;
        };
    });

    const skip = (event) => {
        if (!slug) return;
        event.preventDefault();
        document.getElementById("main")?.focus();
    };

    $effect(() => {
        if (slug) return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const sheet = document.querySelector(".sheet");
        const reveals = [...document.querySelectorAll("[data-reveal]")];
        const sections = [...document.querySelectorAll("main section[id]")].filter((section) =>
            ["software", "hardware", "practice", "contact"].includes(section.id),
        );
        const navLinks = [...document.querySelectorAll("nav a[href^='#']")];
        const ratios = new Map();
        let frame = 0;
        let revealObserver;
        let sectionObserver;

        const setActive = (id) => {
            for (const link of navLinks) {
                const on = link.getAttribute("href") === `#${id}`;
                link.classList.toggle("is-active", on);
                if (on) link.setAttribute("aria-current", "true");
                else link.removeAttribute("aria-current");
            }
        };

        if (reduce) {
            for (const node of reveals) node.classList.add("is-in");
        } else {
            for (const node of reveals) {
                const rect = node.getBoundingClientRect();
                if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
                    node.classList.add("is-in");
                }
            }
            document.documentElement.classList.add("enhance");
            revealObserver = new IntersectionObserver(
                (entries) => {
                    for (const entry of entries) {
                        if (!entry.isIntersecting) continue;
                        entry.target.classList.add("is-in");
                        revealObserver.unobserve(entry.target);
                    }
                },
                { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
            );
            for (const node of reveals) {
                if (!node.classList.contains("is-in")) revealObserver.observe(node);
            }
        }

        sectionObserver = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
                }
                let best = "";
                let bestRatio = 0;
                for (const [id, ratio] of ratios) {
                    if (ratio > bestRatio) {
                        best = id;
                        bestRatio = ratio;
                    }
                }
                setActive(best);
            },
            { rootMargin: "-28% 0px -52% 0px", threshold: [0.1, 0.25, 0.5, 0.75] },
        );
        for (const section of sections) sectionObserver.observe(section);

        const onScroll = () => {
            if (frame) return;
            frame = requestAnimationFrame(() => {
                frame = 0;
                const shift = Math.max(-14, Math.min(14, window.scrollY * 0.025));
                sheet?.style.setProperty("--grid-shift", `${shift}px`);
            });
        };
        if (!reduce) window.addEventListener("scroll", onScroll, { passive: true });

        return () => {
            revealObserver?.disconnect();
            sectionObserver.disconnect();
            window.removeEventListener("scroll", onScroll);
            cancelAnimationFrame(frame);
            for (const link of navLinks) {
                link.classList.remove("is-active");
                link.removeAttribute("aria-current");
            }
        };
    });
</script>

<svelte:head>
    <title>{pageTitle}</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
    <link
        href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&display=swap"
        rel="stylesheet"
    />
</svelte:head>

<div class="sheet">
    <a class="skip" href={slug ? `#/p/${slug}` : "#software"} onclick={skip}>Skip to {slug ? "content" : "work"}</a>

    <header class="bar">
        <div class="bar-inner">
            <a class="mark" href="#top">Luis Mauel</a>
            {#if project}
                <p class="sheet-id">{project.title}</p>
            {/if}
            <nav aria-label="Page">
                <a href="#software">Software</a>
                <a href="#hardware">Hardware</a>
                <a href="#practice">Tools</a>
                <a href="#contact">Contact</a>
                <a href={person.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href={person.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </nav>
        </div>
    </header>

    <main id="main" tabindex="-1">
        {#if project && detail}
            <div class="project wrap">
                <p class="crumbs">
                    <a href={`#${project.group}`}>← {project.groupLabel}</a>
                </p>
                <p class="kicker">{project.domain}</p>
                <div class="project-head">
                    <h1 id="project-title">{project.title}</h1>
                    <p class="stage"><span>Stage</span> {project.stage}</p>
                </div>
                <p class="lede">{detail.lede}</p>

                <dl class="facts">
                    {#each detail.facts as [label, value]}
                        <div>
                            <dt>{label}</dt>
                            <dd>{value}</dd>
                        </div>
                    {/each}
                </dl>

                {#if detail.diagrams}
                    <ServerDiagrams />
                {/if}

                {#if detail.map}
                    {@const map = detail.map}
                    <section class="block map-block" aria-labelledby="map-title">
                        <h2 id="map-title">{map.title}</h2>
                        <p class="map-note">{map.note}</p>
                        <div class="map">
                            <div class="map-col">
                                <p class="map-label">{map.inputs.label}</p>
                                <ul class="map-list">
                                    {#each map.inputs.items as item}
                                        <li>
                                            <strong>{item.count}</strong>
                                            <span>{item.name}<em>{item.detail}</em></span>
                                        </li>
                                    {/each}
                                </ul>
                            </div>
                            <div class="map-link" aria-hidden="true"></div>
                            <div class="map-col map-core">
                                <p class="map-label">{map.core.label}</p>
                                <p class="map-name">{map.core.title} <span>{map.core.version}</span></p>
                                <dl class="map-stats">
                                    {#each map.core.stats as [num, what]}
                                        <div><dt>{what}</dt><dd>{num}</dd></div>
                                    {/each}
                                </dl>
                                <ul class="map-parts">
                                    {#each map.core.parts as part}<li>{part}</li>{/each}
                                </ul>
                            </div>
                            <div class="map-link" aria-hidden="true"></div>
                            <div class="map-col">
                                <p class="map-label">{map.outputs.label}</p>
                                <ul class="map-list">
                                    {#each map.outputs.items as item}
                                        <li>
                                            <span>{item.name}<em>{item.detail}</em></span>
                                        </li>
                                    {/each}
                                </ul>
                            </div>
                        </div>
                        <dl class="map-base">
                            {#each map.base as [label, text]}
                                <div><dt>{label}</dt><dd>{text}</dd></div>
                            {/each}
                        </dl>
                    </section>
                {/if}

                {#if detail.minis}
                    <section class="block minis" aria-labelledby="minis-title">
                        <h2 id="minis-title">Smaller projects</h2>
                        <ul class="mini-list">
                            {#each detail.minis as mini}
                                <li>
                                    <div class="mini-head">
                                        <h3>{mini.title}</h3>
                                        <p class="stage"><span>Stage</span> {mini.stage}</p>
                                    </div>
                                    <p class="mini-text">{mini.text}</p>
                                    {#if mini.tags}<p class="tech">{mini.tags}</p>{/if}
                                </li>
                            {/each}
                        </ul>
                    </section>
                {/if}

                {#each detail.sections as block}
                    <section class="block">
                        <h2>{block.heading}</h2>
                        {#each block.paragraphs ?? [] as text}
                            <p>{text}</p>
                        {/each}
                        {#if block.items}
                            {#if block.ordered}
                                <ol>
                                    {#each block.items as item}<li>{item}</li>{/each}
                                </ol>
                            {:else}
                                <ul>
                                    {#each block.items as item}<li>{item}</li>{/each}
                                </ul>
                            {/if}
                        {/if}
                    </section>
                {/each}

                {#if detail.links.length}
                    <p class="source">
                        {#each detail.links as link}
                            <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>
                        {/each}
                    </p>
                {/if}

                {#if related.length}
                    <section class="block">
                        <h2>Related</h2>
                        <ul class="related">
                            {#each related as item}
                                <li><a href={`#/p/${item.slug}`}>{item.title}</a></li>
                            {/each}
                        </ul>
                    </section>
                {/if}

                <nav class="pager" aria-label="Projects">
                    {#if prev}
                        <a href={`#/p/${prev.slug}`}><span>← Previous</span>{prev.title}</a>
                    {:else}
                        <span></span>
                    {/if}
                    {#if next}
                        <a class="next" href={`#/p/${next.slug}`}><span>Next →</span>{next.title}</a>
                    {/if}
                </nav>
            </div>
        {:else}
        <section class="hero wrap" id="top" aria-labelledby="hero-title">
            <div class="hero-copy">
                <h1 id="hero-title">Software meets<br /><span>hardware</span><br />in the age of AI.</h1>
                <p class="position">{person.positioning}</p>
            </div>
            <a
                class="who"
                href={person.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Luis Mauel on GitHub: Software Developer, Data and AI, at BDO Belgium"
            >
                <picture>
                    <source srcset={person.avatar} type="image/webp" />
                    <img
                        class="avatar"
                        src={person.avatarFallback}
                        alt="Luis Mauel on GitHub"
                        width="460"
                        height="460"
                    />
                </picture>
                <span class="who-text">
                    <strong>Luis Mauel</strong>
                    <span>Software Developer, Data and AI · BDO Belgium</span>
                </span>
                <span class="who-go" aria-hidden="true">GitHub <i>↗</i></span>
            </a>
        </section>

        <section class="band wrap" id="software" aria-labelledby="software-title">
            <div class="band-head reveal" data-reveal>
                <h2 id="software-title">01 · Software</h2>
            </div>
            <ol>
                <li>
                    <article class="reveal" data-reveal>
                        <p class="idx">{bdo.index}</p>
                        <div class="body">
                            <div class="title-row">
                                <h3><a class="card-link" href={`#/p/${bdo.slug}`}>{bdo.title}</a></h3>
                                <p class="stage"><span>Stage</span> {bdo.stage}</p>
                            </div>
                            <p class="domain">{bdo.domain}</p>
                            <p class="summary">{bdo.body}</p>
                            <p class="tech">{bdo.tech}</p>
                            <p class="more" aria-hidden="true">Open page →</p>
                        </div>
                    </article>
                </li>
                {#each software as project}
                    <li>
                        <article class="reveal" data-reveal>
                            <p class="idx">{project.index}</p>
                            <div class="body">
                                <div class="title-row">
                                    <h3><a class="card-link" href={`#/p/${project.slug}`}>{project.title}</a></h3>
                                    <p class="stage"><span>Stage</span> {project.stage}</p>
                                </div>
                                <p class="domain">{project.domain}</p>
                                <p class="summary">{project.summary}</p>
                                <p class="more" aria-hidden="true">Open page →</p>
                                {#if project.href}
                                    <p class="source">
                                        <a href={project.href} target="_blank" rel="noopener noreferrer">{project.hrefLabel}</a>
                                    </p>
                                {/if}
                            </div>
                        </article>
                    </li>
                {/each}
            </ol>
        </section>

        <section class="band wrap" id="hardware" aria-labelledby="hardware-title">
            <div class="band-head reveal" data-reveal>
                <h2 id="hardware-title">02 · Hardware</h2>
                <p>
                    Software meets hardware where machines produce data. At home I work with ESP32 boards
                    and small circuits, to understand the hardware behind the data my software uses.
                </p>
            </div>
            <ol>
                {#each hardware as project}
                    <li>
                        <article class="reveal" data-reveal>
                            <p class="idx">{project.index}</p>
                            <div class="body">
                                <div class="title-row">
                                    <h3><a class="card-link" href={`#/p/${project.slug}`}>{project.title}</a></h3>
                                    <p class="stage"><span>Stage</span> {project.stage}</p>
                                </div>
                                <p class="domain">{project.domain}</p>
                                <p class="summary">{project.summary}</p>
                                <p class="more" aria-hidden="true">Open page →</p>
                            </div>
                        </article>
                    </li>
                {/each}
            </ol>
        </section>

        <section class="band wrap" id="practice" aria-labelledby="practice-title">
            <div class="band-head reveal" data-reveal>
                <h2 id="practice-title">03 · Tools</h2>
                <p>What I work with.</p>
            </div>
            <ul class="tools reveal" data-reveal>
                {#each practice as item}
                    <li>
                        <h3>{item.label}</h3>
                        <p>{item.value}</p>
                    </li>
                {/each}
            </ul>
        </section>

        <section class="band wrap" id="contact" aria-labelledby="contact-title">
            <div class="band-head reveal" data-reveal>
                <h2 id="contact-title">04 · Contact</h2>
            </div>
            <ul class="contact reveal" data-reveal>
                <li>
                    <a href={person.github} target="_blank" rel="noopener noreferrer">
                        <span>GitHub</span>
                        <strong>{person.githubLabel}</strong>
                    </a>
                </li>
                <li>
                    <a href={person.linkedin} target="_blank" rel="noopener noreferrer">
                        <span>LinkedIn</span>
                        <strong>{person.linkedinLabel}</strong>
                    </a>
                </li>
            </ul>
        </section>
        {/if}
    </main>

    <footer class="wrap">
        <p>© 2026 Luis Mauel</p>
        <p>@ScopeTV1</p>
        <p>Built with Svelte</p>
    </footer>
</div>

<style>
    .sheet {
        background-color: #071422;
        background-image:
            linear-gradient(rgba(154, 215, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(154, 215, 255, 0.05) 1px, transparent 1px),
            linear-gradient(rgba(154, 215, 255, 0.09) 1px, transparent 1px),
            linear-gradient(90deg, rgba(154, 215, 255, 0.09) 1px, transparent 1px);
        background-size: 24px 24px, 24px 24px, 120px 120px, 120px 120px;
        background-position:
            0 var(--grid-shift, 0px),
            var(--grid-shift, 0px) 0,
            0 calc(var(--grid-shift, 0px) * 0.45),
            calc(var(--grid-shift, 0px) * 0.45) 0;
        color: #e7f1f8;
        font-family: "IBM Plex Sans", "Segoe UI", sans-serif;
        font-size: 1.0625rem;
        line-height: 1.55;
        min-height: 100vh;
        overflow-wrap: break-word;
    }

    .wrap {
        margin-inline: auto;
        max-width: 1120px;
        padding-inline: clamp(16px, 4vw, 48px);
    }

    .skip {
        background: #071422;
        color: #9ad7ff;
        left: 16px;
        padding: 8px 12px;
        position: absolute;
        top: -48px;
        z-index: 30;
    }

    .skip:focus {
        top: 12px;
    }

    .bar {
        background: #071422;
        border-bottom: 1px solid rgba(154, 215, 255, 0.35);
        position: sticky;
        top: 0;
        z-index: 20;
    }

    .bar-inner {
        align-items: center;
        display: flex;
        flex-wrap: wrap;
        gap: 8px 20px;
        margin-inline: auto;
        max-width: 1120px;
        padding: 10px clamp(16px, 4vw, 48px);
    }

    .mark {
        font-weight: 600;
        letter-spacing: -0.03em;
        text-decoration: none;
    }

    .sheet-id,
    .kicker,
    .domain,
    .stage,
    .idx,
    .tools h3,
    .contact span,
    footer {
        font-family: "IBM Plex Mono", ui-monospace, monospace;
    }

    .sheet-id {
        color: #b7c9d6;
        font-size: 0.8125rem;
        margin: 0;
    }

    nav {
        display: flex;
        flex-wrap: wrap;
        gap: 0 4px;
        margin-left: auto;
    }

    nav a,
    .source a,
    .contact a {
        border-bottom: 1px solid transparent;
        color: #9ad7ff;
        display: inline-flex;
        align-items: center;
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        font-size: 0.8125rem;
        min-height: 44px;
        padding: 0 8px;
        text-decoration: none;
    }

    nav a:global(.is-active) {
        box-shadow: inset 0 -2px 0 #9ad7ff;
        color: #e7f1f8;
    }

    nav a:hover,
    .source a:hover,
    .contact a:hover {
        text-decoration: underline;
        text-underline-offset: 3px;
    }

    .hero {
        padding-bottom: 20px;
        padding-top: 36px;
    }

    .who {
        align-items: center;
        background: rgba(154, 215, 255, 0.04);
        border: 1px solid rgba(154, 215, 255, 0.35);
        border-radius: 18px;
        display: inline-flex;
        gap: 14px;
        margin-top: 24px;
        padding: 10px 20px 10px 10px;
        text-decoration: none;
        transition:
            background-color 0.25s ease,
            border-color 0.25s ease,
            box-shadow 0.25s ease,
            transform 0.25s ease;
    }
    .who picture {
        flex: none;
    }
    .who-text {
        display: grid;
        line-height: 1.3;
        min-width: 0;
    }
    .who-text strong {
        font-size: 1.15rem;
        font-weight: 600;
    }
    .who-text span {
        color: #b7c9d6;
    }
    .who-text span {
        font-size: 0.9375rem;
    }
    .who-go {
        color: #9ad7ff;
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        font-size: 0.8125rem;
        margin-left: 12px;
        white-space: nowrap;
    }
    .who-go i {
        display: inline-block;
        font-style: normal;
        transition: transform 0.25s ease;
    }
    .who:hover,
    .who:focus-visible {
        background: rgba(154, 215, 255, 0.1);
        border-color: #9ad7ff;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
        transform: translateY(-3px);
    }
    .who:hover .who-go i,
    .who:focus-visible .who-go i {
        transform: translate(3px, -3px);
    }
    .who:hover .avatar,
    .who:focus-visible .avatar {
        border-color: #9ad7ff;
    }
    .who:active {
        transform: translateY(0);
    }
    .who:focus-visible {
        outline: 2px solid #9ad7ff;
        outline-offset: 4px;
    }

    .avatar {
        aspect-ratio: 1;
        background: #0d2138;
        border: 1px solid rgba(154, 215, 255, 0.55);
        border-radius: 16px;
        display: block;
        height: 72px;
        object-fit: cover;
        object-position: center;
        width: 72px;
    }

    .kicker,
    .domain {
        color: #9ad7ff;
        font-size: 0.8125rem;
        letter-spacing: 0.08em;
        margin: 0 0 12px;
        text-transform: uppercase;
    }

    h1 {
        font-size: clamp(2.4rem, 8.5vw, 4.6rem);
        font-weight: 600;
        letter-spacing: -0.045em;
        line-height: 0.92;
        margin: 0;
    }

    h1 span {
        color: #9ad7ff;
    }

    .position {
        margin: 0;
        max-width: 40rem;
    }


    .position {
        margin-top: 20px;
    }

    .summary,
    .tech {
        color: #d5e4ee;
        margin: 10px 0 0;
        max-width: 44rem;
    }


    dt {
        color: #b7c9d6;
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        font-size: 0.8125rem;
    }

    dd {
        margin: 0;
    }

    .band {
        padding-top: 28px;
    }

    .band-head {
        border-top: 1px solid rgba(154, 215, 255, 0.45);
        padding-top: 16px;
    }

    h2 {
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        font-size: 0.95rem;
        font-weight: 500;
        letter-spacing: 0.08em;
        margin: 0;
        text-transform: uppercase;
    }

    .band-head p {
        color: #b7c9d6;
        margin: 8px 0 0;
        max-width: 40rem;
    }

    ol,
    .tools,
    .contact {
        list-style: none;
        margin: 0;
        padding: 0;
    }

    article {
        border-bottom: 1px solid rgba(154, 215, 255, 0.22);
        display: grid;
        gap: 8px 16px;
        grid-template-columns: auto minmax(0, 1fr);
        padding: 18px 0 20px;
        position: relative;
    }

    article::after {
        background: #9ad7ff;
        bottom: 0;
        content: "";
        height: 2px;
        left: 0;
        position: absolute;
        right: 0;
        transform: scaleX(0);
        transform-origin: left center;
        transition: transform 0.4s ease;
    }

    article:hover::after,
    article:focus-visible::after,
    article:focus-within::after {
        transform: scaleX(1);
    }

    article:hover .idx,
    article:focus-visible .idx,
    article:focus-within .idx {
        color: #e7f1f8;
    }

    .idx {
        color: #9ad7ff;
        font-size: 0.875rem;
        margin: 4px 0 0;
    }

    .title-row {
        align-items: center;
        display: flex;
        flex-wrap: wrap;
        gap: 8px 16px;
        justify-content: space-between;
    }

    h3 {
        font-size: clamp(1.35rem, 2vw, 1.7rem);
        font-weight: 600;
        letter-spacing: -0.03em;
        line-height: 1.2;
        margin: 0;
    }

    .domain {
        margin: 6px 0 0;
    }

    .stage {
        border: 1px solid rgba(154, 215, 255, 0.4);
        color: #e7f1f8;
        font-size: 0.8125rem;
        letter-spacing: 0.04em;
        margin: 0;
        padding: 5px 8px;
        white-space: nowrap;
    }

    .stage span {
        color: #9ad7ff;
        margin-right: 6px;
    }

    .tech {
        color: #9ad7ff;
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        font-size: 0.8125rem;
        margin: 8px 0 0;
    }

    .source {
        margin: 12px 0 0;
    }

    .tools {
        display: grid;
        gap: 12px;
        margin-top: 8px;
    }

    .tools li {
        border-top: 1px solid rgba(154, 215, 255, 0.22);
        padding: 12px 0;
    }

    .tools h3 {
        color: #9ad7ff;
        font-size: 0.8125rem;
        font-weight: 500;
        letter-spacing: 0.08em;
        margin: 0 0 6px;
        text-transform: uppercase;
    }

    .tools p {
        margin: 0;
    }

    .contact {
        display: grid;
        gap: 12px;
        margin-top: 8px;
    }

    .contact a {
        border: 1px solid rgba(154, 215, 255, 0.45);
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 4px;
        min-height: 44px;
        padding: 14px 16px;
        width: 100%;
    }

    .contact strong {
        color: #e7f1f8;
        font-family: "IBM Plex Sans", "Segoe UI", sans-serif;
        font-size: 1.15rem;
        font-weight: 600;
    }

    footer {
        color: #b7c9d6;
        display: flex;
        flex-wrap: wrap;
        font-size: 0.8125rem;
        gap: 8px 20px;
        margin-top: 12px;
        padding-bottom: 48px;
        padding-top: 22px;
    }

    footer p {
        margin: 0;
    }

    section {
        scroll-margin-top: 11.5rem;
    }

    .card-link {
        color: inherit;
        text-decoration: none;
    }
    .card-link::after {
        content: "";
        inset: 0;
        position: absolute;
    }
    .card-link:hover {
        color: #9ad7ff;
    }
    .card-link:focus-visible {
        outline: none;
    }
    article:has(.card-link:focus-visible) {
        outline: 2px solid #9ad7ff;
        outline-offset: 4px;
    }
    .source a {
        position: relative;
        z-index: 1;
    }
    .more {
        color: #9ad7ff;
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        font-size: 0.8125rem;
        margin: 12px 0 0;
    }
    article:hover .more,
    article:focus-within .more {
        text-decoration: underline;
        text-underline-offset: 3px;
    }
    .project {
        padding-bottom: 24px;
        padding-top: 28px;
    }
    .crumbs {
        margin: 0 0 18px;
    }
    .crumbs a,
    .related a,
    .pager a {
        color: #9ad7ff;
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        font-size: 0.8125rem;
        text-decoration: none;
    }
    .crumbs a {
        align-items: center;
        display: inline-flex;
        min-height: 44px;
    }
    .crumbs a:hover,
    .related a:hover {
        text-decoration: underline;
        text-underline-offset: 3px;
    }
    .project-head {
        align-items: flex-end;
        display: flex;
        flex-wrap: wrap;
        gap: 12px 24px;
        justify-content: space-between;
    }
    .project h1 {
        font-size: clamp(2.2rem, 6vw, 4rem);
        line-height: 1;
    }
    .lede {
        color: #e7f1f8;
        font-size: 1.2rem;
        line-height: 1.5;
        margin: 22px 0 0;
        max-width: 46rem;
    }
    .facts {
        border: 1px solid rgba(154, 215, 255, 0.45);
        display: grid;
        margin: 28px 0 0;
        padding: 6px 16px;
    }
    .facts > div {
        border-top: 1px solid rgba(154, 215, 255, 0.22);
        display: grid;
        gap: 2px 16px;
        padding: 10px 0;
    }
    .facts > div:first-child {
        border-top: 0;
    }
    .block {
        margin-top: 36px;
        max-width: 46rem;
    }
    .block p {
        color: #d5e4ee;
        margin: 12px 0 0;
    }
    .block ul,
    .block ol {
        color: #d5e4ee;
        margin: 12px 0 0;
        padding-left: 1.3rem;
    }
    .block ul {
        list-style: square;
    }
    .block ol {
        list-style: decimal;
    }
    .block li {
        margin-top: 8px;
        padding-left: 4px;
    }
    .block li::marker {
        color: #9ad7ff;
    }
    .block ul.related {
        display: flex;
        flex-wrap: wrap;
        gap: 8px 8px;
        list-style: none;
        padding: 0;
    }
    .block ul.related li {
        margin: 0;
        padding: 0;
    }
    .related a {
        align-items: center;
        border: 1px solid rgba(154, 215, 255, 0.45);
        display: inline-flex;
        min-height: 44px;
        padding: 0 14px;
    }
    .project > .source {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 24px;
    }
    .pager {
        border-top: 1px solid rgba(154, 215, 255, 0.45);
        display: grid;
        gap: 12px;
        grid-template-columns: 1fr 1fr;
        margin: 48px 0 0;
        padding-top: 16px;
    }
    .pager a {
        color: #e7f1f8;
        display: block;
        font-family: "IBM Plex Sans", "Segoe UI", sans-serif;
        font-size: 1.1rem;
        font-weight: 600;
        padding: 6px 0;
    }
    .pager a span {
        color: #9ad7ff;
        display: block;
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        font-size: 0.8125rem;
        font-weight: 400;
    }
    .pager a:hover {
        color: #9ad7ff;
    }
    .pager .next {
        grid-column: 2;
        text-align: right;
    }
    .block.map-block {
        max-width: none;
    }
    .block.minis {
        max-width: none;
    }
    .block ul.mini-list {
        list-style: none;
        margin: 12px 0 0;
        padding: 0;
    }
    .mini-list li {
        border: 1px solid rgba(154, 215, 255, 0.45);
        margin: 0 0 12px;
        padding: 14px 16px 16px;
    }
    .mini-head {
        align-items: center;
        display: flex;
        flex-wrap: wrap;
        gap: 8px 16px;
        justify-content: space-between;
    }
    .block p.mini-text {
        margin-top: 8px;
        max-width: 46rem;
    }
    .map-note {
        color: #b7c9d6;
        font-size: 0.9375rem;
    }
    .map {
        align-items: stretch;
        display: grid;
        gap: 12px;
        grid-template-columns: minmax(0, 1fr);
        margin-top: 18px;
    }
    .map-col {
        border: 1px solid rgba(154, 215, 255, 0.45);
        padding: 14px 16px 16px;
    }
    .map-core {
        background: rgba(154, 215, 255, 0.06);
        border-color: #9ad7ff;
    }
    .map-label {
        color: #9ad7ff !important;
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        font-size: 0.8125rem;
        letter-spacing: 0.08em;
        margin: 0 0 10px !important;
        text-transform: uppercase;
    }
    .block ul.map-list,
    .block ul.map-parts {
        list-style: none;
        margin: 0;
        padding: 0;
    }
    .map-list li {
        align-items: baseline;
        border-top: 1px solid rgba(154, 215, 255, 0.22);
        display: flex;
        gap: 12px;
        margin: 0;
        padding: 9px 0;
    }
    .map-list li:first-child {
        border-top: 0;
        padding-top: 0;
    }
    .map-list strong {
        color: #9ad7ff;
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        font-size: 1.1rem;
        min-width: 1.6rem;
        text-align: right;
    }
    .map-list span {
        color: #e7f1f8;
        display: grid;
    }
    .map-list em {
        color: #b7c9d6;
        font-size: 0.875rem;
        font-style: normal;
    }
    .block p.map-name {
        color: #e7f1f8;
        font-size: 1.35rem;
        font-weight: 600;
        letter-spacing: -0.02em;
        margin: 0;
    }
    .map-name span {
        color: #9ad7ff;
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        font-size: 0.8125rem;
        font-weight: 400;
    }
    .map-stats {
        display: grid;
        gap: 8px;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        margin: 14px 0;
    }
    .map-stats > div {
        border: 1px solid rgba(154, 215, 255, 0.3);
        padding: 8px 10px;
    }
    .map-stats dt {
        font-size: 0.75rem;
        order: 2;
    }
    .map-stats > div {
        display: flex;
        flex-direction: column;
    }
    .map-stats dd {
        color: #e7f1f8;
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        font-size: 1.35rem;
        order: 1;
    }
    .map-parts li {
        color: #d5e4ee;
        font-size: 0.9375rem;
        margin: 0;
        padding: 6px 0 6px 14px;
        position: relative;
    }
    .map-parts li::before {
        color: #9ad7ff;
        content: "+";
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        left: 0;
        position: absolute;
    }
    .map-link {
        align-self: center;
        color: #9ad7ff;
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        height: 24px;
        justify-self: center;
        position: relative;
        width: 2px;
    }
    .map-link::before {
        border-left: 2px dashed rgba(154, 215, 255, 0.6);
        content: "";
        height: 100%;
        left: 0;
        position: absolute;
    }
    .map-link::after {
        content: "↓";
        font-size: 0.9rem;
        left: -4px;
        position: absolute;
        top: 100%;
        transform: translateY(-60%);
    }
    .map-base {
        border-top: 1px solid rgba(154, 215, 255, 0.45);
        display: grid;
        gap: 0;
        margin: 18px 0 0;
    }
    .map-base > div {
        border-bottom: 1px solid rgba(154, 215, 255, 0.22);
        display: grid;
        gap: 2px 16px;
        padding: 10px 0;
    }
    .map-base dd {
        color: #d5e4ee;
    }
    @media (max-width: 560px) {
        nav {
            gap: 0;
            justify-content: space-between;
            margin-left: 0;
            width: 100%;
        }
        nav a {
            font-size: 0.6875rem;
            padding: 0 2px;
        }
    }

    @media (min-width: 720px) {
        .map-base > div {
            grid-template-columns: 8rem minmax(0, 1fr);
        }
        .facts > div {
            grid-template-columns: 11rem minmax(0, 1fr);
        }

        .tools {
            grid-template-columns: 1fr 1fr;
        }

        .contact {
            grid-template-columns: 1fr 1fr;
        }
    }

    @media (min-width: 960px) {
        .map {
            grid-template-columns: minmax(0, 1fr) 36px minmax(0, 1.25fr) 36px minmax(0, 1fr);
        }
        .map-link {
            height: 2px;
            width: 100%;
        }
        .map-link::before {
            border-left: 0;
            border-top: 2px dashed rgba(154, 215, 255, 0.6);
            height: 0;
            width: 100%;
        }
        .map-link::after {
            content: "→";
            left: auto;
            right: -2px;
            top: -0.65em;
            transform: none;
        }
    }
    @media (min-width: 900px) {
        .hero {
            align-items: center;
            display: grid;
            gap: 56px;
            grid-template-columns: minmax(0, 1fr) 280px;
            padding-bottom: 36px;
            padding-top: 56px;
        }
        .who {
            align-items: stretch;
            border-radius: 20px;
            display: grid;
            gap: 14px 0;
            grid-template-columns: minmax(0, 1fr) auto;
            margin-top: 0;
            padding: 12px 12px 16px;
        }
        .who picture {
            grid-column: 1 / -1;
        }
        .who-text {
            display: contents;
            padding-left: 0;
        }
        .who-text strong {
            grid-column: 1;
            padding-left: 4px;
        }
        .who-text span {
            grid-column: 1 / -1;
            grid-row: 3;
            padding-left: 4px;
        }
        .who .avatar {
            aspect-ratio: 1;
            border-radius: 12px;
            height: auto;
            object-position: 50% 70%;
            width: 100%;
        }
        .who-go {
            align-self: center;
            grid-column: 2;
            grid-row: 2;
            margin: 0;
            padding-right: 4px;
        }
    }

    @media (min-width: 1500px) {
        .sheet {
            font-size: 1.1875rem;
        }
        .wrap,
        .bar-inner {
            max-width: 1360px;
        }
        .hero {
            grid-template-columns: minmax(0, 1fr) 300px;
            padding-top: 80px;
        }
        .hero h1 {
            font-size: 6rem;
        }
        .band-head p,
        .summary,
        .tech,
        .position {
            max-width: 52rem;
        }
    }

    @media (min-width: 1000px) {
        section {
            scroll-margin-top: 6rem;
        }

        .tools {
            grid-template-columns: 1fr 1fr 1fr;
        }
    }
</style>
