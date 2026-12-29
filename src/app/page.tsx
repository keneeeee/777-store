"use client";

import { useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, Check, ChevronRight, Menu, ShieldCheck, ShoppingBag, Star, Truck, X } from "lucide-react";
import { formatCOP, products } from "@/lib/products";

const product = products[0];
const WHATSAPP = "573148388675";

export default function Home() {
  const [quantity, setQuantity] = useState(1);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const total = product.price * quantity;
  const whatsappMessage = useMemo(() => {
    const text = `Hola 777 STORE, quiero comprar ${quantity} Cepillo Alisador Iónico por ${formatCOP(total)}. Pago contra entrega.`;
    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  }, [quantity, total]);

  async function submitCheckout(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const address = String(data.get("address") || "").trim();
    const city = String(data.get("city") || "").trim();
    const state = String(data.get("state") || "").trim();
    const notes = String(data.get("notes") || "").trim();

    if (!name || !phone || !address || !city || !state) return;

    setSubmitting(true);
    setErrorMessage("");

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
      if (!response.ok) throw new Error(result.error || "No pudimos registrar el pedido en Dropi.");

      setOrderNumber(String(result.order_id || result.id || reference));
      setSubmitted(true);

      const message = `Pedido ${String(result.order_id || result.id || reference)}%0A\nProducto: ${product.name}%0ACantidad: ${quantity}%0ATotal: ${formatCOP(total)}%0ANombre: ${name}%0ATeléfono: ${phone}%0ACiudad: ${city}%0ADirección: ${address}%0APago: Contraentrega`;
      window.open(`https://wa.me/${WHATSAPP}?text=${message}`, "_blank", "noopener,noreferrer");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "No pudimos registrar el pedido. Intenta nuevamente por WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main>
      <div className="announcement">ENVÍO CONTRAENTREGA · PAGA CUANDO RECIBAS TU PEDIDO</div>

      <nav className="nav shell" aria-label="Navegación principal">
        <a className="brand" href="#" aria-label="777 STORE inicio"><span>777</span><b>STORE</b></a>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#producto" onClick={() => setMenuOpen(false)}>Producto</a>
          <a href="#como-funciona" onClick={() => setMenuOpen(false)}>Cómo funciona</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>Preguntas</a>
        </div>
        <div className="nav-actions">
          <button className="menu-button" aria-label="Abrir menú" onClick={() => setMenuOpen(!menuOpen)}><Menu size={21} /></button>
          <button className="bag-button" aria-label="Abrir pedido" onClick={() => setCartOpen(true)}>
            <ShoppingBag size={19} /><span>{quantity}</span>
          </button>
        </div>
      </nav>

      <header className="hero shell" id="producto">
        <div className="hero-gallery">
          <div className="hero-tag"><span /> PEINADO DE SALÓN EN MINUTOS</div>
          <img src={product.image} alt="Cepillo alisador iónico para cabello" />
          <div className="gallery-badge"><b>5</b><span>pasos<br />reales</span></div>
          <div className="stock-badge"><span /> disponible hoy</div>
        </div>

        <div className="hero-copy">
          <div className="eyebrow"><BadgeCheck size={16} /> Belleza inteligente</div>
          <h1>Alisado <em>iónico.</em></h1>
          <p className="hero-description">Desenreda, alisa y aporta brillo sin pasar media hora frente al espejo. Un cepillo práctico para lucir cabello cuidado todos los días.</p>

          <div className="rating"><div>{[1,2,3,4,5].map((star) => <Star key={star} />)}</div><b>4.8</b><span>compradores satisfechos</span></div>

          <div className="price-block">
            <strong>{formatCOP(product.price)}</strong>
            <small>{formatCOP(product.oldPrice)}</small>
            <span>Ahorra 12%</span>
          </div>

          <div className="quantity-row">
            <span>Cantidad</span>
            <div className="stepper">
              <button aria-label="Reducir cantidad" onClick={() => setQuantity((value) => Math.max(1, value - 1))}>−</button>
              <b>{quantity}</b>
              <button aria-label="Aumentar cantidad" onClick={() => setQuantity((value) => Math.min(5, value + 1))}>+</button>
            </div>
          </div>

          <button className="buy-button" onClick={() => document.getElementById("checkout")?.scrollIntoView({ behavior: "smooth" })}>
            Comprar contraentrega <ArrowRight size={20} />
          </button>

          <div className="trust-row">
            <span><Truck /> Envía a Colombia</span>
            <span><ShieldCheck /> Pago protegido</span>
          </div>
        </div>
      </header>

      <section className="ticker" aria-label="Beneficios"><div><Truck /> CONTRAENTREGA</div><i /><div><ShieldCheck /> COMPRA SEGURA</div><i /><div><BadgeCheck /> ENVÍO NACIONAL</div><i /><div><Star /> CALIDAD PROBADA</div></section>

      <section className="features-section shell" id="como-funciona">
        <div className="section-title"><span>¿POR QUÉ ESTE CEPILLO?</span><h2>Resultado rápido y cuidado.</h2></div>
        <div className="feature-grid">
          <article><b>01</b><div className="feature-icon">⚡</div><h3>Calentamiento rápido</h3><p>Se prepara para comenzar tu rutina sin largas esperas.</p></article>
          <article><b>02</b><div className="feature-icon">≈</div><h3>Ionización contra el frizz</h3><p>Ayuda a reducir el aspecto seco y deja las puntas con mejor acabado.</p></article>
          <article><b>03</b><div className="feature-icon">⌁</div><h3>Una sola herramienta</h3><p>Alisa, desenreda y peina mientras organizas tu cabello.</p></article>
        </div>
      </section>

      <section className="checkout-section" id="checkout">
        <div className="shell checkout-grid">
          <div className="checkout-copy">
            <span>COMPRA SEGURA</span>
            <h2>Haz tu pedido<br />sin riesgos.</h2>
            <p>Paga únicamente cuando recibas el producto en tu dirección.</p>
            <div className="checkout-benefits">
              <span><Check /> Confirmación por WhatsApp</span>
              <span><Check /> Información enviada directamente a Dropi</span>
              <span><Check /> Seguimiento disponible al despachar</span>
            </div>
          </div>

          <form className="checkout-card" onSubmit={submitCheckout}>
            {submitted ? (
              <div className="success-state">
                <div className="success-icon"><Check /></div>
                <span>PEDIDO REGISTRADO</span>
                <h3>¡Tu pedido {orderNumber} quedó listo!</h3>
                <p>Te confirmaremos por WhatsApp la cobertura y disponibilidad antes del envío.</p>
                <a href={whatsappMessage} target="_blank" rel="noreferrer">Continuar en WhatsApp <ChevronRight size={17} /></a>
              </div>
            ) : (
              <>
                <div className="checkout-heading"><div><span>TU PEDIDO</span><h3>Datos de entrega</h3></div><strong>{formatCOP(total)}</strong></div>
                <label>Nombre completo<input name="name" autoComplete="name" required placeholder="Ej: Laura Gómez" /></label>
                <div className="form-row">
                  <label>Teléfono<input name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="300 000 0000" /></label>
                  <label>Departamento<select name="state" required defaultValue=""><option value="" disabled>Selecciona</option><option>Antioquia</option><option>Atlántico</option><option>Bogotá D.C.</option><option>Bolívar</option><option>Boyacá</option><option>Caldas</option><option>Caquetá</option><option>Cauca</option><option>Cesar</option><option>Córdoba</option><option>Cundinamarca</option><option>Huila</option><option>La Guajira</option><option>Magdalena</option><option>Meta</option><option>Nariño</option><option>Norte de Santander</option><option>Quindío</option><option>Risaralda</option><option>San Andrés y Providencia</option><option>Santander</option><option>Sucre</option><option>Tolima</option><option>Valle del Cauca</option></select></label>
                </div>
                <label>Ciudad<input name="city" autoComplete="address-level2" required placeholder="Ej: Medellín" /></label>
                <label>Dirección<input name="address" autoComplete="street-address" required placeholder="Barrio, calle, carrera y número" /></label>
                <label>Notas opcionales<textarea name="notes" rows={3} placeholder="Apartamento, torre, punto de referencia..." /></label>
                {errorMessage && <div className="form-error" role="alert">{errorMessage}</div>}
                <button className="checkout-button" type="submit" disabled={submitting}>{submitting ? "Registrando pedido..." : "Confirmar contraentrega"} <ArrowRight size={18} /></button>
                <small className="form-note"><ShieldCheck size={14} /> Tus datos solo se usan para entregar el pedido.</small>
              </>
            )}
          </form>
        </div>
      </section>

      <section className="faq shell" id="faq">
        <div className="section-title"><span>PREGUNTAS FRECUENTES</span><h2>Todo lo que debes saber.</h2></div>
        <details><summary>¿Cómo puedo pagar?</summary><p>Paga contraentrega cuando recibas el pedido en tu dirección.</p></details>
        <details><summary>¿Cuál es el tiempo de entrega?</summary><p>El envío depende de tu ciudad. Después de confirmar el pedido te informaremos el estimado disponible.</p></details>
        <details><summary>¿Qué incluye el pedido?</summary><p>El Cepillo Alisador Iónico Para Cabello listo para usar según sus instrucciones.</p></details>
      </section>

      <footer id="contacto"><a className="brand" href="#"><span>777</span><b>STORE</b></a><p>Belleza a domicilio.</p><a className="footer-whatsapp" href={whatsappMessage} target="_blank" rel="noreferrer">WhatsApp</a></footer>

      {cartOpen && (
        <div className="overlay" onMouseDown={(event) => event.target === event.currentTarget && setCartOpen(false)}>
          <aside className="cart-drawer" aria-label="Resumen del pedido">
            <div className="cart-header"><h2>Tu pedido</h2><button aria-label="Cerrar" onClick={() => setCartOpen(false)}><X /></button></div>
            <div className="cart-product">
              <img src={product.image} alt="Cepillo alisador iónico" />
              <div><span>{product.category}</span><h3>{product.shortName}</h3><b>{formatCOP(product.price)}</b></div>
              <div className="mini-stepper"><button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button><b>{quantity}</b><button onClick={() => setQuantity(Math.min(5, quantity + 1))}>+</button></div>
            </div>
            <div className="cart-total"><span>Total</span><strong>{formatCOP(total)}</strong></div>
            <button className="cart-buy" onClick={() => { setCartOpen(false); document.getElementById("checkout")?.scrollIntoView({ behavior: "smooth" }); }}>Continuar con el pedido <ArrowRight size={18} /></button>
            <small>Pago contraentrega disponible</small>
          </aside>
        </div>
      )}
    </main>
  );
}
