import { createFileRoute } from "@tanstack/react-router";
import mirrinHtml from "@/lib/page/mirrin.html?raw";

// The MIRRIN page is a self-contained HTML document (its own Three.js scene,
// styles and scripts). It is served verbatim so the design stays pixel-exact.
export const Route = createFileRoute("/")({
  server: {
    handlers: {
      GET: () =>
        new Response("<!doctype html>" + mirrinHtml, {
          headers: { "content-type": "text/html; charset=utf-8" },
        }),
    },
  },
  head: () => ({
    meta: [
      { title: "MIRRIN — Digital You Can Feel" },
      { name: "description", content: "MIRRIN is a digital studio. We design and build websites, apps and AI automation that grow ambitious brands — Canada · Worldwide." },
      { property: "og:title", content: "MIRRIN — Digital You Can Feel" },
      { property: "og:description", content: "Websites, apps and AI automation for founders, startups and teams — Canada · Worldwide." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => null,
});
