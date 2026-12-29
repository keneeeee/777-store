"use client";

import { useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, Check, ChevronRight, Menu, ShieldCheck, ShoppingBag, Star, Truck, X } from "lucide-react";
import { formatCOP, products } from "@/lib/products";

const product = products[0];
const WHATSAPP = "573148388675";

export default function Home() {
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const [error, setError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const whatsapp = "573148388675";
  const total = product.price * quantity;

  const whatsappMessage = useMemo(() => {
    const text = `Hola 777 STORE, quiero comprar ${quantity} Combo Hidrolavadora 6 en 1 + Aspiradora por ${formatCOP(total)}. Pago contra entrega.`;
    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  }, [quantity, total]);

  async function submitOrder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const state = String(data.get("state") || "").trim();
    const city = String(data.get("city") || "").trim();
    const address = String(data.get("address") || "").trim();
    const notes = String(data.get("notes") || "").trim();
    if (!name || !phone || !state || !city || !address) return;

    setSubmitting(true);
    setError("");
    const reference = `777-${Date.now().toString().slice(-6)}`;
    const [firstName, ...rest] = name.split(/\s+/);

    try {
      const response = await fetch("/api/dropi/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: firstName,
          surname: rest.join(" ") || "Cliente",
          dir: address,
          state,
          city,
          phone,
          notes: notes ? `${notes}. Producto: ${product.name}` : `Producto: ${product.name}`,
          rate_type: "CON RECAUDO",
          shop_order_id: reference,
          shop_order_number: reference,
          products: [{ id: product.id, price: product.price, quantity }],
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "No pudimos registrar el pedido.");
      const finalId = String(result.order_id || result.id || reference);
      setOrderNumber(finalId);
      setSubmitted(true);
      const message = `Pedido ${finalId}%0A\nProducto: ${product.name}%0ACantidad: ${quantity}%0ATotal: ${formatCOP(total)}%0ANombre: ${name}%0ATeléfono: ${phone}%0ACiudad: ${city}%0ADirección: ${address}%0APago: Contraentrega`;
      window.open(`https://wa.me/${whatsapp}?text=${message}`, "_blank", "noopener,noreferrer");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Intenta nuevamente.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="premium-main">
      <div className="premium-announcement"><span>Envios a toda Colombia</span><b>Oferta disponible por tiempo limitado</b></div>

      <nav className="premium-nav">
        <a className="premium-brand" href="#top" aria-label="777 STORE inicio"><span>777</span><b>STORE</b></a>
        <button className="premium-menu" aria-label="Abrir navegación" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        <div className={`premium-links ${menuOpen ? "show" : ""}`}>
          <a href="#producto" onClick={() => setMenuOpen(false)}>Producto</a>
          <a href="#detalles" onClick={() => setMenuOpen(false)}>Detalles</a>
          <a href="#opiniones" onClick={() => setMenuOpen(false)}>Opiniones</a>
        </div>
        <a className="premium-nav-buy" href="#comprar">Comprar <ArrowRight size={16} /></a>
      </nav>

      <section className="premium-hero" id="top">
        <div className="premium-gallery" id="producto">
          <div className="premium-badge">{product.badge}</div>
          <div className="premium-main-media"><img src={product.images[activeImage]} alt={`${product.name} — imagen ${activeImage + 1}`} /></div>
          <div className="premium-thumbs" aria-label="Galería de imágenes">
            {product.images.map((image, index) => (
              <button key={image} className={activeImage === index ? "active" : ""} onClick={() => setActiveImage(index)} aria-label={`Ver imagen ${index + 1}`}>
                <img src={image} alt="" />
              </button>
            ))}
          </div>
        </div>

        <div className="premium-info">
          <div className="premium-category"><span /> {product.category}</div>
          <h1>{product.name}</h1>
          <p className="premium-lead">{product.description}</p>

          <div className="premium-proof">
            <span><Truck size={18} /> Envío nacional</span>
            <span><ShieldCheck size={18} /> Pago contraentrega</span>
          </div>

          <div className="premium-price">
            <strong>{formatCOP(product.price)}</strong>
            <small>{formatCOP(product.oldPrice)}</small>
            <b>Oferta</b>
          </div>

          <div className="premium-options">
            <span>Incluye</span>
            <div className="premium-pills"><b>Hidrolavadora</b><b>Aspiradora</b><b>Accesorios</b></div>
          </div>

          <div className="premium-quantity">
            <span>Cantidad</span>
            <div><button aria-label="Disminuir" onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button><strong>{quantity}</strong><button aria-label="Aumentar" onClick={() => setQuantity(Math.min(5, quantity + 1))}>+</button></div>
          </div>

          <a className="premium-buy" href="#comprar"><ShoppingBag size={20} /> Comprar ahora <span>{formatCOP(total)}</span></a>
          <div className="premium-stock"><span /> {product.stock} unidades disponibles</div>
        </div>
      </section>

      <section className="premium-benefits">
        <article><Truck /><div><b>Envío a todo el país</b><span>Despacho a nivel nacional</span></div></article>
        <article><ShieldCheck /><div><b>Paga al recibir</b><span>Contraentrega disponible</span></div></article>
        <article><BadgeCheck /><div><b>Producto completo</b><span>Accesorios incluidos</span></div></article>
      </section>

      <section className="premium-details" id="detalles">
        <div className="premium-section-head"><span>TODO EN UN SOLO KIT</span><h2>Limpieza práctica y portátil.</h2></div>
        <div className="premium-detail-grid">
          <div className="premium-detail-card"><img src={product.images[2]} alt="Boquilla y accesorios de limpieza" /><div><span>01</span><h3>6 formas de limpieza</h3><p>Adapta el rocio según la superficie que quieras limpiar.</p></div></div>
          <div className="premium-detail-card"><img src={product.images[6]} alt="Aspiradora portátil recargable" /><div><span>02</span><h3>Aspiradora incluida</h3><p>Complementa la limpieza en interiores, rincones y vehículos.</p></div></div>
          <div className="premium-detail-card"><img src={product.images[7]} alt="Accesorios del combo" /><div><span>03</span><h3>Dos baterías</h3><p>Herramienta portátil para trabajar con más autonomía.</p></div></div>
        </div>
      </section>

      <section className="premium-includes">
        <div className="premium-includes-media"><img src={product.images[5]} alt="Contenido completo del combo" /></div>
        <div className="premium-includes-copy"><span>CONTENIDO DEL KIT</span><h2>Todo lo que necesitas<br />en una sola compra.</h2>
          <div className="premium-checks"><p><Check /> Hidrolavadora portátil</p><p><Check /> Aspiradora recargable</p><p><Check /> Boquillas y accesorios</p><p><Check /> Conexión práctica para limpieza</p></div>
        </div>
      </section>

      <section className="premium-opinions" id="opiniones">
        <div className="premium-section-head"><span>OPINIONES</span><h2>Una compra recién publicada.</h2></div>
        <div className="premium-no-reviews"><BadgeCheck /><div><b>Sin opiniones verificadas todavía</b><p>Las opiniones reales aparecerán aquí después de las primeras entregas y compras verificadas.</p></div></div>
      </section>

      <section className="premium-checkout" id="comprar">
        <div className="premium-checkout-copy"><span>COMPRA CONTRAENTREGA</span><h2>Confirma tu pedido<br />en menos de un minuto.</h2><p>Paga al recibir el producto en tu dirección.</p>
          <div className="premium-checkout-points"><b><Check /> Sin pago adelantado</b><b><Check /> Confirmación por WhatsApp</b><b><Check /> Entrega a nivel nacional</b></div>
        </div>
        <form className="premium-form" onSubmit={submitOrder}>
          {submitted ? (
            <div className="premium-success"><div><Check /></div><span>PEDIDO LISTO</span><h3>Tu pedido {orderNumber} fue registrado.</h3><p>Te confirmaremos cobertura y disponibilidad por WhatsApp.</p></div>
          ) : (
            <>
              <div className="premium-form-head"><div><span>Tu pedido</span><h3>Datos de entrega</h3></div><strong>{formatCOP(total)}</strong></div>
              <label>Nombre completo<input name="name" autoComplete="name" required placeholder="Ej: Laura Gómez" /></label>
              <div className="premium-form-row"><label>Teléfono<input name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="300 000 0000" /></label>
                <label>Departamento<select name="state" required defaultValue=""><option value="" disabled>Selecciona</option><option>Antioquia</option><option>Atlántico</option><option>Bogotá D.C.</option><option>Bolívar</option><option>Boyacá</option><option>Caldas</option><option>Cauca</option><option>Cesar</option><option>Córdoba</option><option>Cundinamarca</option><option>Huila</option><option>Magdalena</option><option>Meta</option><option>Nariño</option><option>Norte de Santander</option><option>Quindío</option><option>Risaralda</option><option>Santander</option><option>Sucre</option><option>Tolima</option><option>Valle del Cauca</option></select></label></div>
              <label>Ciudad<input name="city" autoComplete="address-level2" required placeholder="Ej: Medellín" /></label>
              <label>Dirección<input name="address" autoComplete="street-address" required placeholder="Barrio, calle, carrera y número" /></label>
              <label>Notas<textarea name="notes" rows={3} placeholder="Apartamento, torre o punto de referencia" /></label>
              {error && <div className="premium-error" role="alert">{error}</div>}
              <button className="premium-submit" type="submit" disabled={submitting}>{submitting ? "Registrando pedido..." : "Confirmar pedido"}<ArrowRight size={18} /></button>
              <small><ShieldCheck size={14} /> Tus datos se usan solo para la entrega.</small>
            </>
          )}
        </form>
      </section>

      <section className="premium-faq">
        <div className="premium-section-head"><span>PREGUNTAS</span><h2>Antes de comprar.</h2></div>
        <details><summary>¿Cómo pago?<ChevronRight /></summary><p>Paga al recibir el pedido. Puedes confirmar la entrega por WhatsApp.</p></details>
        <details><summary>¿Qué llega en el combo?<ChevronRight /></summary><p>La hidrolavadora, la aspiradora portátil, baterías y accesorios mostrados en la página.</p></details>
        <details><summary>¿Cuánto tarda el envío?<ChevronRight /></summary><p>El tiempo depende de tu ciudad. Después de confirmar el pedido te informamos la estimación disponible.</p></details>
      </section>

      <footer className="premium-footer"><a className="premium-brand" href="#top"><span>777</span><b>STORE</b></a><p>Compra fácil. Recibe en casa.</p><a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a></footer>
      <a className="premium-mobile-buy" href="#comprar"><span>Comprar ahora</span><strong>{formatCOP(total)}</strong></a>
    </main>
  );
}
