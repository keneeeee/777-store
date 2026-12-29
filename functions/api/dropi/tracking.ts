type Env = { DROPI_API_URL?: string; DROPI_API_KEY?: string; DROPI_TRACKING_PATH?: string };

export async function onRequestGet(context: { request: Request; env: Env }) {
  const { request, env } = context;
  if (!env.DROPI_API_URL || !env.DROPI_API_KEY) {
    return Response.json({ ok: false, error: "Dropi no está configurado." }, { status: 503 });
  }
  const orderId = new URL(request.url).searchParams.get("id")?.trim();
  if (!orderId) return Response.json({ ok: false, error: "Falta el número de pedido." }, { status: 400 });
  const template = env.DROPI_TRACKING_PATH || "/orders/{id}/tracking";
  const path = template.replace("{id}", encodeURIComponent(orderId));
  const response = await fetch(`${env.DROPI_API_URL}${path}`, {
    headers: { Authorization: `Bearer ${env.DROPI_API_KEY}`, Accept: "application/json" },
  });
  return new Response(await response.text(), {
    status: response.status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}
