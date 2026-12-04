import { writeFileSync } from "node:fs";
import { programmes } from "../src/data/content.js";
const origin =
  "https://avinya-foundation-community.opalescentdaffodil1.chatgpt.site";
const paths = [
  "/",
  "/about",
  "/team",
  "/programmes",
  ...programmes.map((p) => "/programmes/" + p.slug),
  "/impact",
  "/campaigns",
  "/gallery",
  "/get-involved",
  "/donate",
  "/contact",
  "/reports",
  "/news",
  "/faq",
  "/privacy",
  "/terms",
  "/donation-policy",
];
writeFileSync(
  "public/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map((p) => `  <url><loc>${origin}${p}</loc></url>`).join("\n") +
    "\n</urlset>\n",
);
writeFileSync(
  "public/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml\n",
);
