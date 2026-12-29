import { ArrowRight, Headphones, Menu, ShieldCheck, ShoppingBag, Star, Truck, Zap } from "lucide-react";
import { formatCOP, products } from "@/lib/products";

function ProductVisual({ accent, index }: { accent: string; index: number }) {
  return (
    <div className={`product-visual ${accent}`}>
      <div className="orb orb-one" />
      <div className="orb orb-two" />
      <div className={`device device-${index + 1}`}>
        {index === 0 && <div className="projector-lens" />}
        {index === 1 && <><span /><span /></>}
        {index === 2 && <><i /><i /><i /></>}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <nav className="nav shell" aria-label="Navegación principal">
        <a className="brand" href="#" aria-label="777 STORE inicio">
          <span>777</span><b>STORE</b>
        </a>
        <div className="nav-links">
          <a href="#productos">Productos</a>
          <a href="#beneficios">Cómo comprar</a>
          <a href="#contacto">Contacto</a>
        </div>
        <div className="nav-actions">
          <button className="icon-button" aria-label="Abrir menú"><Menu size={20} /></button>
          <button className="bag-button" aria-label="Abrir carrito"><ShoppingBag size={19} /><span>0</span></button>
        </div>
      </nav>

      <header className="hero shell">
        <div className="hero-copy">
          <div className="eyebrow"><span /><b>Tecnología que sorprende</b></div>
          <h1>Lo nuevo,<br /><em>ahora.</em></h1>
          <p>Productos innovadores seleccionados para hacer tu día más fácil. Pocos, probados y listos para sorprenderte.</p>
          <div className="hero-actions">
            <a className="primary-button" href="#productos">Ver colección <ArrowRight size={18} /></a>
            <a className="text-button" href="#beneficios">¿Por qué 777?</a>
          </div>
          <div className="proof">
            <div className="avatars"><span>A</span><span>M</span><span>C</span></div>
            <div><div className="stars"><Star /><Star /><Star /><Star /><Star /></div><small>Compradores satisfechos</small></div>
          </div>
        </div>

        <div className="hero-art" aria-label="Producto destacado">
          <div className="hero-grid" />
          <div className="hero-badge"><Zap size={16} /> TENDENCIA 2026</div>
          <div className="hero-product">
            <div className="headband"><span /></div>
            <div className="speaker"><i /><i /><i /><i /><i /></div>
          </div>
          <div className="float-card card-top"><span>40</span><small>% OFF</small></div>
          <div className="float-card card-bottom"><b>Diseño premium</b><small>Ligero · Inteligente</small></div>
        </div>
      </header>

      <section className="ticker" aria-label="Beneficios">
        <div><Truck /> ENVÍO A TODA COLOMBIA</div><i />
        <div><ShieldCheck /> COMPRA PROTEGIDA</div><i />
        <div><Headphones /> SOPORTE REAL</div><i />
        <div><Zap /> ENTREGA RÁPIDA</div>
      </section>

      <section className="products shell" id="productos">
        <div className="section-heading">
          <div><span>LA SELECCIÓN</span><h2>Solo lo que vale la pena.</h2></div>
          <a href="#">Ver todos <ArrowRight size={16} /></a>
        </div>

        <div className="product-grid">
          {products.map((product, index) => (
            <article className="product-card" key={product.id}>
              <div className="card-image">
                <span className="badge">{product.badge}</span>
                <button aria-label={`Agregar ${product.name} a favoritos`}>♡</button>
                <ProductVisual accent={product.accent} index={index} />
              </div>
              <div className="card-content">
                <span className="category">{product.category}</span>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="features">{product.features.map((feature) => <span key={feature}>{feature}</span>)}</div>
                <div className="card-footer">
                  <div><small>{formatCOP(product.oldPrice)}</small><strong>{formatCOP(product.price)}</strong></div>
                  <button aria-label={`Agregar ${product.name} al carrito`}><ShoppingBag size={18} /></button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="benefits shell" id="beneficios">
        <div className="benefit"><span>01</span><div><Truck /><h3>Envío seguro</h3><p>Despacho a nivel nacional con seguimiento disponible.</p></div></div>
        <div className="benefit"><span>02</span><div><ShieldCheck /><h3>Compra protegida</h3><p>Pagos confiables y atención antes y después de comprar.</p></div></div>
        <div className="benefit"><span>03</span><div><Headphones /><h3>Te acompañamos</h3><p>Un equipo real disponible por WhatsApp.</p></div></div>
      </section>

      <footer id="contacto">
        <a className="brand" href="#"><span>777</span><b>STORE</b></a>
        <p>Innovación para Colombia.</p>
        <a href="https://wa.me/573001234567" target="_blank" rel="noreferrer">WhatsApp</a>
      </footer>
    </main>
  );
}
