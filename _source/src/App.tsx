import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  FlaskConical,
  Truck,
  PackageCheck,
  ShieldCheck,
  MessageCircle,
  ArrowRight,
  Menu,
  X,
  Building2,
  Sparkles,
  Clock,
} from 'lucide-react';
import { PRODUCT_LINES, buildWhatsAppLink } from './data/catalog';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<string>('Todos');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Contact / Quote form state
  const [formData, setFormData] = useState({
    nombre: '',
    empresa: '',
    telefono: '',
    rubro: 'Mayorista / Revendedor',
    mensaje: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const categories = ['Todos', ...PRODUCT_LINES.map((p) => p.category)];
  const filteredProducts =
    activeCategory === 'Todos'
      ? PRODUCT_LINES
      : PRODUCT_LINES.filter((p) => p.category === activeCategory);

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hola EyE Química! Soy ${formData.nombre}${
      formData.empresa ? ` (${formData.empresa})` : ''
    }. Tipo de consulta: ${formData.rubro}. Tel: ${formData.telefono}. Consulta: ${
      formData.mensaje || 'Quisiera recibir la lista de precios actualizada.'
    }`;
    setSubmitted(true);
    window.open(buildWhatsAppLink(text), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Info Strip */}
      <div className="bg-[#0B1F3A] text-slate-200 text-xs sm:text-sm py-2 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#F58634]" />
              Av. Monseñor Bufano 4201 (esq. Terrada), San Justo
            </span>
            <a
              href="tel:+541151752002"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#00AEEF]" />
              (11) 5175-2002
            </a>
          </div>
          <div className="hidden md:flex items-center gap-4 text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-[#00AEEF]" />
              Envíos CABA, GBA y despachos por expreso al interior
            </span>
          </div>
        </div>
      </div>

      {/* Sticky Glass Navbar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#inicio" className="flex items-center gap-3 group">
            <img
              src="./assets/logo.png"
              alt="Logo EyE Química"
              className="w-12 h-12 rounded-full shadow-sm ring-2 ring-amber-400/50 group-hover:scale-105 transition-transform"
            />
            <div>
              <span className="block font-display font-extrabold text-xl tracking-tight text-[#0B1F3A] leading-none">
                EyE Química
              </span>
              <span className="block text-xs font-medium text-slate-500 mt-0.5">
                San Justo · +40 años fabricando
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-700">
            <a href="#inicio" className="hover:text-[#009FE3] transition-colors">
              Inicio
            </a>
            <a href="#productos" className="hover:text-[#009FE3] transition-colors">
              Productos
            </a>
            <a href="#servicios" className="hover:text-[#009FE3] transition-colors">
              Servicios
            </a>
            <a href="#nosotros" className="hover:text-[#009FE3] transition-colors">
              Nosotros
            </a>
            <a href="#contacto" className="hover:text-[#009FE3] transition-colors">
              Contacto
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={buildWhatsAppLink(
                'Hola EyE Química! Quisiera solicitar la lista de precios mayorista actualizada.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#F58634] hover:bg-[#e07424] text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-sm transition-all hover:shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              Pedir Lista de Precios
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label="Abrir menú"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-3 shadow-lg">
            {['Inicio', 'Productos', 'Servicios', 'Nosotros', 'Contacto'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-base font-semibold text-slate-800 hover:text-[#009FE3]"
              >
                {item}
              </a>
            ))}
            <a
              href={buildWhatsAppLink(
                'Hola EyE Química! Quisiera solicitar la lista de precios.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-[#F58634] text-white font-semibold py-3 rounded-xl"
            >
              <MessageCircle className="w-4 h-4" />
              Pedir Lista por WhatsApp
            </a>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* HERO SECTION */}
        <section
          id="inicio"
          className="relative overflow-hidden bg-gradient-to-br from-[#0B1F3A] via-[#0F2D52] to-[#083B5C] text-white"
        >
          {/* Decorative subtle grid & glow */}
          <div
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.35) 1px, transparent 0)',
              backgroundSize: '32px 32px',
            }}
          />
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#00AEEF]/25 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#F58634]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-sky-200 text-xs sm:text-sm font-semibold">
                  <Sparkles className="w-4 h-4 text-[#F58634]" />
                  +40 años de trayectoria en San Justo · Venta Mayorista y Minorista
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]">
                  Productos Químicos y de Limpieza{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-[#FBBF24]">
                    Directo de Fábrica
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-slate-200/90 max-w-2xl leading-relaxed">
                  Fabricamos y comercializamos insumos químicos para industrias, hoteles,
                  consorcios, lavaderos y comercios. Desarrollamos{' '}
                  <strong className="text-white">fórmulas a medida</strong> con el mejor equilibrio
                  entre calidad, precio y atención personalizada.
                </p>

                <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                  <a
                    href={buildWhatsAppLink(
                      'Hola EyE Química! Quisiera consultar por productos y lista de precios.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 bg-[#F58634] hover:bg-[#e27422] text-white font-bold px-7 py-4 rounded-xl shadow-lg shadow-orange-950/30 transition-all hover:-translate-y-0.5"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Consultar por WhatsApp
                  </a>
                  <a
                    href="#productos"
                    className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold px-7 py-4 rounded-xl backdrop-blur-xs transition-all"
                  >
                    Ver las 6 Líneas
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

                <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Atención a empresas y revendedores
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Envasado y fórmulas personalizadas
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Mercado Pago y envíos a todo el país
                  </span>
                </div>
              </div>

              {/* Right visual showcase card */}
              <div className="lg:col-span-5">
                <div className="relative bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl p-6 sm:p-7 shadow-2xl">
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <img
                        src="./assets/logo.png"
                        alt="EyE Química"
                        className="w-14 h-14 rounded-full ring-2 ring-[#F58634]"
                      />
                      <div>
                        <p className="font-display font-bold text-lg text-white">
                          EyE Química San Justo
                        </p>
                        <p className="text-xs text-sky-200">Fábrica & Distribución Directa</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-bold">
                      Stock Permanente
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3.5">
                    <div className="bg-slate-950/40 rounded-2xl p-4 border border-white/10">
                      <p className="font-display text-3xl font-extrabold text-[#38BDF8]">+40</p>
                      <p className="text-xs text-slate-300 mt-1">
                        Años de experiencia en el rubro químico
                      </p>
                    </div>
                    <div className="bg-slate-950/40 rounded-2xl p-4 border border-white/10">
                      <p className="font-display text-3xl font-extrabold text-[#FBBF24]">6</p>
                      <p className="text-xs text-slate-300 mt-1">
                        Líneas especializadas + desarrollo a medida
                      </p>
                    </div>
                    <div className="bg-slate-950/40 rounded-2xl p-4 border border-white/10 col-span-2 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs uppercase tracking-wider text-sky-300 font-bold">
                          Medios de pago & envíos
                        </p>
                        <p className="text-sm text-white font-semibold mt-0.5">
                          CABA, GBA y Expresos al Interior
                        </p>
                      </div>
                      <img
                        src="./assets/isologoHorizontal.png"
                        alt="Mercado Pago"
                        className="h-7 bg-white rounded-md px-2 py-1 object-contain"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRODUCTS SECTION */}
        <section id="productos" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#009FE3] mb-2">
              Catálogo Especializado
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B1F3A]">
              Nuestras 6 Líneas de Productos
            </h2>
            <p className="mt-3 text-slate-600 text-base sm:text-lg">
              Soluciones concentradas a granel y envasadas para empresas, comercios, revendedores y
              hogares. Tocá cualquier rubro para solicitar la lista de precios actualizada.
            </p>
          </div>

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-12">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0B1F3A] text-white shadow-md'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-[#009FE3] hover:text-[#009FE3]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Product Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((line) => (
              <article
                key={line.id}
                className="group bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="relative h-56 overflow-hidden bg-slate-900">
                  <img
                    src={line.image}
                    alt={line.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-[#0B1F3A]/20 to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 text-[#0B1F3A] text-xs font-bold shadow-sm">
                    {line.badge}
                  </span>
                  <h3 className="absolute bottom-4 left-4 right-4 font-display font-extrabold text-xl text-white leading-snug drop-shadow-sm">
                    {line.shortTitle}
                  </h3>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-sm font-semibold text-[#009FE3] mb-2">{line.tagline}</p>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">{line.description}</p>

                  <ul className="space-y-2 mb-6 flex-1">
                    {line.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#009FE3] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={buildWhatsAppLink(
                      `Hola EyE Química! Quisiera recibir la lista de precios de la línea: ${line.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full bg-slate-900 hover:bg-[#F58634] text-white font-semibold text-sm py-3 px-4 rounded-xl transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Pedir Precios de esta Línea
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SERVICES / VALUE PROP */}
        <section id="servicios" className="py-20 bg-white border-y border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#F58634] mb-2">
                Valor Agregado Directo de Fábrica
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B1F3A]">
                Servicios Pensados para Empresas y Revendedores
              </h2>
              <p className="mt-3 text-slate-600 text-base sm:text-lg">
                No solo vendemos productos de limpieza: te acompañamos con formulación, envasado y
                logística adaptada a tu negocio.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: FlaskConical,
                  color: 'text-[#009FE3] bg-sky-50',
                  title: 'Fórmulas a Medida',
                  desc: 'Ajustamos principio activo, color, consistencia, fragancia y costo objetivo según lo que tu empresa o cliente necesite.',
                },
                {
                  icon: PackageCheck,
                  color: 'text-[#F58634] bg-orange-50',
                  title: 'Envasado a Solicitud',
                  desc: 'Fraccionamiento en bidones, tambores o envases especiales listos para reventa, consorcios o consumo industrial.',
                },
                {
                  icon: Truck,
                  color: 'text-emerald-600 bg-emerald-50',
                  title: 'Envíos CABA, GBA e Interior',
                  desc: 'Entregas programadas en Capital y Gran Buenos Aires, y despacho sin cargo hasta el expreso para clientes del interior.',
                },
                {
                  icon: Building2,
                  color: 'text-indigo-600 bg-indigo-50',
                  title: 'Mayorista y Minorista',
                  desc: 'Atendemos desde compras particulares en nuestro local de San Justo hasta abastecimiento mensual para industrias y hoteles.',
                },
              ].map((srv) => {
                const Icon = srv.icon;
                return (
                  <div
                    key={srv.title}
                    className="p-6 rounded-3xl bg-slate-50 border border-slate-200/80 hover:border-sky-300 transition-colors"
                  >
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${srv.color}`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#0B1F3A] mb-2">
                      {srv.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{srv.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ABOUT US */}
        <section id="nosotros" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="bg-[#0B1F3A] rounded-[2rem] p-8 sm:p-12 lg:p-16 text-white overflow-hidden relative">
            <div className="absolute right-0 top-0 w-80 h-80 bg-[#00AEEF]/15 rounded-full blur-3xl pointer-events-none" />
            <div className="grid lg:grid-cols-12 gap-10 items-center relative">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#FBBF24]">
                  Nuestra Trayectoria
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight">
                  Más de 40 años respaldando la higiene de empresas y comercios
                </h2>
                <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                  En <strong className="text-white">EyE Química</strong> nos dedicamos desde hace
                  más de cuatro décadas a la fabricación y comercialización de productos químicos
                  para industrias, artículos de limpieza y productos de belleza en San Justo.
                </p>
                <p className="text-slate-300 text-base leading-relaxed">
                  Nuestra experiencia nos permite asesorarte de forma directa para que elijas el
                  rendimiento exacto que necesitás, combinando calidad constante, precios de fábrica
                  y cumplimiento en cada entrega.
                </p>
              </div>

              <div className="lg:col-span-5 space-y-3.5">
                {[
                  'Más de 40 años de experiencia comprobada',
                  'Atención personalizada por especialistas del rubro',
                  'Excelente relación calidad–precio directo de fábrica',
                  'Desarrollo de fórmulas a la medida del cliente',
                  'Ventas mayoristas, minoristas y a revendedores',
                  'Pagos con Mercado Pago y presencia en Mercado Libre',
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-3 bg-white/8 border border-white/10 rounded-xl px-4 py-3"
                  >
                    <ShieldCheck className="w-5 h-5 text-[#38BDF8] shrink-0" />
                    <span className="text-sm font-medium text-slate-100">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT & QUOTE SECTION */}
        <section id="contacto" className="py-20 bg-white border-t border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              {/* Left Info + Map */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#009FE3] mb-2">
                    Contacto Directo
                  </span>
                  <h2 className="font-display text-3xl font-extrabold text-[#0B1F3A]">
                    Pedí tu presupuesto o visitanos en San Justo
                  </h2>
                  <p className="mt-2 text-slate-600 text-sm sm:text-base">
                    Dejanos tu consulta para solicitar lista de precios, coordinar pedidos
                    mayoristas o desarrollar una fórmula a medida.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <MapPin className="w-5 h-5 text-[#F58634] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-sm text-[#0B1F3A]">Dirección</p>
                      <p className="text-sm text-slate-600">
                        Av. Monseñor Bufano 4201 (esquina Terrada), San Justo, Provincia de Buenos
                        Aires
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <Phone className="w-5 h-5 text-[#009FE3] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-sm text-[#0B1F3A]">Teléfono / WhatsApp</p>
                      <a
                        href="tel:+541151752002"
                        className="text-sm text-slate-600 hover:text-[#009FE3] font-medium"
                      >
                        (11) 5175-2002
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <Mail className="w-5 h-5 text-[#009FE3] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-sm text-[#0B1F3A]">Correo Electrónico</p>
                      <a
                        href="mailto:info@eyequimica.com.ar"
                        className="text-sm text-slate-600 hover:text-[#009FE3] font-medium"
                      >
                        info@eyequimica.com.ar
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <Clock className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-sm text-[#0B1F3A]">Atención</p>
                      <p className="text-sm text-slate-600">
                        Lunes a Viernes · Venta directa al público, empresas y distribuidores
                      </p>
                    </div>
                  </div>
                </div>

                {/* Embedded Map */}
                <div className="rounded-2xl overflow-hidden border border-slate-200 h-56 shadow-xs">
                  <iframe
                    title="Ubicación EyE Química San Justo"
                    src="https://www.google.com/maps?q=Av.+Monse%C3%B1or+Bufano+4201,+San+Justo,+Buenos+Aires,+Argentina&output=embed"
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              {/* Right Quote Form */}
              <div className="lg:col-span-7 bg-slate-50 rounded-3xl p-7 sm:p-10 border border-slate-200 shadow-xs">
                <h3 className="font-display text-2xl font-extrabold text-[#0B1F3A] mb-2">
                  Solicitar Lista de Precios o Presupuesto
                </h3>
                <p className="text-sm text-slate-600 mb-6">
                  Completá tus datos y enviamos tu consulta directo a nuestro equipo comercial por
                  WhatsApp para responderte en el día.
                </p>

                <form onSubmit={handleQuoteSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Nombre y Apellido *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.nombre}
                        onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                        placeholder="Ej: Martín Gómez"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#009FE3]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Empresa / Comercio (opcional)
                      </label>
                      <input
                        type="text"
                        value={formData.empresa}
                        onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                        placeholder="Ej: Hotel / Consorcio / Revendedor"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#009FE3]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Teléfono / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.telefono}
                        onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                        placeholder="Ej: 11 5555-1234"
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#009FE3]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Tipo de Compra
                      </label>
                      <select
                        value={formData.rubro}
                        onChange={(e) => setFormData({ ...formData, rubro: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#009FE3]"
                      >
                        <option>Mayorista / Revendedor</option>
                        <option>Empresas / Hoteles / Consorcios</option>
                        <option>Piscinas y Jardines</option>
                        <option>Lavadero de Autos / Ropa</option>
                        <option>Desarrollo de Fórmula a Medida</option>
                        <option>Compra Minorista</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                      Productos o Consulta
                    </label>
                    <textarea
                      rows={4}
                      value={formData.mensaje}
                      onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                      placeholder="Contanos qué productos necesitás, cantidades estimadas o si requerís envío..."
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#009FE3]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 bg-[#F58634] hover:bg-[#e07424] text-white font-bold py-4 px-6 rounded-xl shadow-md transition-all cursor-pointer"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Enviar Consulta por WhatsApp
                  </button>

                  {submitted && (
                    <p className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2.5 font-medium">
                      ¡Listo! Se abrió WhatsApp con tu consulta armada para nuestro equipo comercial.
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#0B1F3A] text-slate-300 py-10 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src="./assets/logo.png" alt="EyE Química" className="w-9 h-9 rounded-full" />
            <div className="text-sm">
              <span className="font-display font-bold text-white">EyE Química San Justo</span>
              <span className="block text-xs text-slate-400">
                Av. Monseñor Bufano 4201 · (11) 5175-2002 · info@eyequimica.com.ar
              </span>
            </div>
          </div>
          <p className="text-xs text-slate-400">
            © 2027 EyE Química · Todos los derechos reservados.
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={buildWhatsAppLink('Hola EyE Química! Quiero hacer una consulta.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-4 py-3.5 rounded-full shadow-xl shadow-emerald-950/30 transition-transform hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline text-sm">WhatsApp</span>
      </a>
    </div>
  );
}
