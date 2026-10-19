import { readable } from "svelte/store";

export const currentPath = readable(
  window.location.hash.replace(/^#/, "") || "/",
  (set) => {
    const update = () => set(window.location.hash.replace(/^#/, "") || "/");
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  },
);
