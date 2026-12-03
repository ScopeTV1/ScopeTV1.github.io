<script>
    import Blueprint from "./directions/Blueprint.svelte";
    import Editorial from "./directions/Editorial.svelte";
    import Showcase from "./directions/Showcase.svelte";

    const direction = new URLSearchParams(window.location.search).get("d");
</script>

{#if direction === "blueprint"}
    <Blueprint />
{:else if direction === "editorial"}
    <Editorial />
{:else if direction === "showcase"}
    <Showcase />
{:else}
    <main class="chooser">
        <p class="note">Three homepage directions for review. None of these is the final site.</p>
        <h1>Luis Mauel</h1>
        <ol>
            <li>
                <a href="?d=blueprint">
                    <span>01</span>
                    <strong>Blueprint</strong>
                    <em>Dark technical sheet. Grid, mono labels, one cyan accent.</em>
                </a>
            </li>
            <li>
                <a href="?d=editorial">
                    <span>02</span>
                    <strong>Editorial</strong>
                    <em>Light serif page. One deep-red accent. Hardware as the lead story.</em>
                </a>
            </li>
            <li>
                <a href="?d=showcase">
                    <span>03</span>
                    <strong>Showcase</strong>
                    <em>Dark product page. The plane is the headline. Software is a second row.</em>
                </a>
            </li>
        </ol>
    </main>
{/if}
