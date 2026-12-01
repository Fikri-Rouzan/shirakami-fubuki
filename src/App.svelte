<script lang="ts">
    import Router from "svelte-spa-router";
    import { currentPath } from "./lib/store";
    import { routes } from "./lib/routes";
    import Navbar from "./components/Navbar.svelte";
    import Footer from "./components/Footer.svelte";
</script>

<div
    class="flex min-h-screen flex-col bg-fubuki-bg font-sans text-fubuki-text selection:bg-fubuki-gold selection:text-fubuki-bg"
>
    <a
        href="#main-content"
        class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-fubuki-gold focus:px-4 focus:py-3 focus:font-bold focus:text-fubuki-bg"
    >
        Skip to content
    </a>

    <div class="relative z-10 flex min-h-screen flex-col">
        <Navbar />

        <main
            id="main-content"
            class="mx-auto flex w-full max-w-5xl grow scroll-mt-20 flex-col px-5 sm:px-6"
        >
            {#key $currentPath}
                <div class="flex grow flex-col">
                    <Router {routes} />
                </div>
            {/key}
        </main>

        <Footer />
    </div>
</div>
