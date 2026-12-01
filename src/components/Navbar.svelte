<script lang="ts">
    import { link } from "svelte-spa-router";
    import { Menu, X, ExternalLink } from "lucide-svelte";
    import { currentPath } from "../lib/store";
    import { APP_CONFIG } from "../lib/config";
    import { NAV_LINKS } from "../lib/routes";

    let isMobileMenuOpen = false;

    function toggleMenu() {
        isMobileMenuOpen = !isMobileMenuOpen;
    }

    function closeMenu() {
        isMobileMenuOpen = false;
    }
</script>

<header class="sticky top-0 z-50 border-b border-fubuki-border bg-fubuki-bg">
    <div
        class="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-6"
    >
        <a
            href="/"
            use:link
            on:click={closeMenu}
            class="inline-flex min-h-11 items-center text-base font-extrabold tracking-tight text-fubuki-text transition-colors duration-200 hover:text-fubuki-gold motion-reduce:transition-none sm:text-lg"
        >
            {APP_CONFIG.botName}
        </a>

        <nav
            aria-label="Main navigation"
            class="hidden items-center gap-6 md:flex lg:gap-8"
        >
            {#each NAV_LINKS as nav}
                <a
                    href={nav.href}
                    use:link
                    aria-current={$currentPath === nav.href
                        ? "page"
                        : undefined}
                    class="inline-flex min-h-11 items-center text-sm font-medium transition-colors duration-200 motion-reduce:transition-none {$currentPath ===
                    nav.href
                        ? 'text-fubuki-gold'
                        : 'text-fubuki-muted hover:text-fubuki-text'}"
                >
                    {nav.label}
                </a>
            {/each}

            <a
                href={APP_CONFIG.discordInviteUrl}
                class="inline-flex min-h-11 items-center gap-2 rounded-xl bg-fubuki-gold px-4 py-2 text-sm font-bold text-fubuki-bg transition-[filter,transform] duration-200 hover:brightness-95 active:translate-y-px focus-visible:ring-2 focus-visible:ring-fubuki-gold motion-reduce:transition-none"
            >
                <span>Add to Discord</span>
                <ExternalLink size={16} aria-hidden="true" />
            </a>
        </nav>

        <button
            type="button"
            on:click={toggleMenu}
            aria-label="Menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            class="inline-flex min-h-11 min-w-11 items-center justify-center whitespace-nowrap rounded-lg text-fubuki-text transition-colors duration-200 hover:text-fubuki-gold focus-visible:ring-2 focus-visible:ring-fubuki-gold motion-reduce:transition-none md:hidden"
        >
            <Menu
                size={22}
                aria-hidden="true"
                class={isMobileMenuOpen ? "hidden" : ""}
            />
            <X
                size={22}
                aria-hidden="true"
                class={!isMobileMenuOpen ? "hidden" : ""}
            />
        </button>
    </div>

    {#if isMobileMenuOpen}
        <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            class="fixed inset-x-0 top-16 z-50 flex max-h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto border-b border-fubuki-border bg-fubuki-bg px-5 py-4 sm:px-6 md:hidden"
        >
            {#each NAV_LINKS as nav}
                <a
                    href={nav.href}
                    use:link
                    on:click={closeMenu}
                    aria-current={$currentPath === nav.href
                        ? "page"
                        : undefined}
                    class="border-b border-fubuki-border py-3 text-base font-semibold transition-colors duration-200 motion-reduce:transition-none {$currentPath ===
                    nav.href
                        ? 'text-fubuki-gold'
                        : 'text-fubuki-text hover:text-fubuki-gold'}"
                >
                    {nav.mobileLabel}
                </a>
            {/each}

            <a
                href={APP_CONFIG.discordInviteUrl}
                on:click={closeMenu}
                class="mt-3 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-fubuki-gold px-4 py-3 text-center font-bold text-fubuki-bg transition-[filter,transform] duration-200 hover:brightness-95 active:translate-y-px focus-visible:ring-2 focus-visible:ring-fubuki-gold motion-reduce:transition-none"
            >
                <span>Add to Discord</span>
                <ExternalLink size={16} aria-hidden="true" />
            </a>
        </nav>
    {/if}
</header>
