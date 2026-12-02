// On Vercel the production address is provided automatically. Set
// NEXT_PUBLIC_SITE_URL once you have your own domain.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "PILED",
  title: "PILED — Burger Bar",
  description:
    "Griddle-pressed burgers, piled high. Explore the menu, see what goes into every layer and check our opening hours.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (vercelHost ? `https://${vercelHost}` : "http://localhost:3000"),
  color: "#b31236",
};
