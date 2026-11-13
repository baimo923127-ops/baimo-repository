// 生成 /robots.txt：允许搜索引擎收录，并告诉它 sitemap 的位置（域名取自 astro.config.mjs 的 site）。
import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  const base = (site?.href ?? "https://baimo-48b.pages.dev/").replace(/\/$/, "");
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
