<script>
    import { person, hardware, software } from "../content.js";

    const heroProject = hardware[0];
    const bench = hardware.slice(1);
</script>

<svelte:head>
    <title>Luis Mauel — Showcase</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
    <link
        href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=Unbounded:wght@500;700&display=swap"
        rel="stylesheet"
    />
    <style>
        body {
            background: #070708;
            color-scheme: dark;
        }
    </style>
</svelte:head>

<div class="page">
    <header class="bar">
        <a class="name" href="#top">Luis Mauel</a>
        <nav aria-label="Page">
            <a href="./">Directions</a>
            <a href="#hardware">Hardware</a>
            <a href="#software">Software</a>
            <a href={person.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </nav>
    </header>

    <section class="hero" id="top" aria-labelledby="hero-title">
        <p class="brand">{person.tagline}</p>
        <p class="position">{person.positioning}</p>
        <p class="flag">{heroProject.honesty}</p>
        <h1 id="hero-title">Recon<br />Plane</h1>
        <p class="deck">{heroProject.summary}</p>
        <ul>
            {#each heroProject.points as point}
                <li>{point}</li>
            {/each}
        </ul>
        <p class="todo"><span>TODO</span> {heroProject.todo}</p>
    </section>

    <section class="bench" id="hardware" aria-labelledby="bench-title">
        <h2 id="bench-title">Also on the bench</h2>
        <div class="products">
            {#each bench as project}
                <article class:paused={project.status === "Paused"}>
                    <p class="index">{project.index}</p>
                    <h3>{project.title}</h3>
                    <p class="flag">{project.honesty}</p>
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

    <section class="software" id="software" aria-labelledby="software-title">
        <div class="software-head">
            <h2 id="software-title">Software</h2>
            <p>Kept in balance with the hardware, not parked in a footer.</p>
        </div>
        <div class="products">
            {#each software as project}
                <article>
                    <p class="index">{project.index}</p>
                    <h3>{project.title}</h3>
                    <p class="flag">{project.honesty}</p>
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
        <p>{person.deck}</p>
    </footer>
</div>

<style>
    .page {
        background: #070708;
        color: #f4f4f5;
        font-family: "IBM Plex Sans", "Segoe UI", sans-serif;
        min-height: 100vh;
        padding: 20px clamp(16px, 4vw, 56px) 72px;
    }

    .bar,
    .hero,
    .bench,
    .software,
    footer {
        margin-inline: auto;
        max-width: 1180px;
    }

    .bar {
        align-items: center;
        display: flex;
        flex-wrap: wrap;
        gap: 10px 20px;
    }

    .name,
    h1,
    h2,
    h3 {
        font-family: Unbounded, "Arial Narrow", sans-serif;
    }

    .name {
        font-size: 0.95rem;
        font-weight: 500;
        letter-spacing: -0.03em;
        text-decoration: none;
    }

    nav {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 16px;
        margin-left: auto;
    }

    nav a,
    .source a {
        color: #ffd0c2;
        display: inline-flex;
        align-items: center;
        font-weight: 500;
        min-height: 44px;
        text-decoration: none;
    }

    nav a:hover,
    .source a:hover {
        color: #ff5c26;
    }

    a:focus-visible {
        outline: 2px solid #ff5c26;
        outline-offset: 3px;
    }

    .hero {
        padding: 48px 0 20px;
    }

    .brand,
    .position {
        margin: 0;
    }

    .brand {
        color: #ff5c26;
        font-size: 0.86rem;
        font-weight: 600;
        letter-spacing: 0.12em;
        text-transform: uppercase;
    }

    .position {
        color: #c8c8cc;
        margin-top: 10px;
        max-width: 36rem;
    }

    .flag {
        color: #ff5c26;
        font-size: 0.82rem;
        font-weight: 600;
        letter-spacing: 0.06em;
        margin: 28px 0 10px;
        text-transform: uppercase;
    }

    h1 {
        font-size: clamp(4.2rem, 13vw, 9.2rem);
        font-weight: 700;
        letter-spacing: -0.06em;
        line-height: 0.82;
        margin: 0;
    }

    .deck,
    article p {
        color: #e4e4e7;
        line-height: 1.5;
    }

    .deck {
        font-size: 1.15rem;
        margin: 22px 0 0;
        max-width: 40rem;
    }

    ul {
        margin: 14px 0 0;
        max-width: 42rem;
        padding-left: 1.1rem;
    }

    .todo {
        margin: 16px 0 0;
    }

    .todo span {
        color: #ff5c26;
        font-size: 0.75rem;
        font-weight: 600;
        letter-spacing: 0.08em;
        margin-right: 8px;
    }

    .bench,
    .software {
        padding-top: 20px;
    }

    h2 {
        font-size: clamp(1.4rem, 2vw, 1.8rem);
        font-weight: 500;
        letter-spacing: -0.04em;
        margin: 0 0 8px;
    }

    .software {
        background: #121214;
        margin-top: 28px;
        padding: 28px clamp(16px, 3vw, 28px) 12px;
    }

    .software-head p {
        color: #c8c8cc;
        margin: 0 0 8px;
    }

    .products {
        display: grid;
        gap: 14px;
    }

    article {
        border-top: 1px solid rgba(255, 255, 255, 0.16);
        padding: 16px 0 8px;
    }

    .index {
        color: #a1a1aa;
        font-size: 0.78rem;
        letter-spacing: 0.08em;
        margin: 0;
    }

    h3 {
        font-size: clamp(1.7rem, 3vw, 2.5rem);
        font-weight: 500;
        letter-spacing: -0.04em;
        line-height: 1.05;
        margin: 8px 0 0;
    }

    article .flag {
        margin: 12px 0 8px;
    }

    article.paused h3 {
        color: #d4d4d8;
    }

    .source {
        margin: 12px 0 0;
    }

    footer {
        color: #c8c8cc;
        display: grid;
        gap: 8px;
        margin-top: 28px;
    }

    footer p {
        margin: 0;
        max-width: 46rem;
    }

    @media (min-width: 800px) {
        .products {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 22px;
        }

        article {
            min-height: 100%;
        }
    }
</style>
