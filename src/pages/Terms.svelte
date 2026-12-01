<script lang="ts">
    import { _ } from "svelte-i18n";
    import { TERMS_SECTIONS } from "../lib/data";
</script>

<article
    class="mx-auto w-full max-w-3xl space-y-10 py-12 text-fubuki-muted sm:space-y-12 sm:py-16"
>
    <header class="border-b border-fubuki-border pb-6 sm:pb-8">
        <h1
            class="text-balance text-3xl font-extrabold text-fubuki-text sm:text-4xl"
        >
            {$_("terms.title")}
        </h1>
    </header>

    <div class="space-y-9 text-base leading-relaxed sm:space-y-10">
        {#each TERMS_SECTIONS as section (section.key)}
            <section class="space-y-4">
                <h2
                    class="min-w-0 wrap-break-word text-xl font-bold text-fubuki-text sm:text-2xl"
                >
                    {$_("terms." + "sections." + section.key + ".title")}
                </h2>
                <p>{$_(`terms.sections.${section.key}.content`)}</p>
            </section>
        {/each}
    </div>
</article>
