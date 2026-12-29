type Env = { DROPI_API_URL?: string; DROPI_API_KEY?: string; DROPI_CATALOG_PATH?: string };

export async function onRequestGet(context: { env: Env }) {
  const { env } = context;
  if (!env.DROPI_API_URL || !env.DROPI_API_KEY) {
    return Response.json({ ok: false, error: "Dropi no está configurado." }, { status: 503 });
  }
  const path = env.DROPI_CATALOG_PATH || "/products";
  const response = await fetch(`${env.DROPI_API_URL}${path}`, {
    headers: { Authorization: `Bearer ${env.DROPI_API_KEY}`, Accept: "application/json" },
  });
  return new Response(await response.text(), {
    status: response.status,
    headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=900" },
  });
}
