<script>
    import { person, hardware, bdo, software, practice } from "./content.js";
</script>

<svelte:head>
    <title>Luis Mauel — ScopeTV1</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
    <link
        href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&display=swap"
        rel="stylesheet"
    />
</svelte:head>

<div class="sheet">
    <a class="skip" href="#hardware">Skip to work</a>

    <header class="bar">
        <div class="bar-inner">
            <a class="mark" href="#top">Luis Mauel</a>
            <p class="sheet-id">Sheet 01 · Hardware / software</p>
            <nav aria-label="Page">
                <a href="#hardware">Hardware</a>
                <a href="#software">Software</a>
                <a href="#practice">Practice</a>
                <a href="#contact">Contact</a>
                <a href={person.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href={person.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </nav>
        </div>
    </header>

    <main>
        <section class="hero wrap" id="top" aria-labelledby="hero-title">
            <div class="hero-copy">
                <a
                    class="avatar-link"
                    href={person.github}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <picture>
                        <source srcset={person.avatar} type="image/webp" />
                        <img
                            class="avatar"
                            src={person.avatarFallback}
                            alt="Luis Mauel on GitHub"
                            width="320"
                            height="320"
                        />
                    </picture>
                </a>
                <p class="kicker">Plate 01 · Hardware first</p>
                <h1 id="hero-title">Make the<br />concept<br /><span>reality.</span></h1>
                <p class="role">{person.role}</p>
                <p class="position">{person.positioning}</p>
                <p class="deck">{person.status}</p>
            </div>
            <aside class="spec" aria-label="Status">
                <p class="spec-label">Title block</p>
                <dl>
                    <div>
                        <dt>Employer</dt>
                        <dd>BDO Belgium</dd>
                    </div>
                    <div>
                        <dt>Role</dt>
                        <dd>Software Engineer</dd>
                    </div>
                    <div>
                        <dt>First build</dt>
                        <dd>Recon Plane</dd>
                    </div>
                    <div>
                        <dt>Stage</dt>
                        <dd>Design</dd>
                    </div>
                </dl>
            </aside>
        </section>

        <section class="band wrap" id="hardware" aria-labelledby="hardware-title">
            <div class="band-head">
                <h2 id="hardware-title">02 · Hardware</h2>
                <p>Drawn airframes, and one bench-tested circuit.</p>
            </div>
            <ol>
                {#each hardware as project}
                    <li>
                        <article>
                            <p class="idx">{project.index}</p>
                            <div class="body">
                                <div class="title-row">
                                    <h3>{project.title}</h3>
                                    <p class="stage"><span>Stage</span> {project.stage}</p>
                                </div>
                                <p class="domain">{project.domain}</p>
                                <p class="summary">{project.summary}</p>
                            </div>
                        </article>
                    </li>
                {/each}
            </ol>
        </section>

        <section class="band wrap" id="software" aria-labelledby="software-title">
            <div class="band-head">
                <h2 id="software-title">03 · Software</h2>
                <p>In balance with the hardware. Work first, then own projects.</p>
            </div>
            <ol>
                <li>
                    <article>
                        <p class="idx">{bdo.index}</p>
                        <div class="body">
                            <div class="title-row">
                                <h3>{bdo.title}</h3>
                                <p class="stage"><span>Stage</span> {bdo.stage}</p>
                            </div>
                            <p class="domain">{bdo.domain}</p>
                            <p class="summary">{bdo.body}</p>
                            <p class="tech">{bdo.tech}</p>
                        </div>
                    </article>
                </li>
                {#each software as project}
                    <li>
                        <article>
                            <p class="idx">{project.index}</p>
                            <div class="body">
                                <div class="title-row">
                                    <h3>{project.title}</h3>
                                    <p class="stage"><span>Stage</span> {project.stage}</p>
                                </div>
                                <p class="domain">{project.domain}</p>
                                <p class="summary">{project.summary}</p>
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

        <section class="band wrap" id="practice" aria-labelledby="practice-title">
            <div class="band-head">
                <h2 id="practice-title">04 · Practice</h2>
                <p>Tools on my own builds.</p>
            </div>
            <ul class="tools">
                {#each practice as item}
                    <li>
                        <h3>{item.label}</h3>
                        <p>{item.value}</p>
                    </li>
                {/each}
            </ul>
        </section>

        <section class="band wrap" id="contact" aria-labelledby="contact-title">
            <div class="band-head">
                <h2 id="contact-title">05 · Contact</h2>
            </div>
            <ul class="contact">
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
    .spec-label,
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
        color: #9ad7ff;
        display: inline-flex;
        align-items: center;
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        font-size: 0.8125rem;
        min-height: 44px;
        padding: 0 8px;
        text-decoration: none;
    }

    nav a:hover,
    .source a:hover,
    .contact a:hover {
        text-decoration: underline;
        text-underline-offset: 3px;
    }

    .hero {
        display: grid;
        gap: 28px;
        padding-bottom: 12px;
        padding-top: 36px;
    }

    .avatar-link {
        border-radius: 18px;
        display: block;
        height: 96px;
        line-height: 0;
        margin: 0 0 20px;
        width: 96px;
    }

    .avatar {
        aspect-ratio: 1;
        background: #0d2138;
        border: 1px solid rgba(154, 215, 255, 0.55);
        border-radius: 16px;
        display: block;
        height: 96px;
        object-fit: cover;
        object-position: center;
        width: 96px;
    }

    .avatar-link:hover .avatar,
    .avatar-link:focus-visible .avatar {
        border-color: #9ad7ff;
        box-shadow: 0 0 0 4px rgba(154, 215, 255, 0.35);
    }

    .avatar-link:focus-visible {
        outline: 2px solid #9ad7ff;
        outline-offset: 4px;
    }

    .kicker,
    .spec-label,
    .domain {
        color: #9ad7ff;
        font-size: 0.8125rem;
        letter-spacing: 0.08em;
        margin: 0 0 12px;
        text-transform: uppercase;
    }

    h1 {
        font-size: clamp(2.8rem, 7vw, 5.6rem);
        font-weight: 600;
        letter-spacing: -0.045em;
        line-height: 0.92;
        margin: 0;
    }

    h1 span {
        color: #9ad7ff;
    }

    .role,
    .position {
        margin: 0;
        max-width: 40rem;
    }

    .role {
        font-size: 1.2rem;
        font-weight: 600;
        margin-top: 22px;
    }

    .position {
        margin-top: 8px;
    }

    .deck,
    .summary,
    .tech {
        color: #d5e4ee;
        margin: 10px 0 0;
        max-width: 44rem;
    }

    .spec {
        border: 1px solid rgba(154, 215, 255, 0.45);
        margin-top: 16px;
        padding: 14px 14px 6px;
    }

    .spec dl {
        margin: 0;
    }

    .spec div {
        border-top: 1px solid rgba(154, 215, 255, 0.22);
        display: grid;
        gap: 2px;
        padding: 10px 0;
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

    @media (min-width: 720px) {
        .spec div {
            grid-template-columns: 9.5rem minmax(0, 1fr);
            gap: 8px;
        }

        .avatar-link,
        .avatar {
            height: 112px;
            width: 112px;
        }

        .tools {
            grid-template-columns: 1fr 1fr;
        }

        .contact {
            grid-template-columns: 1fr 1fr;
        }
    }

    @media (min-width: 1000px) {
        .hero {
            align-items: start;
            grid-template-columns: minmax(0, 1.4fr) minmax(280px, 24rem);
            gap: 48px;
        }

        .avatar-link,
        .avatar {
            height: 128px;
            width: 128px;
        }

        .spec {
            margin-top: 0;
        }

        section {
            scroll-margin-top: 6rem;
        }

        .tools {
            grid-template-columns: 1fr 1fr 1fr;
        }
    }
</style>
