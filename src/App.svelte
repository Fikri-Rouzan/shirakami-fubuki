<script lang="ts">
    import { fade } from "svelte/transition";
    import { cubicInOut } from "svelte/easing";
    import Router from "svelte-spa-router";
    import { currentPath } from "./lib/store";
    import { routes } from "./lib/routes";
    import Navbar from "./components/Navbar.svelte";
    import Footer from "./components/Footer.svelte";
</script>

<div
    class="relative min-h-screen bg-fubuki-bg text-fubuki-text flex flex-col font-sans selection:bg-fubuki-blue selection:text-fubuki-bg"
>
    <!-- Ambient glow orbs -->
    <div class="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <!-- Upper left glow -->
        <div
            class="absolute -top-32 -left-32 w-96 h-96 bg-fubuki-blue/10 rounded-full blur-[128px]"
        ></div>
        <!-- Middle right glow -->
        <div
            class="absolute top-1/2 -right-32 w-md h-112 bg-blue-600/10 rounded-full blur-[140px]"
        ></div>
    </div>

    <!-- Main content -->
    <div class="relative z-10 flex flex-col min-h-screen">
        <Navbar />

        <main class="grow max-w-5xl w-full mx-auto px-6 flex flex-col">
            {#key $currentPath}
                <div
                    in:fade={{ duration: 250, easing: cubicInOut }}
                    class="grow flex flex-col"
                >
                    <Router {routes} />
                </div>
            {/key}
        </main>

        <Footer />
    </div>
</div>
