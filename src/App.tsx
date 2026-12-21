import { useState } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Heart,
  Instagram,
  Menu,
  MessageCircle,
  Sparkles,
  X,
} from 'lucide-react'
import { site } from './data/site'

const photo = 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=90'

function bookingUrl() {
  const message = encodeURIComponent(site.whatsappMessage)
  return site.whatsappNumber
    ? `https://wa.me/${site.whatsappNumber}?text=${message}`
    : `https://wa.me/?text=${message}`
}

const navigation = [
  ['Início', '#inicio'],
  ['Sobre', '#sobre'],
  ['Procedimentos', '#procedimentos'],
  ['Experiência', '#experiencia'],
  ['Contato', '#contato'],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="min-h-screen overflow-hidden bg-cream text-ink">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/5 bg-cream/90 backdrop-blur-xl">
        <div className="section-shell flex h-[76px] items-center justify-between">
          <a href="#inicio" className="font-display text-xl tracking-[0.16em]" onClick={closeMenu}>
            {site.brand}
          </a>
          <nav className="hidden items-center gap-8 md:flex" aria-label="Navegação principal">
            {navigation.map(([label, href]) => (
              <a key={href} href={href} className="nav-link">{label}</a>
            ))}
          </nav>
          <a href={bookingUrl()} target="_blank" rel="noreferrer" className="button-dark hidden md:inline-flex">
            Agendar horário <ArrowUpRight size={15} />
          </a>
          <button
            className="rounded-full p-2 md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-ink/10 bg-cream px-6 py-5 md:hidden" aria-label="Menu mobile">
            {navigation.map(([label, href]) => (
              <a key={href} href={href} onClick={closeMenu} className="block border-b border-ink/10 py-3 font-display text-lg">
                {label}
              </a>
            ))}
            <a href={bookingUrl()} target="_blank" rel="noreferrer" className="button-dark mt-5 w-full">
              Agendar horário <ArrowUpRight size={15} />
            </a>
          </nav>
        )}
      </header>

      <main>
        <section id="inicio" className="hero-section relative flex min-h-[780px] items-center pt-24">
          <div className="absolute inset-0">
            <img src={photo} alt="Ambiente de spa acolhedor, imagem ilustrativa" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#27201e]/75 via-[#27201e]/40 to-[#27201e]/10" />
          </div>
          <div className="section-shell relative z-10 w-full py-28 text-white">
            <p className="mb-7 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.32em] text-white/80">
              <span className="h-px w-9 bg-white/70" /> {site.eyebrow}
            </p>
            <h1 className="max-w-[760px] font-display text-5xl leading-[1.08] sm:text-6xl lg:text-[82px]">
              {site.headline}
            </h1>
            <p className="mt-7 max-w-[440px] text-sm leading-7 text-white/80 sm:text-base">
              {site.description}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a href={bookingUrl()} target="_blank" rel="noreferrer" className="button-light">
                Agende seu momento <ArrowUpRight size={16} />
              </a>
              <a href="#sobre" className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-white/90 transition hover:text-white">
                Conheça o espaço <ArrowDown size={15} />
              </a>
            </div>
          </div>
          <div className="absolute bottom-8 right-8 hidden text-[9px] uppercase tracking-[0.3em] text-white/65 md:block">
            Um convite para cuidar de você
          </div>
        </section>

        <section className="border-b border-ink/10 bg-[#eee5dd] py-7">
          <div className="section-shell flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-center text-[10px] font-semibold uppercase tracking-[0.22em] text-rosewood sm:justify-between">
            <span className="flex items-center gap-2"><Sparkles size={14} /> Cuidado em cada detalhe</span>
            <span className="flex items-center gap-2"><Heart size={14} /> Beleza com naturalidade</span>
            <span className="flex items-center gap-2"><Check size={14} /> Atendimento acolhedor</span>
          </div>
        </section>

        <section id="sobre" className="section-shell grid gap-14 py-24 md:grid-cols-2 md:items-center md:gap-20 md:py-32">
          <div className="relative mx-auto w-full max-w-[500px]">
            <img
              src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=1100&q=85"
              alt="Profissional em ambiente de atendimento, imagem ilustrativa"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="absolute -bottom-6 -right-4 bg-[#e8dcd2] px-7 py-6 sm:-right-8">
              <p className="font-display text-3xl italic text-rosewood">Seu cuidado</p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.22em] text-ink/60">Começa aqui</p>
            </div>
          </div>
          <div className="max-w-[510px]">
            <p className="section-kicker">UM POUCO SOBRE NÓS</p>
            <h2 className="section-title">Beleza que floresce quando você se cuida.</h2>
            <p className="mt-7 text-sm leading-8 text-ink/65">
              Aqui, cada atendimento é pensado para que você se sinta bem, respeitada e acolhida. Nosso propósito é oferecer uma experiência de cuidado que valoriza sua individualidade.
            </p>
            <p className="mt-4 text-sm leading-8 text-ink/65">
              Este texto é provisório e será personalizado com a história, formação e especialidades da profissional.
            </p>
            <a href="#contato" className="text-link mt-8">Vamos conversar <ArrowRight size={16} /></a>
          </div>
        </section>

        <section id="procedimentos" className="bg-[#eee5dd] py-24 md:py-28">
          <div className="section-shell">
            <div className="mx-auto max-w-[600px] text-center">
              <p className="section-kicker">CUIDADO PENSADO PARA VOCÊ</p>
              <h2 className="section-title">Nossos procedimentos</h2>
              <p className="mt-5 text-sm leading-7 text-ink/60">
                Conheça alguns dos cuidados disponíveis. A lista e as descrições serão ajustadas aos serviços reais da profissional.
              </p>
            </div>
            <div className="mt-14 grid gap-7 md:grid-cols-3">
              {site.services.map((service) => (
                <article key={service.number} className="group">
                  <div className="overflow-hidden bg-white">
                    <img src={service.image} alt={`${service.name} — imagem ilustrativa`} className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
                  </div>
                  <div className="flex items-start justify-between pt-5">
                    <div>
                      <p className="text-[9px] tracking-[0.2em] text-rosewood">{service.number} / PROCEDIMENTO</p>
                      <h3 className="mt-2 font-display text-2xl">{service.name}</h3>
                    </div>
                    <a href={bookingUrl()} target="_blank" rel="noreferrer" aria-label={`Consultar ${service.name}`} className="rounded-full border border-ink/20 p-3 transition hover:bg-ink hover:text-white">
                      <ArrowUpRight size={17} />
                    </a>
                  </div>
                  <p className="mt-3 max-w-[330px] text-sm leading-7 text-ink/60">{service.description}</p>
                </article>
              ))}
            </div>
            <div className="mt-14 text-center">
              <a href={bookingUrl()} target="_blank" rel="noreferrer" className="button-dark">Consulte todos os procedimentos <ArrowUpRight size={15} /></a>
            </div>
          </div>
        </section>

        <section id="experiencia" className="section-shell py-24 md:py-32">
          <div className="grid gap-14 md:grid-cols-[0.8fr_1.2fr] md:items-center">
            <div>
              <p className="section-kicker">MAIS QUE UM ATENDIMENTO</p>
              <h2 className="section-title">Uma experiência feita para você.</h2>
              <p className="mt-6 text-sm leading-8 text-ink/60">
                Cada detalhe importa: da primeira conversa ao cuidado depois do procedimento. Queremos que seu tempo aqui seja leve e especial.
              </p>
              <a href={bookingUrl()} target="_blank" rel="noreferrer" className="text-link mt-8">Agende sua experiência <ArrowRight size={16} /></a>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=800&q=85" alt="Ambiente de relaxamento, imagem ilustrativa" className="mt-12 aspect-[3/4] w-full object-cover" />
              <img src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=85" alt="Detalhes de um espaço de bem-estar, imagem ilustrativa" className="aspect-[3/4] w-full object-cover" />
            </div>
          </div>
        </section>

        <section className="bg-[#e6d8ce] py-24 md:py-28">
          <div className="section-shell">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="section-kicker">UM OLHAR SOBRE NOSSO TRABALHO</p>
                <h2 className="section-title">Detalhes que inspiram.</h2>
              </div>
              <p className="max-w-[300px] text-sm leading-7 text-ink/60">Galeria demonstrativa. As imagens serão substituídas pelas fotografias autorizadas da profissional.</p>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
              {site.gallery.map((image, index) => (
                <div key={image} className={index === 1 ? 'md:mt-14' : ''}>
                  <img src={image} alt={`Imagem ilustrativa da galeria ${index + 1}`} className="aspect-[4/5] w-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell py-24 text-center md:py-28">
          <p className="section-kicker">CARINHO EM CADA ENCONTRO</p>
          <h2 className="section-title mx-auto max-w-[650px]">Sua experiência merece ser contada.</h2>
          <p className="mx-auto mt-5 max-w-[520px] text-sm leading-7 text-ink/60">
            Este espaço será preenchido com avaliações reais de clientes, mediante autorização. Não utilizamos depoimentos fictícios como avaliações verdadeiras.
          </p>
          <div className="mx-auto mt-9 max-w-[620px] border border-ink/15 px-7 py-8">
            <Heart className="mx-auto text-rosewood" size={21} strokeWidth={1.4} />
            <p className="mt-4 font-display text-xl italic text-rosewood">“Um espaço reservado para a voz de quem viveu essa experiência.”</p>
            <p className="mt-3 text-[9px] uppercase tracking-[0.2em] text-ink/45">Texto demonstrativo — substituir por avaliação autorizada</p>
          </div>
        </section>

        <section id="contato" className="relative overflow-hidden bg-[#403632] py-24 text-white md:py-28">
          <div className="absolute -right-24 -top-32 h-[440px] w-[440px] rounded-full border border-white/10" />
          <div className="absolute -right-12 -top-20 h-[310px] w-[310px] rounded-full border border-white/10" />
          <div className="section-shell relative grid gap-12 md:grid-cols-2 md:items-end">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/55">SEU PRÓXIMO MOMENTO</p>
              <h2 className="mt-6 max-w-[570px] font-display text-5xl leading-tight sm:text-6xl">Vamos reservar um tempo para você?</h2>
              <p className="mt-6 max-w-[390px] text-sm leading-7 text-white/65">Entre em contato para tirar dúvidas e consultar os horários disponíveis.</p>
            </div>
            <div className="md:justify-self-end">
              <a href={bookingUrl()} target="_blank" rel="noreferrer" className="button-light">
                <MessageCircle size={17} /> Agendar pelo WhatsApp <ArrowUpRight size={16} />
              </a>
              <div className="mt-9 space-y-3 text-sm text-white/65">
                <p>{site.locationLabel}</p>
                <a href={site.instagramUrl || '#inicio'} target={site.instagramUrl ? '_blank' : undefined} rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-white">
                  <Instagram size={16} /> Instagram
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#302825] py-7 text-white/55">
        <div className="section-shell flex flex-col items-center justify-between gap-3 text-center text-[10px] tracking-wide sm:flex-row sm:text-left">
          <span className="font-display text-base tracking-[0.14em] text-white/80">{site.brand}</span>
          <span>© {new Date().getFullYear()} • Todos os direitos reservados.</span>
          <a href="#inicio" className="transition hover:text-white">Voltar ao início ↑</a>
        </div>
      </footer>
    </div>
  )
}

export default App