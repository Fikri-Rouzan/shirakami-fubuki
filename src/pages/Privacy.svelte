<script lang="ts">
    import { PRIVACY_SECTIONS } from "../lib/data";
</script>

<article
    class="mx-auto w-full max-w-3xl space-y-10 py-12 text-fubuki-muted sm:space-y-12 sm:py-16"
>
    <header class="border-b border-fubuki-border pb-6 sm:pb-8">
        <h1
            class="text-balance text-3xl font-extrabold text-fubuki-text sm:text-4xl"
        >
            Privacy Policy
        </h1>
    </header>

    <div class="space-y-9 text-base leading-relaxed sm:space-y-10">
        {#each PRIVACY_SECTIONS as section}
            <section class="space-y-4">
                <h2 class="text-xl font-bold text-fubuki-text sm:text-2xl">
                    {section.title}
                </h2>

                {#if section.codeHighlight}
                    <p>
                        {section.content.split(section.codeHighlight)[0]}
                        <code class="font-mono font-bold text-fubuki-gold">
                            {section.codeHighlight}
                        </code>
                        {section.content.split(section.codeHighlight)[1]}
                    </p>
                {:else}
                    <p>{section.content}</p>
                {/if}

                {#if section.items}
                    <ul class="list-outside list-disc space-y-3 pl-5">
                        {#each section.items as item}
                            <li>{item}</li>
                        {/each}
                    </ul>
                {/if}
            </section>
        {/each}
    </div>
</article>
