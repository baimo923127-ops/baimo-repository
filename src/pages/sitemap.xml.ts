// 生成 /sitemap.xml，告诉搜索引擎网站有哪些页面。以后加了新页面，在 pages 里补一行即可。
import type { APIRoute } from "astro";

const pages = ["/"];

export const GET: APIRoute = ({ site }) => {
  const base = (site?.href ?? "https://baimo-48b.pages.dev/").replace(/\/$/, "");
  const urls = pages.map((p) => `  <url><loc>${base}${p}</loc></url>`).join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
