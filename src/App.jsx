import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FadeContent from './components/FadeContent';
import SpotlightCard from './components/SpotlightCard';
import HeroVideo from './components/HeroVideo';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

const CURRENT_YEAR = new Date().getFullYear();

const NAV_LINKS = [
  { label: 'Experiência', href: '#experiencia' },
  { label: 'Cabines', href: '#cabines' },
  { label: 'Frota', href: '#frota' },
  { label: 'LATAM Cargo', href: '#cargo' },
  { label: 'Nossa história', href: '#historia' },
];

const SOCIAL = [
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/user/LATAMAirlines',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .6 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.3.5 9.3.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.5v-7l6.3 3.5-6.3 3.5Z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/latamairlines/',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm11 1.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
      </svg>
    ),
  },
  {
    label: 'X',
    href: 'https://x.com/LATAMAirlines',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/LATAMAirlines',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
      </svg>
    ),
  },
];

const APP_STORES = [
  {
    label: 'App Store',
    href: 'https://apps.apple.com/br/app/latam-airlines/id597243971',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M16.37 12.1c0-2.37 1.94-3.5 2.03-3.56a4.3 4.3 0 0 0-3.39-1.83c-1.43-.15-2.82.86-3.55.86-.74 0-1.86-.85-3.07-.82a4.52 4.52 0 0 0-3.8 2.32c-1.64 2.84-.42 7 .76 9.3.52.75 1.13 1.58 1.93 1.55.78-.03 1.07-.5 2.01-.5.93 0 1.2.5 2.01.48.84-.01 1.37-.75 1.87-1.5.6-.86.84-1.7.85-1.74-.02-.01-1.62-.62-1.64-2.46ZM13.3 4.74c.42-.53.71-1.25.63-1.99-.61.03-1.38.43-1.82.95-.39.46-.74 1.22-.65 1.93.69.04 1.39-.36 1.84-.89Z" />
      </svg>
    ),
  },
  {
    label: 'Google Play',
    href: 'https://play.google.com/store/apps/details?id=com.latam.xp',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path fill="#4285F4" d="M3.5 2.5c-.4.25-.6.65-.6 1.2v16.6c0 .55.2.95.6 1.2l9.2-9.5z" />
        <path fill="#34A853" d="m3.5 21.5 10-9.5 3.1 2.7-11.3 6.5c-.7.4-1.3.35-1.8.3z" />
        <path fill="#FBBC04" d="m3.5 2.5 13.1 7.2-3.1 2.5z" />
        <path fill="#EA4335" d="m16.6 9.7 3.3 1.8c.8.45.8 1.45 0 1.9l-3.3 1.9-3.1-2.9z" />
      </svg>
    ),
  },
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

const FLEET_SLIDES = [
  {
    src: '/images/hero/sequence-ramp.jpg',
    alt: 'Boeing 777-300ER da LATAM Airlines no pátio',
    kicker: 'Longo curso',
    title: 'Boeing 777-300ER',
    desc: 'A aeronave widebody que conecta o Brasil aos destinos intercontinentais da LATAM.',
  },
  {
    src: '/images/hero/sequence-flight.jpg',
    alt: 'Boeing 777-300ER da LATAM Airlines em voo',
    kicker: 'Em voo',
    title: '777-300ER em ascensão',
    desc: 'Potência, alcance e conforto em voos que cruzam oceanos e aproximam continentes.',
  },
  {
    src: '/images/latam-e195-e2.jpg',
    alt: 'Embraer E195-E2 da LATAM Airlines',
    kicker: 'Aviação regional',
    title: 'Embraer E195-E2',
    desc: 'Eficiência brasileira para rotas regionais, com cabine confortável e operação silenciosa.',
  },
  {
    src: '/images/fleet-e195-hangar.jpg',
    alt: 'Embraer E195-E2 da LATAM Airlines dentro do hangar',
    kicker: 'Manutenção',
    title: 'E195-E2 no hangar',
    desc: 'Cuidado técnico e engenharia brasileira por trás de cada decolagem da frota LATAM.',
  },
  {
    src: '/images/hero/hero-side.jpg',
    alt: 'Boeing 777-300ER da LATAM Airlines visto de lado em voo',
    kicker: 'Frota moderna',
    title: 'LATAM pelo Brasil e pelo mundo',
    desc: 'Uma frota pensada para conectar pessoas, culturas e oportunidades em toda a América do Sul.',
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [fleetSlide, setFleetSlide] = useState(0);
  const [fleetPaused, setFleetPaused] = useState(false);
  const scenesRef = useRef([]);
  const progressRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    const done = () => setLoading(false);
    const t = setTimeout(done, 1400);
    window.addEventListener('load', done);
    return () => { clearTimeout(t); window.removeEventListener('load', done); };
  }, []);

  useEffect(() => {
    if (fleetPaused) return undefined;
    const timer = window.setInterval(() => {
      setFleetSlide((value) => (value + 1) % FLEET_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [fleetPaused]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.parallax-img').forEach((element) => {
        gsap.fromTo(element, { yPercent: -4, scale: 1.08 }, {
          yPercent: 4,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: element,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const onTick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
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
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

      <header className={`nav-wrap ${scrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`} ref={navRef}>
        <nav className="nav container" aria-label="Principal">
          <a className="brand" href="#inicio" aria-label="LATAM Airlines - início">
            <img
              src={scrolled || menuOpen ? '/images/brand/latam-logo-airlines.png' : '/images/brand/latam-logo-airlines-white.png'}
              alt="LATAM Airlines"
              className="brand-logo"
            />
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
            <div className="nav-right">
              <a className="nav-pass" href="https://www.latampass.latam.com/pt_br/" target="_blank" rel="noopener noreferrer">LATAM Pass</a>
              <a className="nav-cta" href="#reservar" onClick={() => setMenuOpen(false)}>
                <span>Reservar voo</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </div>
        </nav>
      </header>

      <HeroVideo progressRef={progressRef} scenesRef={scenesRef} />

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...Array(2)].map((_, i) => (
            <div className="marquee-group" key={i}>
              <img src="/images/brand/latam-logo-airlines.png" alt="" className="marquee-logo-3d" aria-hidden="true" />
              <span>LATAM Airlines</span><img src="/images/latam-isotipo.png" alt="" className="marquee-iso" aria-hidden="true" />
              <span>Boeing 777-300ER</span><img src="/images/latam-isotipo.png" alt="" className="marquee-iso" aria-hidden="true" />
              <span>Embraer E195-E2</span><img src="/images/latam-isotipo.png" alt="" className="marquee-iso" aria-hidden="true" />
              <span>LATAM Cargo</span><img src="/images/latam-isotipo.png" alt="" className="marquee-iso" aria-hidden="true" />
              <span>América do Sul</span><img src="/images/latam-isotipo.png" alt="" className="marquee-iso" aria-hidden="true" />
              <span>150+ Destinos</span><img src="/images/latam-isotipo.png" alt="" className="marquee-iso" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>

      <section className="section flying-777" id="boeing-777" aria-label="Boeing 777-300ER em voo">
        <div className="container">
          <FadeContent duration={900} y={36}>
            <article className="flying-card flying-card-azul">
              <div
                className="flying-banner"
                onMouseMove={(event) => {
                  const rect = event.currentTarget.getBoundingClientRect();
                  const x = (event.clientX - rect.left) / rect.width - 0.5;
                  const y = (event.clientY - rect.top) / rect.height - 0.5;
                  event.currentTarget.style.setProperty('--mx', `${x}`);
                  event.currentTarget.style.setProperty('--my', `${y}`);
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.setProperty('--mx', '0');
                  event.currentTarget.style.setProperty('--my', '0');
                }}
              >
                <div className="flying-banner-sky" aria-hidden="true">
                  <span className="flying-sky-haze flying-sky-haze-a" />
                  <span className="flying-sky-haze flying-sky-haze-b" />
                  <span className="flying-cloud-layer flying-cloud-layer-back" />
                  <span className="flying-cloud-layer flying-cloud-layer-mid" />
                </div>
                <div className="flying-banner-copy">
                  <p className="section-label section-label-light">Aeronave em destaque</p>
                  <h2 className="section-title flying-banner-title">Boeing 777-300ER.<br /><em>Voando mais longe.</em></h2>
                  <p className="section-desc flying-banner-desc">
                    O widebody de longo curso da LATAM, visto de lado sobre as nuvens,
                    projetado para cruzar continentes com conforto, silêncio e confiança.
                  </p>
                  <ul className="flying-card-specs flying-banner-specs">
                    <li>Longo curso</li>
                    <li>Cabine ampla</li>
                    <li>América do Sul e o mundo</li>
                  </ul>
                  <div className="flying-card-actions">
                    <a className="btn-primary" href="#cabines"><span>Conhecer a cabine</span><span className="btn-arrow" aria-hidden="true">→</span></a>
                    <a className="btn-outline" href="#reservar"><span>Reservar voo</span></a>
                  </div>
                </div>
                <div className="flying-plane-stage" aria-hidden="true">
                  <img src="/images/hero/777-3d-clean.png" alt="" className="flying-plane-3d" loading="lazy" />
                  <span className="flying-plane-shadow" />
                </div>
                <div className="flying-banner-clouds" aria-hidden="true">
                  <span className="flying-cloud-puff flying-cloud-puff-a" />
                  <span className="flying-cloud-puff flying-cloud-puff-b" />
                  <span className="flying-cloud-puff flying-cloud-puff-c" />
                </div>
                <span className="flying-card-badge">Boeing 777-300ER · LATAM Airlines</span>
              </div>

              <div className="flying-video-row">
                <div className="flying-video-copy">
                  <p className="section-label">No ar</p>
                  <h3 className="flying-video-title">Veja o 777-300ER em movimento.</h3>
                  <p className="section-desc">Do lado de fora ao interior da cabine, a experiência LATAM em cada etapa da viagem.</p>
                </div>
                <a
                  className="video-facade video-facade-compact"
                  href="https://youtu.be/6zr6ZzvlgTc?si=bm2qY7ioYpQgAfYi"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Assistir ao vídeo do Boeing 777-300ER da LATAM Airlines no YouTube"
                >
                  <img src="/images/hero/hero-front.jpg" alt="" className="video-facade-img" loading="lazy" />
                  <span className="video-play" aria-hidden="true"><span /></span>
                  <span className="video-facade-label">Assistir ao vídeo no YouTube</span>
                </a>
              </div>
            </article>
          </FadeContent>
        </div>
      </section>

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
                <SpotlightCard className="service-card" spotlightColor="rgba(232, 17, 75, 0.14)">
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
              <img src="/images/latam-e195-e2-hd.jpg" alt="Embraer E195-E2 da LATAM em voo" className="fleet-image" loading="lazy" />
              <div className="fleet-badge">
                <img src="/images/latam-isotipo.png" alt="" className="fleet-badge-icon" />
                <span>E195-E2</span>
              </div>
            </div>
          </FadeContent>
        </div>
      </section>

      <section className="section legacy-section" id="comandante" aria-label="Comandante Rolim Adolfo Amaro">
        <div className="container legacy-grid">
          <FadeContent className="legacy-media" duration={1000} y={40}>
            <div className="legacy-image-wrap">
              <img src="/images/rolim-amaro.jpg" alt="Comandante Rolim Adolfo Amaro segurando uma miniatura de aeronave da TAM" className="legacy-image parallax-img" loading="lazy" />
              <div className="legacy-image-badge">
                <span>Comandante</span>
                <strong>Rolim Adolfo Amaro</strong>
              </div>
            </div>
            <div className="legacy-tam-card">
              <img src="/images/tam-fokker-100.jpg" alt="Aeronave Fokker 100 com pintura da TAM no pátio" loading="lazy" />
              <span>TAM · ao lado do Comandante Rolim</span>
            </div>
          </FadeContent>
          <div className="legacy-content">
            <FadeContent duration={800} y={30}><p className="section-label">Fundador da TAM</p></FadeContent>
            <FadeContent duration={900} y={30} delay={100}>
              <h2 className="section-title">Comandante Rolim<br /><em>Adolfo Amaro.</em></h2>
            </FadeContent>
            <FadeContent duration={900} y={30} delay={180}>
              <p className="section-desc">Visionário da aviação brasileira, o Comandante Rolim transformou a TAM em referência de pontualidade, atendimento e crescimento. Seu legado segue vivo na cultura de servir bem que atravessa gerações na aviação latino-americana.</p>
            </FadeContent>
            <FadeContent duration={900} y={30} delay={260}>
              <blockquote className="legacy-quote">“Servir bem, com pontualidade e respeito por cada passageiro, é a essência de voar mais alto.”</blockquote>
            </FadeContent>
            <FadeContent duration={900} y={30} delay={340}>
              <div className="legacy-milestones">
                <div><strong>1961</strong><span>Nasce a TAM no Brasil</span></div>
                <div><strong>1976</strong><span>Uma nova fase de crescimento</span></div>
                <div><strong>Legado</strong><span>Serviço e confiança</span></div>
              </div>
            </FadeContent>
          </div>
        </div>
      </section>

      <section className="section red-carpet-section" id="tapete-vermelho" aria-label="Tapete Vermelho TAM">
        <div className="container">
          <FadeContent duration={1000} y={40}>
            <article className="red-carpet-card">
              <div className="red-carpet-body">
                <p className="section-label">Experiência TAM</p>
                <h2 className="section-title">Tapete<br /><em>vermelho.</em></h2>
                <p className="section-desc">Uma homenagem ao padrão de hospitalidade que marcou a TAM: recepção cuidadosa, serviço atencioso e atenção a cada detalhe da jornada — um espírito de excelência que continua inspirando a experiência LATAM.</p>
                <ul className="red-carpet-list">
                  <li>Atendimento personalizado</li>
                  <li>Gastronomia e conforto a bordo</li>
                  <li>Premium Business</li>
                </ul>
                <a className="btn-primary" href="#cabines"><span>Conhecer as cabines</span><span className="btn-arrow" aria-hidden="true">→</span></a>
              </div>
              <div className="red-carpet-media">
                <img src="/images/hero/sequence-cabin-night.jpg" alt="Interior da cabine Business da LATAM durante o voo" className="parallax-img" loading="lazy" />
                <span className="red-carpet-badge">Tapete Vermelho</span>
              </div>
            </article>
          </FadeContent>
        </div>
      </section>

      <section className="section fleet-carousel-section" id="frota-brasil" aria-label="Carrossel de aeronaves da LATAM Airlines no Brasil">
        <div className="container">
          <div className="section-head section-head-row">
            <div>
              <FadeContent duration={800} y={30}><p className="section-label">Frota no Brasil</p></FadeContent>
              <FadeContent duration={900} y={30} delay={100}>
                <h2 className="section-title">As aeronaves da<br /><em>LATAM Airlines.</em></h2>
              </FadeContent>
            </div>
            <FadeContent duration={900} y={30} delay={180} className="section-head-aside">
              <p className="section-desc">Um carrossel pela frota que conecta o Brasil à América do Sul e ao mundo.</p>
            </FadeContent>
          </div>

          <FadeContent duration={1000} y={40}>
            <div
              className="fleet-carousel"
              onMouseEnter={() => setFleetPaused(true)}
              onMouseLeave={() => setFleetPaused(false)}
              onFocus={() => setFleetPaused(true)}
              onBlur={() => setFleetPaused(false)}
            >
              <div className="fleet-carousel-viewport">
                <div className="fleet-carousel-track" style={{ transform: `translateX(-${fleetSlide * 100}%)` }}>
                  {FLEET_SLIDES.map((slide) => (
                    <article className="fleet-slide" key={`${slide.src}-${slide.title}`}>
                      <img src={slide.src} alt={slide.alt} loading="lazy" />
                      <div className="fleet-slide-caption">
                        <span>{slide.kicker}</span>
                        <h3>{slide.title}</h3>
                        <p>{slide.desc}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
              <button type="button" className="fleet-carousel-btn fleet-carousel-prev" aria-label="Aeronave anterior" onClick={() => setFleetSlide((value) => (value - 1 + FLEET_SLIDES.length) % FLEET_SLIDES.length)}>‹</button>
              <button type="button" className="fleet-carousel-btn fleet-carousel-next" aria-label="Próxima aeronave" onClick={() => setFleetSlide((value) => (value + 1) % FLEET_SLIDES.length)}>›</button>
              <div className="fleet-carousel-dots" aria-label="Selecionar aeronave">
                {FLEET_SLIDES.map((slide, index) => (
                  <button
                    type="button"
                    key={`${slide.src}-${index}`}
                    className={index === fleetSlide ? 'active' : ''}
                    aria-label={`Ir para ${slide.title}`}
                    aria-current={index === fleetSlide ? 'true' : undefined}
                    onClick={() => setFleetSlide(index)}
                  />
                ))}
              </div>
              <span className="fleet-carousel-counter" aria-live="polite">
                {String(fleetSlide + 1).padStart(2, '0')} / {String(FLEET_SLIDES.length).padStart(2, '0')}
              </span>
            </div>
          </FadeContent>
        </div>
      </section>

      <section className="section hangar-section" id="cml-hangar" aria-label="CML Hangar da LATAM Airlines em Guarulhos">
        <div className="container hangar-grid">
          <FadeContent className="hangar-media" duration={1000} y={40}>
            <div className="hangar-image-wrap">
              <img src="/images/fleet-e195-hangar.jpg" alt="Aeronave da LATAM Airlines em hangar de manutenção" className="hangar-image parallax-img" loading="lazy" />
              <div className="hangar-badge"><span>CML Hangar</span><strong>Guarulhos • SP</strong></div>
            </div>
          </FadeContent>
          <div className="hangar-content">
            <FadeContent duration={800} y={30}><p className="section-label">Manutenção LATAM</p></FadeContent>
            <FadeContent duration={900} y={30} delay={100}>
              <h2 className="section-title">CML Hangar da LATAM Airlines<br /><em>em Guarulhos-SP.</em></h2>
            </FadeContent>
            <FadeContent duration={900} y={30} delay={180}>
              <p className="section-desc">Em Guarulhos, o trabalho de manutenção reúne engenharia, tecnologia e pessoas altamente especializadas para cuidar de cada aeronave antes de cada nova decolagem.</p>
            </FadeContent>
            <FadeContent duration={900} y={30} delay={260}>
              <ul className="hangar-list">
                <li><strong>Inspeções</strong><span>Revisões programadas e checagens de segurança.</span></li>
                <li><strong>Engenharia</strong><span>Diagnóstico, reparo e modernização contínua.</span></li>
                <li><strong>Confiança</strong><span>Cuidando da frota para voar com excelência.</span></li>
              </ul>
            </FadeContent>
          </div>
        </div>
      </section>

      <section className="section pope-section" id="papa-leao-xiv" aria-label="Visita do Papa Leão XIV na LATAM Airlines">
        <div className="container">
          <FadeContent duration={1000} y={40}>
            <article className="pope-card">
              <div className="pope-media">
                <img src="/images/papa-leao-xiv.jpg" alt="Papa Leão XIV sentado em uma aeronave da LATAM Airlines durante visita ao Peru" className="pope-img parallax-img" loading="lazy" />
                <span className="pope-badge">Momento histórico</span>
              </div>
              <div className="pope-body">
                <p className="section-label">Homenagem</p>
                <h2 className="section-title">Visita do Papa<br /><em>Leão XIV.</em></h2>
                <p className="section-desc">Nos últimos dias, a LATAM teve a imensa honra de fazer parte da visita do Papa Leão XIV ao Peru, sendo responsável pelos voos realizados durante sua passagem pelo país. Do planejamento à experiência a bordo, cada etapa contou com a dedicação e o compromisso do nosso time.</p>
                <div className="pope-actions">
                  <a className="btn-primary" href="https://www.instagram.com/reel/DgGeUMIEcqw/" target="_blank" rel="noopener noreferrer"><span>Assistir ao vídeo</span><span className="btn-arrow" aria-hidden="true">→</span></a>
                  <a className="btn-outline flying-btn-outline" href="https://latam.com/" target="_blank" rel="noopener noreferrer"><span>Conheça a LATAM</span></a>
                </div>
                <p className="pope-credit">Vídeo: @latambrasil no Instagram</p>
              </div>
            </article>
          </FadeContent>
        </div>
      </section>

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
                <img src="/images/latam-historia-hd.jpg" alt="Aeronave LATAM representando a história da companhia" className="timeline-image" loading="lazy" />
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

      <footer className="footer">
        <div className="container footer-top">
          <div className="footer-brand-block">
            <div className="footer-brand-mark">
              <img src="/images/brand/latam-logo-airlines-white.png" alt="LATAM Airlines" className="footer-logo" />
            </div>
            <p className="footer-tagline">Conectando a América do Sul ao mundo, todos os dias.</p>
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
                <li><a href="https://www.latampass.latam.com/pt_br/" target="_blank" rel="noopener noreferrer" className="footer-link">LATAM Pass</a></li>
              </ul>
            </div>
            <div className="footer-col footer-community-col">
              <p className="footer-col-title">Programas e canais</p>
              <div className="footer-pass">
                <a className="footer-pass-link" href="https://www.latampass.latam.com/pt_br/" target="_blank" rel="noopener noreferrer" aria-label="LATAM Pass">
                  <img src="/images/latam-isotipo.png" alt="" className="footer-pass-isotipo" />
                  <span className="footer-pass-name">LATAM <strong>Pass</strong></span>
                </a>
                <a className="footer-pass-link footer-pass-link-itau" href="https://www.itau.com.br/cartoes/latam-pass/" target="_blank" rel="noopener noreferrer" aria-label="LATAM Pass Itaú">
                  <img src="/images/latam-isotipo.png" alt="" className="footer-pass-isotipo" />
                  <span className="footer-pass-name">LATAM <strong>Pass</strong></span>
                  <span className="footer-itau-mark">Itaú</span>
                </a>
              </div>
              <p className="footer-community-label">Redes sociais</p>
              <div className="footer-social">
                {SOCIAL.map((s) => (
                  <a key={s.label} className="footer-social-link" href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}>
                    {s.icon}
                  </a>
                ))}
              </div>
              <p className="footer-col-title footer-col-title-sub">Baixe o app</p>
              <div className="footer-apps">
                {APP_STORES.map((s) => (
                  <a key={s.label} className="footer-app-link" href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.icon}
                    <span>{s.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="container footer-bottom">
          <p className="footer-copy">© {CURRENT_YEAR} LATAM Airlines. Projeto conceitual de demonstração.</p>
          <p className="footer-credit">by <span className="footer-credit-name">lucas contieri</span></p>
        </div>
      </footer>
    </div>
  );
}

export default App;
