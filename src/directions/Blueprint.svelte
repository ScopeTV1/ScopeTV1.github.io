<script>
    import { person, hardware, software } from "../content.js";
</script>

<svelte:head>
    <title>Luis Mauel — Blueprint</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
    <link
        href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@500;600&display=swap"
        rel="stylesheet"
    />
    <style>
        body {
            background: #071422;
            color-scheme: dark;
        }
    </style>
</svelte:head>

<div class="sheet">
    <header class="bar">
        <a class="mark" href="#top">Luis Mauel</a>
        <p class="sheet-id">Sheet 01 · Hardware / software</p>
        <nav aria-label="Sheet">
            <a href="./">Directions</a>
            <a href="#work">Work</a>
            <a href={person.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </nav>
    </header>

    <section class="hero" id="top" aria-labelledby="hero-title">
        <div class="hero-copy">
            <p class="kicker">Plate 01 · Hardware first</p>
            <h1 id="hero-title">
                Make the<br />concept<br /><span>reality.</span>
            </h1>
            <p class="position">{person.positioning}</p>
            <p class="deck">{person.deck}</p>
        </div>
        <aside class="spec" aria-label="Current programme status">
            <p class="spec-label">Status block</p>
            <dl>
                <div>
                    <dt>Aim</dt>
                    <dd>Hardware and software, in between</dd>
                </div>
                <div>
                    <dt>First build</dt>
                    <dd>Recon Plane</dd>
                </div>
                <div>
                    <dt>Ordered</dt>
                    <dd>Nothing</dd>
                </div>
                <div>
                    <dt>Printed fuselage</dt>
                    <dd>Not yet</dd>
                </div>
                <div>
                    <dt>Flown</dt>
                    <dd>No</dd>
                </div>
            </dl>
        </aside>
    </section>

    <section class="work" id="work" aria-labelledby="work-title">
        <div class="work-head">
            <h2 id="work-title">02 · Work</h2>
            <p>Hardware leads. Software stays on the same sheet.</p>
        </div>

        <h3 class="group">Hardware</h3>
        <ol>
            {#each hardware as project}
                <li>
                    <article class:paused={project.status === "Paused"}>
                        <p class="idx">{project.index}</p>
                        <div class="body">
                            <div class="title-row">
                                <h4>{project.title}</h4>
                                <p class="domain">{project.domain}</p>
                            </div>
                            <p class="honesty">{project.honesty}</p>
                            <p class="summary">{project.summary}</p>
                            {#if project.points.length}
                                <ul>
                                    {#each project.points as point}
                                        <li>{point}</li>
                                    {/each}
                                </ul>
                            {/if}
                            <p class="todo"><span>TODO</span> {project.todo}</p>
                        </div>
                        <p class="stamp">{project.status}</p>
                    </article>
                </li>
            {/each}
        </ol>

        <h3 class="group">Software · in balance</h3>
        <ol>
            {#each software as project}
                <li>
                    <article>
                        <p class="idx">{project.index}</p>
                        <div class="body">
                            <div class="title-row">
                                <h4>{project.title}</h4>
                                <p class="domain">{project.domain}</p>
                            </div>
                            <p class="honesty">{project.honesty}</p>
                            <p class="summary">{project.summary}</p>
                            {#if project.href}
                                <p class="source">
                                    <a href={project.href} target="_blank" rel="noreferrer">{project.hrefLabel}</a>
                                </p>
                            {/if}
                            <p class="todo"><span>TODO</span> {project.todo}</p>
                        </div>
                        <p class="stamp">{project.status}</p>
                    </article>
                </li>
            {/each}
        </ol>
    </section>

    <footer>
        <p>© 2026 Luis Mauel</p>
        <p>@ScopeTV1</p>
        <p>Directions for review, not a final sheet.</p>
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
        min-height: 100vh;
        padding: 22px clamp(16px, 4vw, 48px) 64px;
    }

    .bar,
    .hero,
    .work,
    footer {
        margin-inline: auto;
        max-width: 1120px;
    }

    .bar {
        align-items: center;
        border-bottom: 1px solid rgba(154, 215, 255, 0.35);
        display: flex;
        flex-wrap: wrap;
        gap: 10px 22px;
        padding-bottom: 14px;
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
    .honesty,
    .stamp,
    .idx,
    .group,
    .todo span,
    footer {
        font-family: "IBM Plex Mono", ui-monospace, monospace;
    }

    .sheet-id {
        color: #b7c9d6;
        font-size: 0.78rem;
        margin: 0;
    }

    nav {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 16px;
        margin-left: auto;
    }

    nav a,
    .source a {
        color: #9ad7ff;
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        font-size: 0.78rem;
        min-height: 44px;
        display: inline-flex;
        align-items: center;
        text-decoration: none;
    }

    nav a:hover,
    .source a:hover {
        text-decoration: underline;
    }

    a:focus-visible {
        outline: 2px solid #9ad7ff;
        outline-offset: 3px;
    }

    .hero {
        display: grid;
        gap: 28px;
        padding: 48px 0 36px;
    }

    .kicker,
    .spec-label,
    .domain {
        color: #9ad7ff;
        font-size: 0.75rem;
        letter-spacing: 0.08em;
        margin: 0 0 12px;
        text-transform: uppercase;
    }

    h1 {
        font-size: clamp(3.1rem, 8vw, 6.6rem);
        font-weight: 600;
        letter-spacing: -0.045em;
        line-height: 0.9;
        margin: 0;
    }

    h1 span {
        color: #9ad7ff;
    }

    .position {
        font-size: 1.05rem;
        margin: 22px 0 8px;
        max-width: 38rem;
    }

    .deck,
    .summary {
        color: #d5e4ee;
        line-height: 1.55;
        margin: 0;
        max-width: 40rem;
    }

    .spec {
        align-self: end;
        border: 1px solid rgba(154, 215, 255, 0.45);
        padding: 16px 16px 8px;
    }

    .spec dl {
        margin: 0;
    }

    .spec div {
        border-top: 1px solid rgba(154, 215, 255, 0.22);
        display: grid;
        gap: 8px;
        grid-template-columns: 9.5rem 1fr;
        padding: 10px 0;
    }

    dt {
        color: #b7c9d6;
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        font-size: 0.75rem;
    }

    dd {
        margin: 0;
    }

    .work-head {
        align-items: baseline;
        display: flex;
        flex-wrap: wrap;
        gap: 8px 24px;
        margin-bottom: 8px;
    }

    h2,
    .group {
        font-size: 0.95rem;
        font-weight: 500;
        letter-spacing: 0.08em;
        text-transform: uppercase;
    }

    h2 {
        margin: 0;
    }

    .work-head p,
    .group {
        color: #b7c9d6;
        margin: 0;
    }

    .group {
        border-top: 1px solid rgba(154, 215, 255, 0.45);
        margin-top: 28px;
        padding-top: 14px;
    }

    ol {
        list-style: none;
        margin: 0;
        padding: 0;
    }

    article {
        border-bottom: 1px solid rgba(154, 215, 255, 0.22);
        display: grid;
        gap: 10px 18px;
        grid-template-columns: auto 1fr auto;
        padding: 18px 0 20px;
    }

    .idx {
        color: #9ad7ff;
        font-size: 0.85rem;
        margin: 4px 0 0;
    }

    .title-row {
        align-items: baseline;
        display: flex;
        flex-wrap: wrap;
        gap: 8px 16px;
    }

    h4 {
        font-size: clamp(1.35rem, 2vw, 1.7rem);
        font-weight: 600;
        letter-spacing: -0.03em;
        margin: 0;
    }

    .domain {
        margin: 0;
    }

    .honesty {
        color: #9ad7ff;
        font-size: 0.78rem;
        margin: 6px 0 8px;
    }

    ul {
        color: #d5e4ee;
        margin: 10px 0 0;
        padding-left: 1.1rem;
    }

    li article ul li + li {
        margin-top: 4px;
    }

    .source {
        margin: 10px 0 0;
    }

    .todo {
        color: #d5e4ee;
        font-size: 0.92rem;
        margin: 12px 0 0;
    }

    .todo span {
        border: 1px solid #9ad7ff;
        color: #9ad7ff;
        display: inline-block;
        font-size: 0.68rem;
        letter-spacing: 0.08em;
        margin-right: 8px;
        padding: 2px 6px;
    }

    .stamp {
        border: 1px solid rgba(154, 215, 255, 0.6);
        font-size: 0.72rem;
        height: fit-content;
        letter-spacing: 0.08em;
        margin: 2px 0 0;
        padding: 6px 8px;
        text-transform: uppercase;
    }

    article.paused {
        background: rgba(7, 20, 34, 0.35);
    }

    footer {
        color: #b7c9d6;
        display: flex;
        flex-wrap: wrap;
        font-size: 0.75rem;
        gap: 8px 20px;
        margin-top: 28px;
    }

    footer p {
        margin: 0;
    }

    @media (min-width: 900px) {
        .hero {
            grid-template-columns: minmax(0, 1.4fr) minmax(260px, 0.7fr);
            align-items: end;
        }
    }

    @media (max-width: 640px) {
        article {
            grid-template-columns: auto 1fr;
        }

        .stamp {
            grid-column: 2;
            width: fit-content;
        }

        .spec div {
            grid-template-columns: 1fr;
            gap: 2px;
        }
    }
</style>
