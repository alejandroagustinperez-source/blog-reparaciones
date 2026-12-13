import { getPostBySlug } from "@/lib/posts";

// Anota qué nota se abrió y desde qué país, provincia y ciudad (según Vercel). No se guarda la IP.
// Los datos se ven en el tablero del sitio principal (tabla rs_visitas, proyecto "quipu" de Supabase).
const URL_RPC = "https://bgjwxlfopuaebuqciaes.supabase.co/rest/v1/rpc/rs_registrar_visita";
const CLAVE_PUBLICA = "sb_publishable_NsEDXG1sWXYl5MmuhM0ZIQ_ySf6loIm";

export async function POST(request: Request) {
  const vacio = new Response(null, { status: 204 });
  if (/bot|crawl|spider|slurp|headless|lighthouse|preview/i.test(request.headers.get("user-agent") ?? "")) return vacio;
  const { slug } = await request.json().catch(() => ({ slug: "" }));
  if (typeof slug !== "string" || !/^[a-z0-9-]{1,120}$/.test(slug) || !getPostBySlug(slug)) return vacio;

  let ciudad = request.headers.get("x-vercel-ip-city") ?? "";
  try {
    ciudad = decodeURIComponent(ciudad);
  } catch {}
  await fetch(URL_RPC, {
    method: "POST",
    headers: { apikey: CLAVE_PUBLICA, "Content-Type": "application/json" },
    body: JSON.stringify({
      p_slug: slug,
      p_pais: request.headers.get("x-vercel-ip-country") ?? "",
      p_region: request.headers.get("x-vercel-ip-country-region") ?? "",
      p_ciudad: ciudad,
    }),
  }).catch(() => {});
  return vacio;
}
