<script lang="ts">
    import { link } from "svelte-spa-router";
    import { _ } from "svelte-i18n";
    import { ArrowLeft } from "lucide-svelte";
</script>

<div
    class="mx-auto my-auto flex w-full max-w-md flex-col items-center gap-8 py-12 text-center sm:gap-10 sm:py-16"
>
    <img
        src="/assets/gifs/confused.gif"
        alt={$_("notFound.imageAlt")}
        width="498"
        height="420"
        fetchpriority="high"
        class="h-auto w-52 rounded-3xl border border-fubuki-border object-cover sm:w-64"
    />

    <div class="space-y-3">
        <h1 class="text-5xl font-extrabold text-fubuki-accent sm:text-6xl">
            404
        </h1>
        <h2 class="text-xl font-bold text-fubuki-text">
            {$_("notFound.title")}
        </h2>
        <p class="text-base leading-relaxed text-fubuki-muted">
            {$_("notFound.description")}
        </p>
    </div>

    <a
        href="/"
        use:link
        class="inline-flex min-h-12 items-center gap-2 rounded-xl border border-fubuki-border px-5 py-3 font-semibold text-fubuki-text transition-colors duration-200 hover:border-fubuki-accent hover:text-fubuki-accent focus-visible:ring-2 focus-visible:ring-fubuki-accent motion-reduce:transition-none"
    >
        <ArrowLeft size={18} aria-hidden="true" />
        <span>{$_("notFound.back")}</span>
    </a>
</div>
