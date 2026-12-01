<script lang="ts">
    import { link } from "svelte-spa-router";
    import { currentPath } from "../lib/store";
    import { APP_CONFIG } from "../lib/config";
    import { NAV_LINKS } from "../lib/routes";
</script>

<footer
    class="mt-auto border-t border-fubuki-border py-8 text-sm text-fubuki-muted sm:py-10"
>
    <div
        class="mx-auto flex max-w-5xl flex-col items-center gap-7 px-5 text-center sm:px-6 md:flex-row md:justify-between md:gap-10 md:text-left"
    >
        <div class="space-y-2">
            <p class="text-base font-bold text-fubuki-text">
                {APP_CONFIG.botName} Bot
            </p>
            <p class="mx-auto max-w-[48ch] text-pretty md:mx-0">
                An independent fan-made Discord bot inspired by Shirakami
                Fubuki, the white fox VTuber from hololive.
            </p>
        </div>

        <nav
            aria-label="Footer navigation"
            class="flex flex-wrap justify-center gap-x-6 gap-y-3 md:justify-start"
        >
            {#each NAV_LINKS as nav}
                <a
                    href={nav.href}
                    use:link
                    aria-current={$currentPath === nav.href
                        ? "page"
                        : undefined}
                    class="py-1 font-medium transition-colors duration-200 hover:text-fubuki-gold focus-visible:ring-2 focus-visible:ring-fubuki-gold motion-reduce:transition-none"
                >
                    {nav.label}
                </a>
            {/each}
        </nav>
    </div>
</footer>
