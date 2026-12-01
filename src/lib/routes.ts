import Home from "../pages/Home.svelte";
import Terms from "../pages/Terms.svelte";
import Privacy from "../pages/Privacy.svelte";
import NotFound from "../pages/NotFound.svelte";

export interface NavLink {
  key: "home" | "terms" | "privacy";
  href: string;
}

export const routes = {
  "/": Home,
  "/terms-of-service": Terms,
  "/privacy-policy": Privacy,
  "*": NotFound,
};

export const NAV_LINKS: NavLink[] = [
  { key: "home", href: "/" },
  {
    key: "terms",
    href: "/terms-of-service",
  },
  {
    key: "privacy",
    href: "/privacy-policy",
  },
];
