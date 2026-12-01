<script lang="ts">
    import { link } from "svelte-spa-router";
    import { useTheme } from "svelte-themes";
    import { _, locale } from "svelte-i18n";
    import { ExternalLink, Menu, Moon, Sun, X } from "lucide-svelte";
    import { currentPath } from "../lib/store";
    import { APP_CONFIG } from "../lib/config";
    import { NAV_LINKS } from "../lib/routes";
    import { LOCALE_OPTIONS, setAppLocale, type LocaleCode } from "../lib/i18n";

    const theme = useTheme();
    let isMobileMenuOpen = false;
    let languageDropdown: HTMLDetailsElement | undefined;

    function toggleMenu() {
        isMobileMenuOpen = !isMobileMenuOpen;
    }

    function closeMenu() {
        isMobileMenuOpen = false;
    }

    function changeLocale(language: LocaleCode) {
        setAppLocale(language);
        if (languageDropdown) languageDropdown.open = false;
    }

    function toggleTheme() {
        theme.theme = theme.theme === "dark" ? "light" : "dark";
    }
</script>

<header class="sticky top-0 z-50 border-b border-fubuki-border bg-fubuki-bg">
    <div
        class="mx-auto flex h-16 max-w-5xl items-center justify-between gap-2 px-4 sm:px-6"
    >
        <a
            href="/"
            use:link
            on:click={closeMenu}
            class="inline-flex min-h-11 shrink-0 items-center text-base font-extrabold tracking-tight text-fubuki-text transition-colors duration-200 hover:text-fubuki-accent motion-reduce:transition-none sm:text-lg"
        >
            {APP_CONFIG.botName}
        </a>

        <nav
            aria-label={$_("a11y.mainNavigation")}
            class="hidden items-center gap-5 lg:flex xl:gap-7"
        >
            {#each NAV_LINKS as nav (nav.key)}
                <a
                    href={nav.href}
                    use:link
                    aria-current={$currentPath === nav.href
                        ? "page"
                        : undefined}
                    class="inline-flex min-h-11 items-center text-sm font-medium transition-colors duration-200 motion-reduce:transition-none {$currentPath ===
                    nav.href
                        ? 'text-fubuki-accent'
                        : 'text-fubuki-muted hover:text-fubuki-text'}"
                >
                    {$_(`nav.${nav.key}`)}
                </a>
            {/each}

            <a
                href={APP_CONFIG.discordInviteUrl}
                class="inline-flex min-h-11 items-center gap-2 rounded-xl bg-fubuki-accent px-4 py-2 text-sm font-bold text-fubuki-accent-ink transition-[filter,transform] duration-200 hover:brightness-95 active:translate-y-px focus-visible:ring-2 focus-visible:ring-fubuki-accent motion-reduce:transition-none"
            >
                <span>{$_("nav.addToDiscord")}</span>
                <ExternalLink size={16} aria-hidden="true" />
            </a>
        </nav>

        <div class="flex shrink-0 items-center gap-1 sm:gap-2">
            <details bind:this={languageDropdown} class="relative">
                <summary
                    aria-label={$_("a11y.selectLanguage")}
                    class="flex min-h-10 min-w-10 cursor-pointer list-none items-center justify-center rounded-lg px-2 text-xs font-bold text-fubuki-text transition-colors duration-200 hover:text-fubuki-accent focus-visible:ring-2 focus-visible:ring-fubuki-accent motion-reduce:transition-none"
                >
                    {$locale === "ja" ? "JP" : ($locale ?? "en").toUpperCase()}
                </summary>
                <div
                    class="absolute right-0 top-full z-70 mt-2 min-w-20 rounded-xl border border-fubuki-border bg-fubuki-bg p-1 shadow-lg"
                >
                    {#each LOCALE_OPTIONS as option (option.code)}
                        <button
                            type="button"
                            aria-pressed={$locale === option.code}
                            on:click={() => changeLocale(option.code)}
                            class="flex min-h-10 w-full items-center rounded-lg px-3 text-left text-xs font-bold transition-colors duration-200 motion-reduce:transition-none cursor-pointer {$locale ===
                            option.code
                                ? 'bg-fubuki-accent/10 text-fubuki-accent'
                                : 'text-fubuki-text hover:bg-fubuki-border/50'}"
                        >
                            {option.label}
                        </button>
                    {/each}
                </div>
            </details>

            <button
                type="button"
                on:click={toggleTheme}
                aria-label={theme.theme === "dark"
                    ? $_("a11y.switchToLight")
                    : $_("a11y.switchToDark")}
                title={theme.theme === "dark"
                    ? $_("a11y.switchToLight")
                    : $_("a11y.switchToDark")}
                class="inline-flex min-h-11 min-w-10 items-center justify-center whitespace-nowrap rounded-lg text-fubuki-text transition-colors duration-200 hover:text-fubuki-accent focus-visible:ring-2 focus-visible:ring-fubuki-accent motion-reduce:transition-none cursor-pointer"
            >
                <Sun
                    size={20}
                    aria-hidden="true"
                    class={theme.theme !== "dark" ? "hidden" : ""}
                />
                <Moon
                    size={20}
                    aria-hidden="true"
                    class={theme.theme !== "light" ? "hidden" : ""}
                />
            </button>

            <button
                type="button"
                on:click={toggleMenu}
                aria-label={isMobileMenuOpen
                    ? $_("a11y.closeMenu")
                    : $_("a11y.openMenu")}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-navigation"
                class="inline-flex min-h-11 min-w-10 items-center justify-center rounded-lg text-fubuki-text transition-colors duration-200 hover:text-fubuki-accent focus-visible:ring-2 focus-visible:ring-fubuki-accent motion-reduce:transition-none lg:hidden"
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
    </div>

    {#if isMobileMenuOpen}
        <nav
            id="mobile-navigation"
            aria-label={$_("a11y.mobileNavigation")}
            class="fixed inset-x-0 top-16 z-50 flex max-h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto border-b border-fubuki-border bg-fubuki-bg px-5 py-4 sm:px-6 lg:hidden"
        >
            {#each NAV_LINKS as nav (nav.key)}
                <a
                    href={nav.href}
                    use:link
                    on:click={closeMenu}
                    aria-current={$currentPath === nav.href
                        ? "page"
                        : undefined}
                    class="whitespace-nowrap border-b border-fubuki-border py-3 text-base font-semibold transition-colors duration-200 motion-reduce:transition-none {$currentPath ===
                    nav.href
                        ? 'text-fubuki-accent'
                        : 'text-fubuki-text hover:text-fubuki-accent'}"
                >
                    {$_(`nav.${nav.key}`)}
                </a>
            {/each}

            <a
                href={APP_CONFIG.discordInviteUrl}
                on:click={closeMenu}
                class="mt-3 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-fubuki-accent px-4 py-3 text-center font-bold text-fubuki-accent-ink transition-[filter,transform] duration-200 hover:brightness-95 active:translate-y-px focus-visible:ring-2 focus-visible:ring-fubuki-accent motion-reduce:transition-none"
            >
                <span>{$_("nav.addToDiscord")}</span>
                <ExternalLink size={16} aria-hidden="true" />
            </a>
        </nav>
    {/if}
</header>
