"use client";

import { useMemo, useState } from "react";
import { ArrowRight, BadgeCheck, BatteryCharging, Check, ChevronRight, Droplets, Menu, PackageCheck, ShieldCheck, ShoppingBag, Truck, Wind, Zap } from "lucide-react";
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
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const total = product.price * quantity;

  const whatsappMessage = useMemo(() => {
    const text = `Hola 777 STORE, quiero comprar ${quantity} ${product.name} por ${formatCOP(total)}. Pago contraentrega.`;
    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  }, [quantity, total]);

  function moveGallery(direction: number) {
    setActiveImage((current) => (current + direction + product.images.length) % product.images.length);
  }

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
      window.open(`https://wa.me/${WHATSAPP}?text=${message}`, "_blank", "noopener,noreferrer");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Intenta nuevamente.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="store" id="top">
      <div className="trustbar"><span><Truck size={14} /> Envío a toda Colombia</span><span><ShieldCheck size={14} /> Paga al recibir</span></div>

      <nav className="nav" aria-label="Navegación principal">
        <a className="logo" href="#top" aria-label="777 STORE inicio"><span>777</span><b>STORE</b></a>
        <button className="menu" aria-label="Abrir navegación" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        <div className={`navlinks ${menuOpen ? "open" : ""}`}>
          <a href="#producto" onClick={() => setMenuOpen(false)}>Producto</a>
          <a href="#beneficios" onClick={() => setMenuOpen(false)}>Beneficios</a>
          <a href="#como-comprar" onClick={() => setMenuOpen(false)}>Cómo comprar</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>Preguntas</a>
        </div>
        <a className="navcta" href="#comprar">Comprar ahora <ArrowRight size={16} /></a>
      </nav>

      <header className="hero" id="producto">
        <div className="hero-copy">
          <div className="eyebrow"><span /> Limpieza sin cables complicados</div>
          <h1>Lava y aspira.<br /><em>Sin esfuerzo.</em></h1>
          <p className="hero-lead">Un combo portátil para limpiar el carro, el patio y las zonas difíciles de la casa.</p>
          <div className="hero-offer"><strong>{formatCOP(product.price)}</strong><small>{formatCOP(product.oldPrice)}</small><b>AHORRA $40.000</b></div>
          <div className="hero-actions">
            <a href="#comprar" className="primary"><ShoppingBag size={19} /> Pedir ahora</a>
            <a href="#beneficios" className="secondary">Ver cómo funciona</a>
          </div>
          <div className="hero-trust"><span><Truck size={17} /> Envío nacional</span><span><ShieldCheck size={17} /> Contraentrega</span><span><PackageCheck size={17} /> Combo completo</span></div>
        </div>

        <div className="hero-gallery">
          <div className="badge">6 EN 1 + ASPIRADORA</div>
          <div
            className="main-image"
            onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
            onTouchEnd={(event) => {
              if (touchStart === null) return;
              const distance = event.changedTouches[0].clientX - touchStart;
              if (Math.abs(distance) > 45) moveGallery(distance > 0 ? -1 : 1);
              setTouchStart(null);
            }}
          >
            <img src={product.images[activeImage]} alt={`${product.name}, vista ${activeImage + 1}`} loading={activeImage === 0 ? "eager" : "lazy"} fetchPriority={activeImage === 0 ? "high" : "auto"} />
            <button className="gallery-arrow left" aria-label="Imagen anterior" onClick={() => moveGallery(-1)}>‹</button>
            <button className="gallery-arrow right" aria-label="Imagen siguiente" onClick={() => moveGallery(1)}>›</button>
          </div>
          <div className="thumbs">
            {product.images.map((image, index) => (
              <button key={image} className={activeImage === index ? "active" : ""} onClick={() => setActiveImage(index)} aria-label={`Mostrar imagen ${index + 1}`}>
                <img src={image} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </header>

      <section className="use-strip">
        <div><Droplets /><span><b>Hidrolavadora</b>Presión para limpiar</span></div>
        <div><Wind /><span><b>Aspiradora</b>Para polvo y residuos</span></div>
        <div><BatteryCharging /><span><b>2 baterías</b>Uso portátil</span></div>
        <div><PackageCheck /><span><b>6 boquillas</b>Más usos en una compra</span></div>
      </section>

      <section className="demo" id="beneficios">
        <div className="demo-copy"><span>UN SOLO KIT</span><h2>Deja limpio lo que antes te daba pereza lavar.</h2><p>Una herramienta para el carro, patio, bicicletas, ventanas y rincones. Cambia la boquilla según el trabajo.</p></div>
        <div className="demo-media">
          <img src={product.images[1]} alt="Vista completa del combo" loading="lazy" />
          <div className="demo-mark"><span>Video demostrativo</span><b>PENDIENTE</b><small>Solicitar video real del producto</small></div>
        </div>
      </section>

      <section className="before-after">
        <div className="before-card"><span>ANTES</span><div><PackageCheck /><b>Herramientas separadas</b></div></div>
        <div className="after-card"><span>AHORA</span><div><Zap /><b>Un combo portátil</b></div></div>
        <p>Comparativo visual pendiente de fotos reales antes y después.</p>
      </section>

      <section className="benefit-grid">
        <article><img src={product.images[2]} alt="Accesorios de limpieza" loading="lazy" /><div><span>01</span><h2>Se adapta a cada superficie</h2><p>Incluye boquillas para ajustar el uso según el área que quieras limpiar.</p></div></article>
        <article className="reverse"><img src={product.images[6]} alt="Aspiradora portátil" loading="lazy" /><div><span>02</span><h2>Además aspira donde otros dejan polvo</h2><p>Complementa la limpieza con una aspiradora portátil recargable.</p></div></article>
      </section>

      <section className="box-section">
        <div className="box-copy"><span>QUÉ TRAE EL KIT</span><h2>Todo incluido en una sola caja.</h2></div>
        <div className="box-layout">
          <img src={product.images[5]} alt="Contenido completo del combo" loading="lazy" />
          <div className="callouts">
            <b>1. Hidrolavadora portátil</b><b>2. Aspiradora recargable</b><b>3. Boquillas intercambiables</b><b>4. Conexiones y accesorios</b>
          </div>
        </div>
      </section>

      <section className="specs">
        <div className="spec-head"><span>FICHA CLARA</span><h2>Lo que sí sabemos.</h2></div>
        <div className="spec-grid"><article><b>6</b><span>Boquillas incluidas</span></article><article><b>2</b><span>Baterías en el combo</span></article><article><b>2×1</b><span>Lavadora y aspiradora</span></article><article><b>—</b><span>Especificaciones técnicas pendientes</span></article></div>
      </section>

      <section className="steps" id="como-comprar">
        <div className="spec-head"><span>COMPRA EN 3 PASOS</span><h2>Fácil y sin anticipar el pago.</h2></div>
        <div className="steps-grid"><article><b>1</b><h3>Completa tus datos</h3><p>Escribe nombre, teléfono, ciudad y dirección.</p></article><article><b>2</b><h3>Confirma por WhatsApp</h3><p>Validamos disponibilidad y cobertura contigo.</p></article><article><b>3</b><h3>Paga al recibir</h3><p>Revisa el pedido y paga contraentrega.</p></article></div>
      </section>

      <section className="checkout" id="comprar">
        <div className="checkout-copy"><span>PIDE HOY</span><h2>Compra simple.<br />Entrega segura.</h2><p>Paga contraentrega cuando llegue tu pedido.</p><div className="checkout-points"><b><Check /> Sin pago adelantado</b><b><Check /> Confirmación por WhatsApp</b><b><Check /> Envío a nivel nacional</b></div></div>
        <form className="checkout-form" onSubmit={submitOrder}>
          {submitted ? (
            <div className="success"><div><Check /></div><span>PEDIDO REGISTRADO</span><h3>Tu pedido {orderNumber} quedó listo.</h3><p>Confirmaremos cobertura y disponibilidad por WhatsApp.</p></div>
          ) : (
            <>
              <div className="form-head"><div><span>Tu pedido</span><h3>Datos de entrega</h3></div><strong>{formatCOP(total)}</strong></div>
              <label>Nombre completo<input name="name" required autoComplete="name" placeholder="Ej: Laura Gómez" /></label>
              <div className="form-row"><label>Teléfono<input name="phone" type="tel" required autoComplete="tel" placeholder="300 000 0000" /></label><label>Departamento<select name="state" required defaultValue=""><option value="" disabled>Selecciona</option><option>Antioquia</option><option>Atlántico</option><option>Bogotá D.C.</option><option>Bolívar</option><option>Boyacá</option><option>Caldas</option><option>Cauca</option><option>Cesar</option><option>Córdoba</option><option>Cundinamarca</option><option>Huila</option><option>Magdalena</option><option>Meta</option><option>Nariño</option><option>Norte de Santander</option><option>Quindío</option><option>Risaralda</option><option>Santander</option><option>Sucre</option><option>Tolima</option><option>Valle del Cauca</option></select></label></div>
              <label>Ciudad<input name="city" required autoComplete="address-level2" placeholder="Ej: Medellín" /></label>
              <label>Dirección<input name="address" required autoComplete="street-address" placeholder="Barrio, calle, carrera y número" /></label>
              <label>Notas<textarea name="notes" rows={3} placeholder="Apartamento, torre o punto de referencia" /></label>
              {error && <div className="form-error" role="alert">{error}</div>}
              <button className="submit" type="submit" disabled={submitting}>{submitting ? "Registrando..." : "Confirmar pedido"}<ArrowRight size={18} /></button>
              <small><ShieldCheck size={14} /> Tus datos se usan solo para la entrega.</small>
            </>
          )}
        </form>
      </section>

      <section className="faq" id="faq"><div className="spec-head"><span>PREGUNTAS FRECUENTES</span><h2>Resolvemos lo importante.</h2></div><details><summary>¿Cómo pago?<ChevronRight /></summary><p>Paga al recibir el pedido. Puedes confirmar la entrega por WhatsApp.</p></details><details><summary>¿Qué llega en el combo?<ChevronRight /></summary><p>Hidrolavadora portátil, aspiradora recargable, baterías y accesorios mostrados en la página.</p></details><details><summary>¿Puedo devolver el producto?<ChevronRight /></summary><p>Aplica la ley de retracto durante 5 días desde la recepción. El producto debe estar completo y sin uso.</p></details><details><summary>¿Tiene garantía?<ChevronRight /></summary><p>La garantía por fallas de funcionamiento disponible es de 30 días. Debe recibir soporte desde la recepción del producto.</p></details></section>

      <footer className="footer"><a className="logo" href="#top"><span>777</span><b>STORE</b></a><p>Compra fácil. Recibe en casa.</p><a className="wa" href={whatsappMessage} target="_blank" rel="noreferrer">WhatsApp</a></footer>
      <a className="mobile-buy" href="#comprar"><span>Comprar ahora</span><strong>{formatCOP(total)}</strong></a>
    </main>
  );
}
