<script>
    // Blueprint plans for the home server page. Facts come from the Cubin notes
    // (checked 2026-12-15). No IPs, usernames, key paths or repo names.
    const attached = [
        { port: "Ethernet", name: "Home network", note: "firewall: home network and VPN only" },
        { port: "USB 3", name: "500 GB SSD", note: "stacks and their data, mounted by UUID, nofail" },
        { port: "USB", name: "Backup stick", note: "restic repository, ext4, mounted by UUID" },
        { port: "USB", name: "Zigbee radio", note: "talks to 13 devices" },
    ];
    const boot = [
        ["Power on", "BIOS: UEFI, powers on by itself after a cut"],
        ["Ubuntu + systemd", "filesystem replays its journal"],
        ["Mounts", "by UUID, data disk optional"],
        ["Firewall + VPN", "deny inbound by default"],
        ["Stacks", "each restarts on its own"],
    ];
    const stacks = [
        { name: "Home Assistant", tag: "Stack 1", state: "running" },
        { name: "Second service", tag: "Stack 2", state: "running" },
        { name: "Removed stack", tag: "Stack 3", state: "erased, nothing left" },
    ];
    const stackParts = ["Own Linux user", "Rootless containers", "Private folder, mode 700", "Own systemd units"];
    const sources = [
        { name: "Home Assistant state", note: "registries, users, Zigbee database" },
        { name: "History archive", note: "long-term data copy" },
        { name: "Server settings", note: "stack data and config" },
    ];
    const recover = ["Reinstall Ubuntu", "Clone config from Git", "Restore stack data", "Create stack users", "Apply each stack"];
</script>

<div class="diagrams">
    <figure class="fig" aria-labelledby="fig1-title">
        <figcaption id="fig1-title"><span>FIG. 1</span> The machine and how it boots</figcaption>

        <div class="chassis">
            <p class="chassis-label">Mini PC · Celeron N3160 · 7 GB RAM · Ubuntu Server 26.04</p>
            <div class="disk">
                <p class="disk-name">32 GB mSATA <em>system only</em></p>
                <div class="seg" role="img" aria-label="Disk layout: EFI, boot, root on LVM">
                    <span style="flex: 1">EFI</span>
                    <span style="flex: 2">/boot</span>
                    <span style="flex: 9">root · LVM</span>
                </div>
            </div>
        </div>

        <ul class="attached">
            {#each attached as a}
                <li>
                    <span class="wire" aria-hidden="true"></span>
                    <span class="port">{a.port}</span>
                    <strong>{a.name}</strong>
                    <em>{a.note}</em>
                </li>
            {/each}
        </ul>

        <ol class="chain" aria-label="Boot sequence">
            {#each boot as step, i}
                <li>
                    <span class="n">{String(i + 1).padStart(2, "0")}</span>
                    <strong>{step[0]}</strong>
                    <em>{step[1]}</em>
                </li>
            {/each}
        </ol>
    </figure>

    <figure class="fig" aria-labelledby="fig2-title">
        <figcaption id="fig2-title"><span>FIG. 2</span> Services kept apart: one stack, one user</figcaption>

        <div class="plumbing"><b>Root: plumbing only</b> <span>firewall · SSH · VPN · backup timer</span></div>

        <div class="stacks">
            {#each stacks as s}
                <div class="stack" class:gone={s.state !== "running"}>
                    <p class="stack-tag">{s.tag}</p>
                    <h3>{s.name}</h3>
                    {#if s.state === "running"}
                        <ul>
                            {#each stackParts as part}<li>{part}</li>{/each}
                        </ul>
                    {:else}
                        <p class="gone-note">Built, then removed by script. Its user, files and ports are gone. The others stayed healthy.</p>
                    {/if}
                </div>
            {/each}
        </div>
        <p class="wall"><span>no shared files · only localhost ports, each one written down</span></p>

        <div class="shared"><b>Shared</b> <span>kernel · RAM · data disk</span></div>
    </figure>

    <figure class="fig" aria-labelledby="fig3-title">
        <figcaption id="fig3-title"><span>FIG. 3</span> Backups and rebuilding from zero</figcaption>

        <div class="flow">
            <ul class="src">
                {#each sources as s}
                    <li><strong>{s.name}</strong><em>{s.note}</em></li>
                {/each}
            </ul>
            <div class="restic">
                <b>restic</b>
                <span>encrypted</span>
                <span>nightly 02:30</span>
                <span>14 daily · 8 weekly · 12 monthly</span>
            </div>
            <ul class="dest">
                <li><strong>USB stick</strong><em>covers a dead disk</em></li>
                <li><strong>Internal disk</strong><em>second copy on the server</em></li>
                <li class="open"><strong>Off-site copy</strong><em>open: not built yet</em></li>
            </ul>
        </div>

        <p class="git-line"><b>Config in Git</b> <span>pushed hourly to a private repository</span></p>

        <p class="sub">If the whole server is lost</p>
        <ol class="chain recover" aria-label="Rebuild from zero">
            {#each recover as step, i}
                <li>
                    <span class="n">{String(i + 1).padStart(2, "0")}</span>
                    <strong>{step}</strong>
                </li>
            {/each}
        </ol>
        <p class="key-note">The backup password is kept off the server too. Without it the backups cannot be read.</p>
    </figure>
</div>

<style>
    .diagrams {
        display: grid;
        gap: 40px;
        margin: 34px 0 10px;
    }
    .fig {
        margin: 0;
        min-width: 0;
    }
    figcaption {
        border-bottom: 1px solid rgba(154, 215, 255, 0.45);
        color: #eaf6ff;
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        font-size: 0.8125rem;
        letter-spacing: 0.06em;
        margin-bottom: 16px;
        padding-bottom: 8px;
        text-transform: uppercase;
    }
    figcaption span {
        color: #9ad7ff;
        margin-right: 10px;
    }
    strong,
    b {
        color: #eaf6ff;
        font-weight: 600;
    }
    em {
        color: #b7c9d6;
        display: block;
        font-size: 0.8125rem;
        font-style: normal;
        line-height: 1.4;
    }
    ul,
    ol {
        list-style: none;
        margin: 0;
        padding: 0;
    }

    /* Fig. 1 */
    .chassis {
        background: rgba(154, 215, 255, 0.05);
        border: 1px solid #9ad7ff;
        padding: 14px 16px 18px;
        position: relative;
    }
    .chassis::before,
    .chassis::after {
        border: solid #9ad7ff;
        content: "";
        height: 10px;
        position: absolute;
        width: 10px;
    }
    .chassis::before {
        border-width: 2px 0 0 2px;
        left: -4px;
        top: -4px;
    }
    .chassis::after {
        border-width: 0 2px 2px 0;
        bottom: -4px;
        right: -4px;
    }
    .chassis-label {
        color: #9ad7ff;
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        font-size: 0.75rem;
        letter-spacing: 0.05em;
        margin: 0 0 12px;
        text-transform: uppercase;
    }
    .disk-name {
        color: #eaf6ff;
        font-size: 0.9375rem;
        margin: 0 0 8px;
    }
    .disk-name em {
        display: inline;
        margin-left: 8px;
    }
    .seg {
        border: 1px dashed rgba(154, 215, 255, 0.7);
        display: flex;
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        font-size: 0.75rem;
        min-height: 34px;
    }
    .seg span {
        align-items: center;
        border-right: 1px dashed rgba(154, 215, 255, 0.7);
        color: #cfe8f7;
        display: flex;
        justify-content: center;
        min-width: 0;
        overflow: hidden;
        padding: 0 4px;
        white-space: nowrap;
    }
    .seg span:last-child {
        border-right: 0;
    }
    .attached {
        display: grid;
        gap: 10px;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        margin-top: 0;
    }
    .attached li {
        border: 1px solid rgba(154, 215, 255, 0.45);
        margin-top: 22px;
        padding: 10px 12px 12px;
        position: relative;
    }
    .wire {
        background: #9ad7ff;
        height: 22px;
        left: 50%;
        position: absolute;
        top: -23px;
        width: 1px;
    }
    .attached li:nth-child(n + 3) .wire {
        display: none;
    }
    .port {
        color: #9ad7ff;
        display: block;
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        font-size: 0.75rem;
        letter-spacing: 0.06em;
        margin-bottom: 4px;
        text-transform: uppercase;
    }
    .chain {
        counter-reset: none;
        display: grid;
        gap: 8px;
        grid-template-columns: minmax(0, 1fr);
        margin-top: 22px;
    }
    .chain li {
        border-left: 2px solid #9ad7ff;
        padding: 2px 0 2px 12px;
        position: relative;
    }
    .n {
        color: #9ad7ff;
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        font-size: 0.75rem;
        margin-right: 8px;
    }
    .chain li strong {
        display: inline;
    }

    /* Fig. 2 */
    .plumbing,
    .shared {
        background: rgba(154, 215, 255, 0.06);
        border: 1px solid #9ad7ff;
        color: #b7c9d6;
        display: flex;
        flex-wrap: wrap;
        font-size: 0.875rem;
        gap: 4px 14px;
        padding: 10px 14px;
    }
    .stacks {
        display: grid;
        gap: 12px;
        grid-template-columns: minmax(0, 1fr);
        margin: 14px 0 0;
    }
    .stack {
        border: 1px solid rgba(154, 215, 255, 0.6);
        padding: 12px 14px 14px;
    }
    .stack.gone {
        background: none;
        border-style: dashed;
        border-color: rgba(154, 215, 255, 0.35);
    }
    .stack h3 {
        color: #eaf6ff;
        font-size: 1.0625rem;
        margin: 2px 0 8px;
    }
    .stack-tag {
        color: #9ad7ff;
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        font-size: 0.75rem;
        letter-spacing: 0.06em;
        margin: 0;
        text-transform: uppercase;
    }
    .stack li {
        border-top: 1px solid rgba(154, 215, 255, 0.2);
        color: #cfe8f7;
        font-size: 0.875rem;
        padding: 6px 0;
    }
    .gone-note {
        color: #b7c9d6;
        font-size: 0.875rem;
        margin: 0;
    }
    .wall {
        border-top: 1px dashed #9ad7ff;
        color: #9ad7ff;
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        font-size: 0.75rem;
        letter-spacing: 0.04em;
        margin: 16px 0 0;
        text-align: center;
    }
    .wall span {
        background: #071422;
        display: inline-block;
        margin-top: -0.7em;
        padding: 0 10px;
        position: relative;
    }
    .shared {
        margin-top: 16px;
    }

    /* Fig. 3 */
    .flow {
        display: grid;
        gap: 14px;
        grid-template-columns: minmax(0, 1fr);
    }
    .src li,
    .dest li {
        border: 1px solid rgba(154, 215, 255, 0.45);
        margin-bottom: 8px;
        padding: 9px 12px 10px;
    }
    .dest li.open {
        border-style: dashed;
        border-color: rgba(154, 215, 255, 0.35);
    }
    .restic {
        align-self: center;
        background: rgba(154, 215, 255, 0.07);
        border: 1px solid #9ad7ff;
        display: grid;
        gap: 2px;
        padding: 12px 14px;
        text-align: center;
    }
    .restic span {
        color: #b7c9d6;
        font-size: 0.8125rem;
    }
    .git-line {
        border: 1px solid rgba(154, 215, 255, 0.45);
        color: #b7c9d6;
        font-size: 0.875rem;
        margin: 6px 0 0;
        padding: 10px 14px;
    }
    .sub {
        color: #9ad7ff;
        font-family: "IBM Plex Mono", ui-monospace, monospace;
        font-size: 0.75rem;
        letter-spacing: 0.06em;
        margin: 22px 0 0;
        text-transform: uppercase;
    }
    .recover {
        margin-top: 10px;
    }
    .key-note {
        color: #b7c9d6;
        font-size: 0.875rem;
        margin: 14px 0 0;
    }

    @media (min-width: 700px) {
        .attached {
            grid-template-columns: repeat(4, minmax(0, 1fr));
        }
        .attached li:nth-child(n + 3) .wire {
            display: block;
        }
        .chain {
            gap: 0;
            grid-template-columns: repeat(5, minmax(0, 1fr));
        }
        .chain li {
            border-left: 0;
            border-top: 2px solid #9ad7ff;
            padding: 10px 12px 0 0;
        }
        .chain li strong {
            display: block;
        }
        .chain li:not(:last-child)::after {
            border: solid #9ad7ff;
            border-width: 2px 2px 0 0;
            content: "";
            height: 8px;
            position: absolute;
            right: 2px;
            top: -5px;
            transform: rotate(45deg);
            width: 8px;
        }
        .chain .n {
            display: block;
            margin: 0 0 2px;
        }
        .stacks {
            grid-template-columns: repeat(3, minmax(0, 1fr));
        }
        .restic {
            position: relative;
        }
        .restic::before,
        .restic::after {
            border: solid #9ad7ff;
            border-width: 2px 2px 0 0;
            content: "";
            height: 9px;
            position: absolute;
            top: calc(50% - 5px);
            width: 9px;
        }
        .restic::before {
            left: -12px;
            transform: rotate(45deg);
        }
        .restic::after {
            right: -12px;
            transform: rotate(45deg);
        }
        .flow {
            align-items: stretch;
            grid-template-columns: minmax(0, 1fr) 190px minmax(0, 1fr);
        }
    }
</style>
