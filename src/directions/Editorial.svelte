<script>
    import { person, hardware, software } from "../content.js";

    const lead = hardware[0];
    const rest = hardware.slice(1);
</script>

<svelte:head>
    <title>Luis Mauel — Editorial</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
    <link
        href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,560;9..144,640&family=Source+Sans+3:wght@400;600&display=swap"
        rel="stylesheet"
    />
    <style>
        body {
            background: #f3efe6;
            color-scheme: light;
        }
    </style>
</svelte:head>

<div class="page">
    <header class="bar">
        <a class="name" href="#top">Luis Mauel</a>
        <nav aria-label="Page">
            <a href="./">Directions</a>
            <a href="#work">Work</a>
            <a href={person.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </nav>
    </header>

    <section class="hero" id="top" aria-labelledby="hero-title">
        <div>
            <p class="eyebrow">{person.tagline}</p>
            <h1 id="hero-title">The <em>in-between</em> of hardware and software.</h1>
            <p class="position">{person.positioning}</p>
            <p class="deck">{person.deck}</p>
        </div>
        <figure>
            <img
                src={person.portrait}
                alt={person.portraitAlt}
                width="1200"
                height="1200"
            />
            <figcaption>Field photograph · not a project still</figcaption>
        </figure>
    </section>

    <section class="work" id="work" aria-labelledby="work-title">
        <header class="section-head">
            <h2 id="work-title">Hardware, first.</h2>
            <p>Four builds. Only one has a working bench result, and nothing has flown.</p>
        </header>

        <article class="lead">
            <p class="index">{lead.index}</p>
            <div>
                <p class="status">{lead.honesty}</p>
                <h3>{lead.title}</h3>
                <p class="domain">{lead.domain}</p>
                <p>{lead.summary}</p>
                <ul>
                    {#each lead.points as point}
                        <li>{point}</li>
                    {/each}
                </ul>
                <p class="todo"><span>TODO</span> {lead.todo}</p>
            </div>
        </article>

        <div class="grid">
            {#each rest as project}
                <article>
                    <p class="index">{project.index}</p>
                    <p class="status">{project.honesty}</p>
                    <h3>{project.title}</h3>
                    <p class="domain">{project.domain}</p>
                    <p>{project.summary}</p>
                    {#if project.points.length}
                        <ul>
                            {#each project.points as point}
                                <li>{point}</li>
                            {/each}
                        </ul>
                    {/if}
                    <p class="todo"><span>TODO</span> {project.todo}</p>
                </article>
            {/each}
        </div>
    </section>

    <section class="software" aria-labelledby="software-title">
        <header class="section-head">
            <h2 id="software-title">Software, in balance.</h2>
            <p>The other half of the bench: a live site, a thesis, and a home server.</p>
        </header>
        <div class="grid">
            {#each software as project}
                <article>
                    <p class="index">{project.index}</p>
                    <p class="status">{project.honesty}</p>
                    <h3>{project.title}</h3>
                    <p class="domain">{project.domain}</p>
                    <p>{project.summary}</p>
                    {#if project.href}
                        <p class="source">
                            <a href={project.href} target="_blank" rel="noreferrer">{project.hrefLabel}</a>
                        </p>
                    {/if}
                    <p class="todo"><span>TODO</span> {project.todo}</p>
                </article>
            {/each}
        </div>
    </section>

    <footer>
        <p>© 2026 Luis Mauel · @ScopeTV1</p>
        <p>A direction for review, not the final site.</p>
    </footer>
</div>

<style>
    .page {
        background: #f3efe6;
        color: #1a1814;
        font-family: "Source Sans 3", "Segoe UI", sans-serif;
        font-size: 1.05rem;
        line-height: 1.5;
        min-height: 100vh;
        padding: 22px clamp(16px, 4vw, 56px) 72px;
    }

    .bar,
    .hero,
    .work,
    .software,
    footer {
        margin-inline: auto;
        max-width: 1080px;
    }

    .bar {
        align-items: center;
        display: flex;
        flex-wrap: wrap;
        gap: 12px 24px;
        padding-bottom: 18px;
    }

    .name {
        font-family: Fraunces, Georgia, serif;
        font-size: 1.35rem;
        font-weight: 560;
        letter-spacing: -0.03em;
        text-decoration: none;
    }

    nav {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 18px;
        margin-left: auto;
    }

    nav a,
    .source a {
        color: #8f1d1d;
        min-height: 44px;
        display: inline-flex;
        align-items: center;
        font-weight: 600;
        text-decoration-thickness: 1px;
        text-underline-offset: 3px;
    }

    a:focus-visible {
        outline: 2px solid #8f1d1d;
        outline-offset: 3px;
    }

    .hero {
        display: grid;
        gap: 36px;
        padding: 28px 0 20px;
    }

    .eyebrow,
    .domain,
    .status,
    .index,
    .todo span {
        font-size: 0.78rem;
        font-weight: 600;
        letter-spacing: 0.08em;
        text-transform: uppercase;
    }

    .eyebrow {
        color: #8f1d1d;
        margin: 0 0 14px;
    }

    h1 {
        font-family: Fraunces, Georgia, serif;
        font-size: clamp(2.8rem, 6.4vw, 5.5rem);
        font-weight: 560;
        letter-spacing: -0.035em;
        line-height: 0.98;
        margin: 0;
        max-width: 16ch;
    }

    h1 em {
        color: #8f1d1d;
        font-style: italic;
        font-weight: 560;
    }

    .position {
        font-size: 1.2rem;
        margin: 22px 0 8px;
        max-width: 38rem;
    }

    .deck {
        color: #3f3a34;
        margin: 0;
        max-width: 40rem;
    }

    figure {
        margin: 0;
    }

    img {
        aspect-ratio: 4 / 5;
        object-fit: cover;
        object-position: center 62%;
        width: 100%;
    }

    figcaption,
    .domain,
    .status {
        color: #3f3a34;
    }

    figcaption {
        font-size: 0.85rem;
        margin-top: 8px;
    }

    .section-head {
        border-top: 1px solid #1a1814;
        margin-top: 18px;
        padding-top: 22px;
    }

    h2 {
        font-family: Fraunces, Georgia, serif;
        font-size: clamp(2rem, 4vw, 3rem);
        font-weight: 560;
        letter-spacing: -0.03em;
        margin: 0 0 8px;
    }

    .section-head p {
        margin: 0 0 8px;
        max-width: 36rem;
    }

    .lead,
    .grid article {
        border-top: 1px solid #cfc6b8;
        padding: 18px 0 8px;
    }

    .lead {
        display: grid;
        gap: 8px 28px;
        margin-top: 12px;
    }

    .index {
        color: #8f1d1d;
        margin: 0;
    }

    h3 {
        font-family: Fraunces, Georgia, serif;
        font-size: clamp(1.7rem, 3vw, 2.4rem);
        font-weight: 560;
        letter-spacing: -0.03em;
        line-height: 1.05;
        margin: 4px 0;
    }

    .domain,
    .status {
        margin: 0;
    }

    .status {
        margin-top: 8px;
    }

    ul {
        margin: 10px 0 0;
        padding-left: 1.1rem;
    }

    .source {
        margin: 10px 0 0;
    }

    .todo {
        margin: 14px 0 8px;
    }

    .todo span {
        color: #8f1d1d;
        margin-right: 8px;
    }

    .grid {
        display: grid;
        gap: 8px 28px;
    }

    .software {
        margin-top: 28px;
    }

    footer {
        border-top: 1px solid #1a1814;
        color: #3f3a34;
        display: flex;
        flex-wrap: wrap;
        gap: 8px 24px;
        justify-content: space-between;
        margin-top: 36px;
        padding-top: 16px;
    }

    footer p {
        margin: 0;
    }

    @media (min-width: 860px) {
        .hero {
            grid-template-columns: minmax(0, 1.35fr) minmax(220px, 0.62fr);
            align-items: end;
            gap: 48px;
        }

        .lead {
            grid-template-columns: 4rem minmax(0, 1fr);
        }

        .grid {
            grid-template-columns: 1fr 1fr 1fr;
        }
    }
</style>
