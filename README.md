# 777 STORE

Tienda dropshipping de tecnología para Colombia, diseñada para Cloudflare Pages.

## Desarrollo

```bash
npm install
npm run dev
```

## Producción

```bash
npm run build
```

La exportación estática se genera en `out/`.

## Integraciones

- Copia `.env.example` a `.env.local` y configura Dropi, pagos y WhatsApp.
- La integración de Dropi está preparada en `src/lib/dropi.ts`.
- Mercado Pago y Wompi deben configurarse con credenciales de producción antes de cobrar.
- El dominio objetivo es `777store.pages.dev`.
