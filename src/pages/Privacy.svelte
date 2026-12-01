<script lang="ts">
    import { _ } from "svelte-i18n";
    import { PRIVACY_SECTIONS } from "../lib/data";
</script>

<article
    class="mx-auto w-full max-w-3xl space-y-10 py-12 text-fubuki-muted sm:space-y-12 sm:py-16"
>
    <header class="border-b border-fubuki-border pb-6 sm:pb-8">
        <h1
            class="text-balance text-3xl font-extrabold text-fubuki-text sm:text-4xl"
        >
            {$_("privacy.title")}
        </h1>
    </header>

    <div class="space-y-9 text-base leading-relaxed sm:space-y-10">
        {#each PRIVACY_SECTIONS as section (section.key)}
            <section class="space-y-4">
                <h2
                    class="min-w-0 wrap-break-word text-xl font-bold text-fubuki-text sm:text-2xl"
                >
                    {$_("privacy." + "sections." + section.key + ".title")}
                </h2>

                {#if section.codeHighlight}
                    <p>
                        {$_(`privacy.sections.${section.key}.before`)}
                        <code class="font-mono font-bold text-fubuki-accent">
                            {section.codeHighlight}
                        </code>
                        {$_(`privacy.sections.${section.key}.after`)}
                    </p>
                {:else}
                    <p>{$_(`privacy.sections.${section.key}.content`)}</p>
                {/if}

                {#if section.itemKeys}
                    <ul class="list-outside list-disc space-y-3 pl-5">
                        {#each section.itemKeys as itemKey (itemKey)}
                            <li>
                                {$_(
                                    `privacy.sections.${section.key}.items.${itemKey}`,
                                )}
                            </li>
                        {/each}
                    </ul>
                {/if}
            </section>
        {/each}
    </div>
</article>
