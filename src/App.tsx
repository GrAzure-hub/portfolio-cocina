import { menuItems } from './data/menu'
import ContactForm from './components/ContactForm'
import './App.css'

const imageBase = `${import.meta.env.BASE_URL}images/`

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label="Mesa, volver al inicio">
        <span className="brand__mark" aria-hidden="true">M</span>
        <span className="brand__name">mesa<span>.</span></span>
      </a>
      <nav className="site-nav" aria-label="Navegación principal">
        <a href="#menu">Carta</a>
        <a href="#experiencia">La experiencia</a>
        <a href="#contacto">Contacto</a>
      </nav>
      <span className="demo-label">Concepto personalizable</span>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero section-wrap" id="inicio" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="eyebrow"><span /> Una idea para un restaurante</p>
        <h1 id="hero-title">Una mesa.<br />Muchas historias.</h1>
        <p className="hero__intro">
          Un sitio cálido y sencillo para presentar una cocina, compartir su carta
          y acercar cada visita.
        </p>
        <div className="hero__actions">
          <a className="button button--primary" href="#menu">
            Explorar la carta <span aria-hidden="true">↘</span>
          </a>
          <a className="text-link" href="#experiencia">Conocer la propuesta</a>
        </div>
        <p className="hero__caption">Diseño de muestra · contenido adaptable a cada negocio</p>
      </div>
      <div className="hero__visual">
        <img
          className="hero__image"
          src={`${imageBase}chef-at-work.webp`}
          alt="Cocinero emplatando una preparación"
          fetchPriority="high"
        />
        <div className="hero__stamp" aria-hidden="true">
          <span>HECHO</span>
          <span>PARA</span>
          <span>COMPARTIR</span>
        </div>
        <span className="hero__index" aria-hidden="true">01 / 03</span>
      </div>
    </section>
  )
}

function MenuSection() {
  return (
    <section className="menu-section section-wrap" id="menu" aria-labelledby="menu-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Una carta de ejemplo</p>
          <h2 id="menu-title">De la cocina<br />a la mesa.</h2>
        </div>
        <p className="section-heading__note">
          Las especialidades, descripciones y precios se definen con cada cliente.
        </p>
      </div>
      <div className="menu-grid">
        {menuItems.map((item, index) => (
          <article className="menu-card" key={item.title}>
            <div className="menu-card__image-wrap">
              <img
                src={`${imageBase}${item.image}`}
                alt={item.imageAlt}
                loading="lazy"
                decoding="async"
              />
              <span className="menu-card__number">0{index + 1}</span>
            </div>
            <p className="menu-card__category">{item.category}</p>
            <h3>{item.title}</h3>
            <p className="menu-card__description">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function ExperienceSection() {
  return (
    <section className="experience-section" id="experiencia" aria-labelledby="experience-title">
      <div className="experience-section__inner section-wrap">
        <div>
          <p className="eyebrow eyebrow--light">Más que una carta</p>
          <h2 id="experience-title">El plan empieza<br />antes de llegar.</h2>
          <p className="experience-section__copy">
            Reservas, pedidos y datos del local pueden integrarse según las
            necesidades reales del restaurante.
          </p>
        </div>
        <div className="experience-options">
          <article className="experience-card">
            <span className="experience-card__icon" aria-hidden="true">01</span>
            <h3>Una mesa lista</h3>
            <p>Un recorrido claro para consultar disponibilidad y organizar una visita.</p>
            <a href="#contacto">Ver el formulario <span aria-hidden="true">↗</span></a>
          </article>
          <article className="experience-card experience-card--accent">
            <span className="experience-card__icon" aria-hidden="true">02</span>
            <h3>Para llevar</h3>
            <p>Una sección flexible para mostrar opciones de retiro o entrega.</p>
            <a href="#contacto">Conversar la idea <span aria-hidden="true">↗</span></a>
          </article>
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section className="contact-section section-wrap" id="contacto" aria-labelledby="contact-title">
      <div className="contact-section__intro">
        <p className="eyebrow">Siguiente paso</p>
        <h2 id="contact-title">Tu idea merece<br />su propio espacio.</h2>
        <p>
          Esta demostración muestra el recorrido. La identidad, el contenido y
          los canales de contacto se acuerdan con cada negocio.
        </p>
        <div className="contact-note">
          <span aria-hidden="true">✳</span>
          <p>Formulario de muestra: no envía ni guarda información.</p>
        </div>
      </div>
      <ContactForm />
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <a className="brand brand--footer" href="#inicio">
        <span className="brand__mark" aria-hidden="true">M</span>
        <span className="brand__name">mesa<span>.</span></span>
      </a>
      <p>Concepto digital para un restaurante · Personalizable</p>
      <a href="#inicio" className="footer-top">Volver arriba ↑</a>
    </footer>
  )
}

function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Header />
      <main id="contenido">
        <Hero />
        <MenuSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

export default App
