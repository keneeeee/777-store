type Env = {
  DROPI_API_URL: string;
  DROPI_API_KEY: string;
  DROPI_ORDER_PATH?: string;
};

export async function onRequestPost(context: { request: Request; env: Env }) {
  const { request, env } = context;

  if (!env.DROPI_API_URL || !env.DROPI_API_KEY) {
    return Response.json(
      { ok: false, error: "La integración Dropi todavía no tiene credenciales configuradas." },
      { status: 503 }
    );
  }

  let order: Record<string, unknown>;
  try {
    order = await request.json() as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "Pedido inválido." }, { status: 400 });
  }

  const required = ["name", "surname", "dir", "state", "city", "phone", "products"];
  const missing = required.filter((field) => !order[field]);
  if (missing.length) {
    return Response.json({ ok: false, error: `Faltan datos obligatorios: ${missing.join(", ")}.` }, { status: 400 });
  }

  const path = env.DROPI_ORDER_PATH || "/orders";
  const response = await fetch(`${env.DROPI_API_URL}${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.DROPI_API_KEY}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ ...order, rate_type: order.rate_type || "CON RECAUDO" }),
  });

  const text = await response.text();
  return new Response(text, {
    status: response.status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}
