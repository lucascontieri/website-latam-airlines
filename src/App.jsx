import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FadeContent from './components/FadeContent';
import SpotlightCard from './components/SpotlightCard';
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
  { year: '1929', text: 'Nasce a LAN no Chile, dando início a uma história que atravessaria o continente.' },
  { year: '1961', text: 'Surge a TAM no Brasil, com o espírito pioneiro que mudaria a aviação brasileira.' },
  { year: '2012', text: 'LAN e TAM se unem para criar o maior grupo de aviação da América Latina: a LATAM.' },
  { year: 'Hoje', text: 'A LATAM conecta a América do Sul ao mundo com uma frota moderna e foco total na experiência do cliente.' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const heroRef = useRef(null);
  const planeRef = useRef(null);
  const heroContentRef = useRef(null);
  const heroOverlayRef = useRef(null);
  const cabinRef = useRef(null);
  const vignetteRef = useRef(null);
  const scenesRef = useRef([]);
  const progressRef = useRef(null);
  const navRef = useRef(null);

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

  // HERO: entrada realista na aeronave (principal scroll da página)
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      const dots = progressRef.current ? Array.from(progressRef.current.querySelectorAll('.hero-progress-dot')) : [];
      const setActiveDot = (idx) => { dots.forEach((d, i) => d.classList.toggle('active', i === idx)); };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '+=420%',
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            if (p < 0.28) setActiveDot(-1);
            else if (p < 0.48) setActiveDot(0);
            else if (p < 0.72) setActiveDot(1);
            else setActiveDot(2);
          },
        },
      });

      // Fase 1: aproximação do 777 (exterior) - câmera avança em direção à fuselagem/porta
      tl.to(heroContentRef.current, { opacity: 0, y: -120, scale: 0.96, duration: 0.7, ease: 'power1.inOut' }, 0);
      tl.to('.hero-scroll-hint', { opacity: 0, duration: 0.25, ease: 'none' }, 0);
      tl.to('.hero-side', { opacity: 0, duration: 0.25, ease: 'none' }, 0);
      tl.to(planeRef.current, { scale: 3.6, xPercent: -12, yPercent: 6, transformOrigin: '64% 56%', duration: 1.8, ease: 'power2.in' }, 0);
      tl.to(heroOverlayRef.current, { opacity: 0.12, duration: 1.0, ease: 'none' }, 0.2);
      tl.to(vignetteRef.current, { opacity: 0.25, duration: 1.0, ease: 'none' }, 0);

      // Fase 2: "porta" / entrada - exterior apaga e cabine surge
      tl.to(planeRef.current, { opacity: 0, scale: 4.2, duration: 0.9, ease: 'power2.in' }, 1.35);
      tl.to(cabinRef.current, { opacity: 1, scale: 1.02, duration: 1.0, ease: 'power1.out' }, 1.25);
      tl.to('.hero-overlay-bottom', { opacity: 0.88, duration: 0.8, ease: 'none' }, 1.2);
      tl.to(vignetteRef.current, { opacity: 0.75, duration: 0.8, ease: 'none' }, 1.2);
      tl.to(progressRef.current, { opacity: 1, duration: 0.35, ease: 'none' }, 1.7);

      // Fase 3: dentro da cabine (cenas)
      tl.to(scenesRef.current[0], { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 1.8);
      tl.to(scenesRef.current[0], { opacity: 0, y: -28, duration: 0.4, ease: 'power2.in' }, 2.7);

      tl.to(cabinRef.current, { scale: 1.12, xPercent: -2, yPercent: -1, duration: 1.5, ease: 'none' }, 2.6);
      tl.to(scenesRef.current[1], { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 3.1);
      tl.to(scenesRef.current[1], { opacity: 0, y: -28, duration: 0.4, ease: 'power2.in' }, 4.0);

      tl.to(cabinRef.current, { scale: 1.2, xPercent: 1.2, yPercent: -2, duration: 1.5, ease: 'none' }, 3.9);
      tl.to(scenesRef.current[2], { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 4.4);
      tl.to(scenesRef.current[2], { opacity: 1, y: 0, duration: 0.6, ease: 'none' }, 4.9);
      tl.to(cabinRef.current, { scale: 1.24, duration: 0.8, ease: 'none' }, 4.8);
    }, heroRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <div className="app">
      {/* NAVBAR */}
      <header className={`nav-wrap ${scrolled ? 'scrolled' : ''}`} ref={navRef}>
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
                  <a className="nav-link" href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>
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
      {/* HERO - SCROLL PRINCIPAL: ENTRADA NA AERONAVE */}
      <section className="hero" id="inicio" ref={heroRef}>
        <div className="hero-media" aria-hidden="true">
          <img
            ref={planeRef}
            src="/images/hero-exterior.jpg"
            alt=""
            className="hero-bg"
            fetchPriority="high"
            decoding="async"
          />
          <img
            ref={cabinRef}
            src="/images/hero-cabin.jpg"
            alt=""
            className="hero-cabin"
            loading="eager"
            decoding="async"
          />
          <div className="hero-overlay" ref={heroOverlayRef} />
          <div className="hero-overlay-bottom" />
          <div className="hero-overlay-left" />
          <div className="hero-vignette" ref={vignetteRef} />
        </div>

        <div className="hero-inner container" ref={heroContentRef}>
          <p className="hero-eyebrow">
            <span className="hero-eyebrow-line" aria-hidden="true" />
            <span>Bem-vindo a bordo da LATAM</span>
          </p>

          <h1 className="hero-title">
            <span className="hero-title-line">Sinta o mundo</span>
            <span className="hero-title-line hero-title-italic">mais perto de você.</span>
          </h1>

          <p className="hero-lead">
            Do primeiro passo a bordo à chegada no seu destino, cada detalhe da experiência LATAM
            foi pensado para fazer você ir mais longe com conforto, cuidado e confiança.
          </p>

          <div className="hero-actions">
            <a className="btn-primary" href="#reservar">
              <span>Reservar agora</span>
              <span className="btn-arrow" aria-hidden="true">→</span>
            </a>
            <a className="btn-outline" href="#experiencia">
              <span>Viver a experiência</span>
            </a>
          </div>

          <div className="hero-meta">
            <div className="hero-meta-item">
              <span className="hero-meta-label">Aeronave destaque</span>
              <span className="hero-meta-value">Boeing 777-300ER</span>
            </div>
            <div className="hero-meta-divider" aria-hidden="true" />
            <div className="hero-meta-item">
              <span className="hero-meta-label">Malha</span>
              <span className="hero-meta-value">150+ destinos</span>
            </div>
            <div className="hero-meta-divider" aria-hidden="true" />
            <div className="hero-meta-item">
              <span className="hero-meta-label">Embarque</span>
              <span className="hero-meta-value hero-meta-available">
                <span className="available-dot" aria-hidden="true" />
                Pronto para decolar
              </span>
            </div>
          </div>
        </div>

        <div className="hero-scenes" aria-hidden="true">
          <div className="hero-scene" ref={(el) => (scenesRef.current[0] = el)}>
            <p className="hero-scene-kicker">02 — A bordo</p>
            <h2 className="hero-scene-title">Bem-vindo<br /><em>à LATAM.</em></h2>
            <p className="hero-scene-desc">Aproxime-se, embarque e descubra um novo jeito de voar pela América do Sul e pelo mundo.</p>
          </div>
          <div className="hero-scene" ref={(el) => (scenesRef.current[1] = el)}>
            <p className="hero-scene-kicker">03 — Cabine</p>
            <h2 className="hero-scene-title">Seu espaço.<br /><em>Seu conforto.</em></h2>
            <p className="hero-scene-desc">Poltronas ergonômicas, ambiente acolhedor e a sensação de estar exatamente onde deveria estar.</p>
          </div>
          <div className="hero-scene" ref={(el) => (scenesRef.current[2] = el)}>
            <p className="hero-scene-kicker">04 — Destino</p>
            <h2 className="hero-scene-title">Viajar é<br /><em>ser bem cuidado.</em></h2>
            <p className="hero-scene-desc">Cada voo é uma promessa: levar você mais longe com a experiência que só a LATAM oferece.</p>
          </div>
        </div>

        <div className="hero-progress" ref={progressRef} aria-hidden="true">
          <span className="hero-progress-dot" />
          <span className="hero-progress-dot" />
          <span className="hero-progress-dot" />
        </div>

        <div className="hero-scroll-hint" aria-hidden="true">
          <span className="hero-scroll-text">Role para embarcar</span>
          <span className="hero-scroll-line">
            <span className="hero-scroll-line-fill" />
          </span>
        </div>

        <div className="hero-side" aria-hidden="true">
          <span className="hero-side-text">BEM-VINDO A BORDO</span>
        </div>
      </section>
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
              <img src="/images/latam-cargo.webp" alt="Aeronave LATAM Cargo" className="cargo-image" loading="lazy" />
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
              <p className="section-desc">De duas pioneiras a uma única paixão: conectar a América do Sul ao mundo.</p>
            </FadeContent>
          </div>

          <div className="timeline-layout">
            <FadeContent className="timeline-visual" duration={900} y={30}>
              <div className="timeline-image-wrap">
                <img src="/images/latam-timeline.png" alt="Linha do tempo LATAM Airlines" className="timeline-image" loading="lazy" />
              </div>
            </FadeContent>
            <div className="timeline-items">
              {TIMELINE.map((t, i) => (
                <FadeContent key={t.year} duration={800} delay={i * 100} y={24}>
                  <div className="timeline-item">
                    <div className="timeline-year-col">
                      <span className="timeline-dot" aria-hidden="true">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>
                      </span>
                      <span className="timeline-year">{t.year}</span>
                    </div>
                    <p className="timeline-text">{t.text}</p>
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
