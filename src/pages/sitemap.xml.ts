import type { APIRoute } from "astro";
import { config } from "@/config";

export const GET: APIRoute = async () =>
  new Response(
    [
      `<?xml version="1.0" encoding="UTF-8"?>`,
      `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
      `  <url><loc>${new URL("/", config.site).href}</loc></url>`,
      `</urlset>`,
      ``,
    ].join("\n"),
    {
      headers: {
        "content-type": "application/xml",
      },
      status: 200,
    },
  );
