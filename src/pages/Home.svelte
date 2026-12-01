<script lang="ts">
    import { link } from "svelte-spa-router";
    import { _ } from "svelte-i18n";
    import { Terminal, ExternalLink, FileText } from "lucide-svelte";
    import { APP_CONFIG } from "../lib/config";
    import { FEATURES, COMMANDS } from "../lib/data";
</script>

<div class="space-y-20 py-12 sm:space-y-36 sm:py-20">
    <section
        class="grid items-center gap-10 py-3 sm:gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-16"
    >
        <div class="space-y-6 text-center md:text-left lg:space-y-7">
            <h1
                class="mx-auto min-w-0 max-w-[15ch] break-words text-balance text-3xl font-extrabold leading-tight tracking-tight text-fubuki-text sm:text-4xl md:mx-0 lg:text-5xl"
            >
                {$_("home.title")}
            </h1>

            <p
                class="mx-auto max-w-[50ch] text-pretty text-base leading-relaxed text-fubuki-muted md:mx-0 sm:text-lg"
            >
                {$_("home.description")}
            </p>

            <div
                class="flex flex-col items-stretch justify-center gap-4 pt-2 sm:flex-row sm:flex-wrap sm:items-center md:justify-start"
            >
                <a
                    href={APP_CONFIG.discordInviteUrl}
                    class="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-fubuki-accent px-5 py-3 font-bold text-fubuki-accent-ink transition-[filter,transform] duration-200 hover:brightness-95 active:translate-y-px focus-visible:ring-2 focus-visible:ring-fubuki-accent motion-reduce:transition-none"
                >
                    <span>{$_("nav.addToDiscord")}</span>
                    <ExternalLink size={18} aria-hidden="true" />
                </a>
                <a
                    href="/terms-of-service"
                    use:link
                    class="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-fubuki-border px-5 py-3 font-semibold text-fubuki-text transition-colors duration-200 hover:border-fubuki-accent hover:text-fubuki-accent focus-visible:ring-2 focus-visible:ring-fubuki-accent motion-reduce:transition-none sm:justify-start"
                >
                    <FileText size={18} aria-hidden="true" />
                    <span>{$_("home.termsAction")}</span>
                </a>
            </div>
        </div>

        <div class="flex justify-center md:justify-end">
            <img
                src="/assets/gifs/fubuki.gif"
                alt={$_("home.heroAlt")}
                width="498"
                height="363"
                fetchpriority="high"
                class="h-auto w-56 rounded-3xl border border-fubuki-border object-cover sm:w-64 md:w-full md:max-w-sm"
            />
        </div>
    </section>

    <section class="grid gap-0 sm:grid-cols-3">
        {#each FEATURES as feature (feature.key)}
            <article
                class="border-t border-fubuki-border py-7 sm:border-l sm:border-t-0 sm:px-6 sm:py-0 first:sm:border-l-0 first:sm:pl-0 last:sm:pr-0"
            >
                <h2
                    class="mb-4 flex min-w-0 break-words items-start gap-3 text-lg font-bold text-fubuki-text"
                >
                    <svelte:component
                        this={feature.icon}
                        size={20}
                        aria-hidden="true"
                        class="mt-0.5 shrink-0 text-fubuki-accent"
                    />
                    <span>{$_("home.features." + feature.key + ".title")}</span>
                </h2>
                <p class="text-base leading-relaxed text-fubuki-muted">
                    {$_(`home.features.${feature.key}.description`)}
                </p>
            </article>
        {/each}
    </section>

    <section
        class="grid items-center gap-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16"
    >
        <div class="flex justify-center md:justify-start">
            <img
                src="/assets/gifs/idea.gif"
                alt={$_("home.commandsAlt")}
                width="498"
                height="498"
                loading="lazy"
                class="aspect-square h-auto w-56 rounded-3xl border border-fubuki-border object-cover sm:w-64 md:w-full md:max-w-xs"
            />
        </div>

        <div class="min-w-0 space-y-6 sm:space-y-8">
            <div class="flex items-center gap-3">
                <Terminal
                    class="shrink-0 text-fubuki-accent"
                    size={22}
                    aria-hidden="true"
                />
                <h2
                    class="min-w-0 break-words text-2xl font-bold text-fubuki-text sm:text-3xl"
                >
                    {$_("home.commands" + "Title")}
                </h2>
            </div>

            <ul
                class="divide-y divide-fubuki-border border-y border-fubuki-border"
            >
                {#each COMMANDS as cmd (cmd.key)}
                    <li
                        class="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                    >
                        <code
                            class="shrink-0 font-mono text-sm font-bold text-fubuki-accent"
                        >
                            {cmd.name}
                        </code>
                        <p
                            class="text-sm leading-relaxed text-fubuki-muted sm:max-w-[38ch] sm:text-right"
                        >
                            {$_(`home.commands.${cmd.key}`)}
                        </p>
                    </li>
                {/each}
            </ul>
        </div>
    </section>
</div>
