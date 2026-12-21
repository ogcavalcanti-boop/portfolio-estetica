import { useState } from 'react'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Instagram,
  Menu,
  MessageCircle,
  Sparkles,
  X,
} from 'lucide-react'
import { site } from './data/site'

const bookingUrl = () => {
  const message = encodeURIComponent(site.whatsappMessage)
  return site.whatsappNumber
    ? `https://wa.me/${site.whatsappNumber}?text=${message}`
    : `https://wa.me/?text=${message}`
}

const nav = [
  ['Início', '#inicio'],
  ['Tratamentos', '#tratamentos'],
  ['Filosofia', '#filosofia'],
  ['Contato', '#contato'],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="min-h-screen bg-[#111110] text-[#f2eee9]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-[#111110]/90 backdrop-blur-xl">
        <div className="site-shell flex h-[78px] items-center justify-between">
          <a href="#inicio" onClick={closeMenu} className="brand-mark">{site.brand}</a>
          <nav className="hidden items-center gap-9 md:flex" aria-label="Navegação principal">
            {nav.map(([label, href]) => <a key={href} href={href} className="nav-item">{label}</a>)}
          </nav>
          <a href={bookingUrl()} target="_blank" rel="noreferrer" className="header-cta hidden md:inline-flex">
            Agendar avaliação <ArrowUpRight size={15} />
          </a>
          <button className="rounded-full p-2 text-white md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-white/10 bg-[#171716] px-6 py-5 md:hidden" aria-label="Menu mobile">
            {nav.map(([label, href]) => <a key={href} href={href} onClick={closeMenu} className="mobile-nav-item">{label}</a>)}
            <a href={bookingUrl()} target="_blank" rel="noreferrer" className="primary-cta mt-5 w-full">Agendar avaliação <ArrowUpRight size={16} /></a>
          </nav>
        )}
      </header>

      <main>
        <section id="inicio" className="dark-hero relative flex min-h-[760px] items-center pt-24">
          <img className="absolute inset-0 h-full w-full object-cover object-center" src={site.heroImage} alt="Imagem editorial de beleza e estética, ilustrativa" />
          <div className="hero-shade absolute inset-0" />
          <div className="site-shell relative z-10 w-full py-28">
            <p className="eyebrow mb-8"><span /> {site.eyebrow}</p>
            <h1 className="max-w-[760px] font-display text-5xl leading-[1.08] tracking-[-0.045em] sm:text-6xl lg:text-[88px]">
              {site.headline}
            </h1>
            <p className="mt-7 max-w-[430px] text-sm leading-7 text-white/65 sm:text-base">{site.description}</p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <a href={bookingUrl()} target="_blank" rel="noreferrer" className="primary-cta">Agende uma avaliação <ArrowUpRight size={16} /></a>
              <a href="#tratamentos" className="inline-flex items-center gap-2 text-xs text-white/65 transition hover:text-white">Explorar tratamentos <ArrowDownRight size={16} /></a>
            </div>
          </div>
          <div className="absolute bottom-8 right-8 hidden text-[9px] uppercase tracking-[0.28em] text-white/45 md:block">Estética • cuidado • equilíbrio</div>
        </section>

        <section className="border-y border-white/[0.07] bg-[#181817]">
          <div className="site-shell grid gap-5 py-7 text-center text-[10px] uppercase tracking-[0.2em] text-white/50 sm:grid-cols-3 sm:text-left">
            <p className="flex items-center justify-center gap-3 sm:justify-start"><Sparkles size={14} className="text-[#b99a83]" /> Beleza com naturalidade</p>
            <p className="flex items-center justify-center gap-3 sm:justify-center"><Check size={14} className="text-[#b99a83]" /> Cuidado individualizado</p>
            <p className="flex items-center justify-center gap-3 sm:justify-end"><span className="h-px w-5 bg-[#b99a83]" /> Atenção aos detalhes</p>
          </div>
        </section>

        <section id="tratamentos" className="site-shell py-24 md:py-32">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div className="max-w-[620px]">
              <p className="eyebrow">TRATAMENTOS</p>
              <h2 className="section-heading mt-5">Cuidado que respeita a sua essência.</h2>
            </div>
            <p className="max-w-[330px] text-sm leading-7 text-white/45">Conheça possibilidades de cuidado estético facial. Os procedimentos e indicações são definidos após avaliação individual.</p>
          </div>
          <div className="mt-14 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
            {site.services.map((service) => (
              <article key={service.number} className="service-card group bg-[#111110]">
                <div className="flex items-start justify-between">
                  <span className="service-number">{service.number}</span>
                  <ArrowUpRight size={19} className="text-white/35 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#c2a48d]" />
                </div>
                <div className="mt-12">
                  <h3 className="font-display text-3xl tracking-tight sm:text-4xl">{service.name}</h3>
                  <p className="mt-4 max-w-[420px] text-sm leading-7 text-white/50">{service.description}</p>
                  <a href={bookingUrl()} target="_blank" rel="noreferrer" className="service-link mt-8">Saiba mais <ArrowRight size={14} /></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="filosofia" className="border-y border-white/[0.07] bg-[#1a1918]">
          <div className="site-shell grid gap-12 py-24 md:grid-cols-[1fr_0.85fr] md:items-center md:gap-20 md:py-32">
            <div className="relative">
              <img src={site.philosophyImage} alt="Detalhe de ambiente de estética, imagem ilustrativa" className="aspect-[5/4] w-full object-cover opacity-90" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
            </div>
            <div>
              <p className="eyebrow">NOSSA FILOSOFIA</p>
              <h2 className="section-heading mt-5">Menos excessos. Mais autenticidade.</h2>
              <p className="mt-7 text-sm leading-8 text-white/55">
                A estética pode ser uma forma de autocuidado. A proposta deste espaço é valorizar a individualidade, respeitar as características de cada pessoa e construir uma experiência atenciosa em cada etapa.
              </p>
              <p className="mt-4 text-sm leading-8 text-white/55">
                Cada tratamento exige avaliação profissional, conversa transparente e indicação responsável.
              </p>
              <a href="#contato" className="service-link mt-8">Conheça o espaço <ArrowRight size={15} /></a>
            </div>
          </div>
        </section>

        <section className="site-shell py-24 md:py-28">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">O AMBIENTE</p>
              <h2 className="section-heading mt-5">Um espaço para cuidar de você.</h2>
            </div>
            <p className="max-w-[300px] text-sm leading-7 text-white/45">Imagens ilustrativas temporárias. A galeria será atualizada com fotos próprias autorizadas.</p>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
            {site.gallery.map((src, i) => <img key={src} src={src} alt={`Imagem ilustrativa de estética ${i + 1}`} className={i === 1 ? 'aspect-[4/5] w-full object-cover md:mt-12' : 'aspect-[4/5] w-full object-cover'} />)}
          </div>
        </section>

        <section id="contato" className="relative overflow-hidden border-t border-white/10 bg-[#24211f] py-24 md:py-32">
          <div className="contact-orbit" />
          <div className="site-shell relative z-10 grid gap-12 md:grid-cols-2 md:items-end">
            <div>
              <p className="eyebrow">CONTATO</p>
              <h2 className="mt-5 max-w-[600px] font-display text-5xl leading-[1.08] tracking-[-0.04em] sm:text-6xl">Seu próximo passo começa com uma conversa.</h2>
              <p className="mt-6 max-w-[390px] text-sm leading-7 text-white/50">Entre em contato para tirar dúvidas e consultar a disponibilidade de avaliações.</p>
            </div>
            <div className="md:justify-self-end">
              <a href={bookingUrl()} target="_blank" rel="noreferrer" className="primary-cta"><MessageCircle size={16} /> Fale pelo WhatsApp <ArrowUpRight size={16} /></a>
              <div className="mt-8 space-y-4 text-xs text-white/50">
                <p>{site.locationLabel}</p>
                <a href={site.instagramUrl || '#inicio'} target={site.instagramUrl ? '_blank' : undefined} rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-white"><Instagram size={15} /> Instagram</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#111110] py-7">
        <div className="site-shell flex flex-col items-center justify-between gap-3 text-center text-[9px] uppercase tracking-[0.16em] text-white/35 sm:flex-row sm:text-left">
          <span className="brand-mark text-white/70">{site.brand}</span>
          <span>© {new Date().getFullYear()} • Todos os direitos reservados</span>
          <a href="#inicio" className="transition hover:text-white">Voltar ao início ↑</a>
        </div>
      </footer>
    </div>
  )
}

export default App
