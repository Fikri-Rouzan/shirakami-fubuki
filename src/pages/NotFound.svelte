<script lang="ts">
    import { link } from "svelte-spa-router";
    import { ArrowLeft } from "lucide-svelte";
</script>

<div class="text-center my-auto py-12 space-y-6 max-w-md mx-auto">
    <!-- GIF animation -->
    <div class="relative group w-fit mx-auto">
        <!-- Glow effect -->
        <div
            class="absolute -inset-1 bg-linear-to-r from-fubuki-blue to-cyan-500 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition duration-500"
        ></div>

        <img
            src="/assets/gifs/confused.gif"
            alt="404 Not Found"
            class="relative w-64 h-56 object-cover rounded-2xl border border-fubuki-border shadow-xl"
        />
    </div>

    <div class="space-y-2">
        <h1 class="text-6xl font-extrabold text-fubuki-blue">404</h1>
        <h2 class="text-xl font-bold text-fubuki-text">
            Page Not Found, Friend!
        </h2>
        <p class="text-fubuki-muted text-sm leading-relaxed">
            Looks like this page doesn't exist or has been moved.
        </p>
    </div>

    <a
        href="/"
        use:link
        class="inline-flex items-center gap-2 bg-fubuki-card hover:bg-fubuki-card-hover border border-fubuki-border text-fubuki-text font-semibold px-6 py-3 rounded-xl transition-colors"
    >
        <ArrowLeft size={18} />
        <span>Back to Home</span>
    </a>
</div>
