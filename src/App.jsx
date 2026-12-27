import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FadeContent from './components/FadeContent';
import SpotlightCard from './components/SpotlightCard';
import HeroVideo from './components/HeroVideo';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { label: 'Experiência', href: '#experiencia' },
  { label: 'Cabines', href: '#cabines' },
  { label: 'Frota', href: '#frota' },
  { label: 'LATAM Cargo', href: '#cargo' },
  { label: 'Nossa história', href: '#historia' },
];

const PlaneIcon = (props) => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
  </svg>
);
const SeatIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 19h10" /><path d="M9 19v-4" /><path d="M15 19v-4" />
    <path d="M6 11V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v5" />
    <path d="M6 11h9a2 2 0 0 1 2 2v2H6a2 2 0 0 1-2-2v-1a1 1 0 0 1 1-1h1Z" />
  </svg>
);
const ScreenIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <path d="m10 8 5 3-5 3Z" fill="currentColor" stroke="none" />
    <path d="M8 21h8" />
  </svg>
);
const GlobeIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" />
  </svg>
);

const CABINES = [
  { icon: <SeatIcon />, title: 'Premium Business', desc: 'Poltronas que viram cama, privacidade e um serviço pensado para você descansar de verdade em voos de longo alcance.' },
  { icon: <PlaneIcon />, title: 'Boeing 777-300ER', desc: 'Aeronave widebody de longo curso, ampla e silenciosa, feita para cruzar continentes com conforto e segurança.' },
  { icon: <ScreenIcon />, title: 'LATAM Play', desc: 'Entretenimento a bordo com filmes, séries e conteúdos para aproveitar cada minuto do seu voo.' },
  { icon: <GlobeIcon />, title: 'América do Sul e o mundo', desc: 'Uma malha que conecta o continente aos principais destinos globais com a hospitalidade LATAM.' },
];

const TIMELINE = [
  { year: '1929', title: 'A origem no Chile (LAN)', text: 'Em Santiago, nasce a Línea Aeropostal Santiago–Arica — a semente da LAN. O objetivo era simples e ambicioso: conectar o Chile por via aérea.' },
  { year: '1932', title: 'Nasce a LAN', text: 'A companhia passa a se chamar Línea Aérea Nacional (LAN), consolidando operações e criando a base de uma malha que cresceria pela América do Sul.' },
  { year: '1946', title: 'Conectando o continente', text: 'A LAN expande rotas internacionais na região, aproximando países sul-americanos e fortalecendo o transporte aéreo latino.' },
  { year: '1961', title: 'Nasce a TAM no Brasil', text: 'Em São Paulo, a TAM começa como Táxi Aéreo Marília, com um DNA empreendedor e a promessa de servir bem cada passageiro.' },
  { year: '1976', title: 'A virada da TAM', text: 'Sob nova liderança, a TAM acelera seu crescimento no Brasil com foco em pontualidade, serviço e proximidade com o cliente.' },
  { year: '1990', title: 'Expansão e modernização', text: 'As operações crescem com novas rotas e frota mais moderna, levando mais pessoas a voar com conforto e confiança.' },
  { year: '2004', title: 'Rumo ao mundo', text: 'A marca ganha força internacional: mais conexões, mais destinos e a América do Sul cada vez mais perto do mundo.' },
  { year: '2010', title: 'Acordo LAN + TAM', text: 'LAN e TAM anunciam a união — um marco histórico para criar a principal companhia aérea da América Latina.' },
  { year: '2012', title: 'Nasce o Grupo LATAM', text: 'A fusão se concretiza e surge o Grupo LATAM Airlines Group, combinando redes complementares e uma visão continental.' },
  { year: '2016', title: 'Uma marca única: LATAM', text: 'Passageiros e carga passam a voar sob uma só identidade: LATAM, símbolo de uma América do Sul sem fronteiras.' },
  { year: '2021', title: 'Renovação e futuro', text: 'Com renovação da frota e foco na experiência do cliente, a LATAM se reposiciona para um futuro mais eficiente e sustentável.' },
  { year: 'Hoje', title: 'Conectando o que importa', text: 'A LATAM voa para 150+ destinos em 27 países, com frota moderna (Boeing 777-300ER, Embraer E195-E2) e o compromisso de cuidar de cada viagem.' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const scenesRef = useRef([]);
  const progressRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    const done = () => setLoading(false);
    const t = setTimeout(done, 1400);
    window.addEventListener('load', done);
    return () => { clearTimeout(t); window.removeEventListener('load', done); };
  }, []);

  // Smooth scroll (Lenis)
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        setMenuOpen(false);
        lenis.scrollTo(target, { offset: -90 });
      }
    };
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('click', onClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scrollspy (navbar ativa)
  useEffect(() => {
    const links = Array.from(document.querySelectorAll('.nav-link[data-spy]'));
    const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    if (!sections.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
        }
      });
    }, { rootMargin: '-30% 0px -55% 0px', threshold: 0 });
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <div className="app">
      <div className={`loader ${loading ? 'show' : 'hide'}`} aria-hidden={!loading}>
        <div className="loader-inner">
          <img src="/images/latam-isotipo.png" alt="" className="loader-logo" />
          <p className="loader-text">Carregando experiência…</p>
          <div className="loader-bar"><span className="loader-bar-fill" /></div>
        </div>
      </div>

      {/* NAVBAR */}
      <header className={`nav-wrap ${scrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`} ref={navRef}>
        <nav className="nav container" aria-label="Principal">
          <a className="brand" href="#inicio" aria-label="LATAM Airlines - início">
            <img src="/images/latam-logo.png" alt="LATAM Airlines" className="brand-logo" />
          </a>

          <button
            className={`nav-toggle ${menuOpen ? 'open' : ''}`}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="nav-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
          </button>

          <div id="nav-menu" className={`nav-menu ${menuOpen ? 'open' : ''}`}>
            <ul className="nav-links">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a className="nav-link" data-spy="true" href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>
                </li>
              ))}
            </ul>
            <a className="nav-cta" href="#reservar" onClick={() => setMenuOpen(false)}>
              <span>Reservar voo</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </nav>
      </header>
      {/* HERO 3D/WebGL - SCROLL PRINCIPAL: ENTRADA NA AERONAVE */}
      <HeroVideo progressRef={progressRef} scenesRef={scenesRef} />

      {/* MARQUEE */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...Array(2)].map((_, i) => (
            <div className="marquee-group" key={i}>
              <span>LATAM Airlines</span><span className="marquee-star">✦</span>
              <span>Boeing 777-300ER</span><span className="marquee-star">✦</span>
              <span>Embraer E195-E2</span><span className="marquee-star">✦</span>
              <span>LATAM Cargo</span><span className="marquee-star">✦</span>
              <span>América do Sul</span><span className="marquee-star">✦</span>
              <span>150+ Destinos</span><span className="marquee-star">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* EXPERIENCIA */}
      <section className="section about" id="experiencia">
        <div className="container about-grid">
          <FadeContent className="about-media" duration={900} y={40}>
            <div className="about-image-wrap">
              <img src="/images/hero-cabin.jpg" alt="Interior da cabine LATAM" className="about-image" loading="lazy" />
              <div className="about-image-tag">
                <span className="about-image-tag-big">A bordo</span>
                <span className="about-image-tag-small">Experiência LATAM</span>
              </div>
            </div>
          </FadeContent>
          <div className="about-content">
            <FadeContent duration={800} y={30}><p className="section-label">A experiência</p></FadeContent>
            <FadeContent duration={900} y={30} delay={100}>
              <h2 className="section-title about-title">Cada detalhe pensado<br /><em>para o seu voo.</em></h2>
            </FadeContent>
            <FadeContent duration={900} y={30} delay={180}>
              <p className="section-desc about-desc">Da decolagem ao pouso, a LATAM combina conforto, hospitalidade e tecnologia para que sua viagem seja tão boa quanto o destino. É mais do que voar: é se sentir bem cuidado em cada etapa.</p>
            </FadeContent>
            <FadeContent duration={900} y={30} delay={260}>
              <p className="section-desc about-desc">Com uma das frotas mais modernas da região, conectamos pessoas, culturas e oportunidades pela América do Sul e pelo mundo.</p>
            </FadeContent>
            <FadeContent duration={900} y={30} delay={340}>
              <div className="about-signature">
                <div className="about-signature-mark" aria-hidden="true">
                  <img src="/images/latam-isotipo.png" alt="" className="isotipo-mark" />
                </div>
                <div>
                  <p className="about-signature-name">LATAM Airlines</p>
                  <p className="about-signature-role">Sem fronteiras</p>
                </div>
                <a className="about-link" href="#frota">
                  <span>Conheça a frota</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </a>
              </div>
            </FadeContent>
          </div>
        </div>
      </section>

      {/* CABINES / SERVICOS */}
      <section className="section services" id="cabines">
        <div className="container">
          <div className="section-head section-head-row">
            <div>
              <FadeContent duration={800} y={30}><p className="section-label">Cabines &amp; Serviços</p></FadeContent>
              <FadeContent duration={900} y={30} delay={100}>
                <h2 className="section-title">Conforto em cada<br /><em>momento do voo.</em></h2>
              </FadeContent>
            </div>
            <FadeContent duration={900} y={30} delay={180} className="section-head-aside">
              <p className="section-desc">Espaço, silêncio e atendimento que fazem a diferença — do embarque ao desembarque.</p>
            </FadeContent>
          </div>
          <div className="services-grid">
            {CABINES.map((s, i) => (
              <FadeContent key={s.title} duration={800} delay={i * 100} y={40}>
                <SpotlightCard className="service-card" spotlightColor="rgba(232, 93, 106, 0.16)">
                  <div className="service-icon">{s.icon}</div>
                  <h3 className="service-title">{s.title}</h3>
                  <p className="service-desc">{s.desc}</p>
                  <span className="service-index" aria-hidden="true">0{i + 1}</span>
                </SpotlightCard>
              </FadeContent>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURE BREAK - CABINE */}
      <section className="feature-break" aria-label="Destaque cabine">
        <div className="feature-break-media" aria-hidden="true">
          <img src="/images/hero-cabin.jpg" alt="" className="feature-break-img" loading="lazy" />
          <div className="feature-break-overlay" />
        </div>
        <div className="container feature-break-inner">
          <FadeContent duration={900} y={30}><p className="section-label section-label-light">Dentro da cabine</p></FadeContent>
          <FadeContent duration={1000} y={30} delay={100}>
            <h2 className="feature-break-title">O cuidado que você sente<br /><em>assim que embarca.</em></h2>
          </FadeContent>
          <FadeContent duration={900} y={30} delay={200}>
            <p className="feature-break-desc">Ambiente pensado para o seu bem-estar, com o padrão de serviço que faz da LATAM a escolha de quem voa pela América do Sul.</p>
          </FadeContent>
        </div>
      </section>
      {/* FROTA / E195-E2 */}
      <section className="section fleet" id="frota">
        <div className="container fleet-grid">
          <div className="fleet-content">
            <FadeContent duration={800} y={30}><p className="section-label">Frota moderna</p></FadeContent>
            <FadeContent duration={900} y={30} delay={100}>
              <h2 className="section-title">Embraer E195-E2.<br /><em>Eficiência que se sente.</em></h2>
            </FadeContent>
            <FadeContent duration={900} y={30} delay={180}>
              <p className="section-desc fleet-desc">O Embraer E195-E2 é a nova geração da aviação regional: mais silencioso, mais econômico e com uma cabine confortável que redefine voos na América do Sul. Tecnologia brasileira conectando destinos com o padrão LATAM.</p>
            </FadeContent>
            <FadeContent duration={900} y={30} delay={260}>
              <div className="fleet-specs">
                <div className="fleet-spec">
                  <span className="fleet-spec-icon" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>
                  </span>
                  <div><p className="fleet-spec-label">Aeronave</p><p className="fleet-spec-value">Embraer E195-E2</p></div>
                </div>
                <div className="fleet-spec">
                  <span className="fleet-spec-icon" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"/></svg>
                  </span>
                  <div><p className="fleet-spec-label">Alcance</p><p className="fleet-spec-value">Rotas regionais e internacionais</p></div>
                </div>
                <div className="fleet-spec">
                  <span className="fleet-spec-icon" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
                  </span>
                  <div><p className="fleet-spec-label">Experiência</p><p className="fleet-spec-value">Mais silêncio e conforto a bordo</p></div>
                </div>
              </div>
            </FadeContent>
          </div>
          <FadeContent className="fleet-media" duration={1000} y={40} delay={100}>
            <div className="fleet-image-wrap">
              <img src="/images/latam-e195-e2.jpg" alt="Embraer E195-E2 da LATAM em voo" className="fleet-image" loading="lazy" />
              <div className="fleet-badge">
                <img src="/images/latam-isotipo.png" alt="" className="fleet-badge-icon" />
                <span>E195-E2</span>
              </div>
            </div>
          </FadeContent>
        </div>
      </section>

      {/* LATAM CARGO */}
      <section className="section cargo" id="cargo">
        <div className="container cargo-grid">
          <FadeContent className="cargo-media" duration={1000} y={40}>
            <div className="cargo-image-wrap">
              <img src="/images/latam-cargo-nobg.png" alt="LATAM Cargo" className="cargo-logo" loading="lazy" />
            </div>
          </FadeContent>
          <div className="cargo-content">
            <FadeContent duration={800} y={30}><p className="section-label">LATAM Cargo</p></FadeContent>
            <FadeContent duration={900} y={30} delay={100}>
              <h2 className="section-title">Levamos o que importa<br /><em>para todo o continente.</em></h2>
            </FadeContent>
            <FadeContent duration={900} y={30} delay={180}>
              <p className="section-desc cargo-desc">A LATAM Cargo conecta negócios e pessoas transportando cargas com agilidade, segurança e a mesma confiança que move nossos voos de passageiros. Da América do Sul para o mundo.</p>
            </FadeContent>
            <FadeContent duration={900} y={30} delay={260}>
              <div className="cargo-points">
                <div className="cargo-point">
                  <span className="cargo-point-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 8V16a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8"/><path d="M3 8l9 6 9-6"/><rect x="3" y="4" width="18" height="4" rx="1"/></svg></span>
                  <span>Logística aérea especializada</span>
                </div>
                <div className="cargo-point">
                  <span className="cargo-point-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"/></svg></span>
                  <span>Conectividade em toda a região</span>
                </div>
                <div className="cargo-point">
                  <span className="cargo-point-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V7l-8-4-8 4v5c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg></span>
                  <span>Segurança e confiabilidade LATAM</span>
                </div>
              </div>
            </FadeContent>
            <FadeContent duration={900} y={30} delay={340}>
              <a className="btn-primary" href="https://www.latamcargo.com" target="_blank" rel="noopener noreferrer">
                <span>Conheça a LATAM Cargo</span>
                <span className="btn-arrow" aria-hidden="true">→</span>
              </a>
            </FadeContent>
          </div>
        </div>
      </section>
      {/* TIMELINE */}
      <section className="section timeline" id="historia">
        <div className="container">
          <div className="section-head section-head-row">
            <div>
              <FadeContent duration={800} y={30}><p className="section-label">Nossa história</p></FadeContent>
              <FadeContent duration={900} y={30} delay={100}>
                <h2 className="section-title">Uma história que<br /><em>cruzou fronteiras.</em></h2>
              </FadeContent>
            </div>
            <FadeContent duration={900} y={30} delay={180} className="section-head-aside">
              <p className="section-desc">Dos primeiros voos da LAN e da TAM à marca única LATAM — cada década aproximou a América do Sul do mundo.</p>
            </FadeContent>
          </div>

          <div className="timeline-layout">
            <FadeContent className="timeline-visual" duration={900} y={30}>
              <div className="timeline-image-wrap">
                <p className="timeline-visual-kicker">Linha do tempo</p>
                <img src="/images/latam-timeline.png" alt="Linha do tempo LATAM Airlines: da origem à LATAM de hoje" className="timeline-image" loading="lazy" onError={(e)=>{e.currentTarget.style.display='none'; const fb=e.currentTarget.nextElementSibling; if(fb) fb.style.display='flex';}} />
                <div className="timeline-fallback" aria-hidden="true">
                  <span>1929</span><span className="tf-line" /><span>1961</span><span className="tf-line" /><span>2012</span><span className="tf-line" /><span>Hoje</span>
                </div>
                <p className="timeline-visual-note">De LAN e TAM a uma só LATAM.</p>
              </div>
            </FadeContent>
            <div className="timeline-items">
              {TIMELINE.map((t, i) => (
                <FadeContent key={t.year + '-' + t.title} duration={700} delay={Math.min(i * 60, 360)} y={24}>
                  <div className="timeline-item">
                    <div className="timeline-year-col">
                      <span className="timeline-dot" aria-hidden="true">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>
                      </span>
                      <span className="timeline-year">{t.year}</span>
                    </div>
                    <div className="timeline-body">
                      <p className="timeline-title">{t.title}</p>
                      <p className="timeline-text">{t.text}</p>
                    </div>
                  </div>
                </FadeContent>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA / RESERVA */}
      <section className="section contact" id="reservar">
        <div className="contact-media" aria-hidden="true">
          <img src="/images/hero-exterior.jpg" alt="" className="contact-bg" loading="lazy" />
          <div className="contact-overlay" />
        </div>
        <div className="container contact-inner">
          <FadeContent duration={800} y={30}><p className="section-label section-label-light">Reserve sua viagem</p></FadeContent>
          <FadeContent duration={1000} y={30} delay={100}>
            <h2 className="contact-title">O mundo está esperando.<br /><em>Embarque com a LATAM.</em></h2>
          </FadeContent>
          <FadeContent duration={900} y={30} delay={200}>
            <p className="contact-desc">Escolha seu destino e descubra por que milhões de pessoas voam com a LATAM para viver o que realmente importa.</p>
          </FadeContent>
          <FadeContent duration={900} y={30} delay={300}>
            <div className="contact-actions">
              <a className="btn-primary" href="https://www.latamairlines.com" target="_blank" rel="noopener noreferrer">
                <span>Buscar voos</span>
                <span className="btn-arrow" aria-hidden="true">→</span>
              </a>
              <a className="btn-outline" href="#historia">
                <span>Conheça a LATAM</span>
              </a>
            </div>
          </FadeContent>
          <FadeContent duration={900} y={20} delay={380}>
            <p className="contact-note">Voando para mais de 150 destinos na América do Sul e no mundo.</p>
          </FadeContent>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <div className="footer-brand-mark">
              <img src="/images/latam-logo.png" alt="LATAM Airlines" className="footer-logo" />
            </div>
            <p className="footer-tagline">Conectando a América do Sul<br />ao mundo, todos os dias.</p>
            <div className="footer-isotipo">
              <img src="/images/latam-isotipo.png" alt="" aria-hidden="true" />
            </div>
          </div>

          <div className="footer-cols">
            <div className="footer-col">
              <p className="footer-col-title">Navegação</p>
              <ul>
                {NAV_LINKS.map((l) => (
                  <li key={l.href}><a href={l.href} className="footer-link">{l.label}</a></li>
                ))}
                <li><a href="#reservar" className="footer-link">Reservar</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <p className="footer-col-title">A LATAM</p>
              <ul>
                <li><a href="https://www.latamairlines.com/br/pt/sobre-latam" target="_blank" rel="noopener noreferrer" className="footer-link">Sobre a LATAM</a></li>
                <li><a href="https://www.latamairlines.com/br/pt/destinos" target="_blank" rel="noopener noreferrer" className="footer-link">Destinos</a></li>
                <li><a href="https://www.latamcargo.com" target="_blank" rel="noopener noreferrer" className="footer-link">LATAM Cargo</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <p className="footer-col-title">Ajuda</p>
              <ul>
                <li><a href="https://www.latamairlines.com/br/pt/central-ajuda" target="_blank" rel="noopener noreferrer" className="footer-link">Central de ajuda</a></li>
                <li><a href="https://www.latamairlines.com/br/pt/minhas-viagens" target="_blank" rel="noopener noreferrer" className="footer-link">Minhas viagens</a></li>
                <li><span className="footer-muted">América do Sul · Mundo</span></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="container footer-bottom">
          <p className="footer-copy">© {new Date().getFullYear()} LATAM Airlines. Todos os direitos reservados.</p>
          <p className="footer-copy footer-copy-muted">Projeto conceitual de demonstração.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;



