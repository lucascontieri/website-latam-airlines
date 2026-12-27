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
  { label: 'Destinos', href: '#destinos' },
  { label: 'LATAM Pass', href: '#latam-pass' },
];

const CABINES = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M8 21h8" />
        <path d="M12 17v4" />
        <path d="M7 4h10" />
        <path d="M6 8h12v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />
        <path d="M6 10H4a2 2 0 0 0 0 4h2" />
        <path d="M18 10h2a2 2 0 0 1 0 4h-2" />
      </svg>
    ),
    title: 'Premium Business',
    desc: 'Poltronas que se transformam em cama, gastronomia assinada e um atendimento pensado para cada detalhe da sua viagem.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2v4" /><path d="M12 18v4" /><path d="m4.93 4.93 2.83 2.83" /><path d="m16.24 16.24 2.83 2.83" />
        <path d="M2 12h4" /><path d="M18 12h4" /><path d="m4.93 19.07 2.83-2.83" /><path d="m16.24 7.76 2.83-2.83" />
      </svg>
    ),
    title: 'Economy Premium',
    desc: 'Mais espaço, mais conforto e prioridade no embarque para você chegar ainda melhor ao seu destino.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="m10 8 5 3-5 3Z" fill="currentColor" stroke="none" />
      </svg>
    ),
    title: 'LATAM Play & Wi-Fi',
    desc: 'Entretenimento a bordo e conectividade para você aproveitar cada momento do voo do seu jeito.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 12V8H4v4" />
        <path d="M2 8h20" />
        <path d="M12 12v8" />
        <path d="M7.5 12A2.5 2.5 0 1 1 12 9.5 2.5 2.5 0 1 1 16.5 12" />
        <path d="M4 12v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6" />
      </svg>
    ),
    title: 'Gastronomia a Bordo',
    desc: 'Sabores selecionados, ingredientes de qualidade e um serviço que transforma sua refeição em parte da viagem.',
  },
];

const DESTINOS = [
  {
    tag: 'América do Sul',
    title: 'Santiago',
    desc: 'A porta de entrada para a Cordilheira dos Andes e para experiências inesquecíveis no Chile.',
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80',
    alt: 'Paisagem natural com montanhas e lago ao entardecer',
  },
  {
    tag: 'Brasil',
    title: 'São Paulo',
    desc: 'O coração da América Latina, conectado ao mundo com a energia que só SP tem.',
    image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1200&q=80',
    alt: 'Paisagem urbana com skyline ao amanhecer',
  },
  {
    tag: 'Internacional',
    title: 'Madri',
    desc: 'Cultura, gastronomia e história em um dos destinos mais vibrantes da Europa.',
    image: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1200&q=80',
    alt: 'Cidade europeia com arquitetura clássica ao pôr do sol',
  },
];

const STATS = [
  { value: '150+', label: 'Destinos na América do Sul e no mundo' },
  { value: '27', label: 'Países conectados pela nossa malha' },
  { value: '777', label: 'Boeing 777-300ER para voos de longo alcance' },
  { value: '1ª', label: 'Em conectar a América do Sul ao mundo' },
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

    // Anchor links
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

  // Navbar scroll state
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Hero \"enter the aircraft\" cinematic scroll effect (777-300ER)
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      const dots = progressRef.current ? Array.from(progressRef.current.querySelectorAll('.hero-progress-dot')) : [];
      const setActiveDot = (idx) => {
        dots.forEach((d, i) => d.classList.toggle('active', i === idx));
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '+=320%',
          scrub: 1.1,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            if (p < 0.33) setActiveDot(-1);
            else if (p < 0.56) setActiveDot(0);
            else if (p < 0.78) setActiveDot(1);
            else setActiveDot(2);
          },
        },
      });

      // Phase 1: approach / enter the aircraft (exterior zoom)
      tl.to(heroContentRef.current, { opacity: 0, y: -120, scale: 0.96, duration: 0.8, ease: 'power1.inOut' }, 0);
      tl.to('.hero-scroll-hint', { opacity: 0, duration: 0.3, ease: 'none' }, 0);
      tl.to('.hero-side', { opacity: 0, duration: 0.3, ease: 'none' }, 0);
      tl.to(planeRef.current, { scale: 3.2, xPercent: -8, yPercent: 8, transformOrigin: '62% 54%', duration: 1.6, ease: 'power2.in' }, 0);
      tl.to(heroOverlayRef.current, { opacity: 0.15, duration: 1.0, ease: 'none' }, 0.2);
      tl.to(vignetteRef.current, { opacity: 0.35, duration: 1.0, ease: 'none' }, 0);

      // Transition inside cabin
      tl.to(planeRef.current, { opacity: 0, duration: 0.8, ease: 'power1.inOut' }, 1.1);
      tl.to(cabinRef.current, { opacity: 1, scale: 1.05, duration: 1.1, ease: 'power1.out' }, 1.0);
      tl.to('.hero-overlay-bottom', { opacity: 0.85, duration: 0.8, ease: 'none' }, 1.0);
      tl.to(vignetteRef.current, { opacity: 0.7, duration: 0.8, ease: 'none' }, 1.0);
      tl.to(progressRef.current, { opacity: 1, duration: 0.4, ease: 'none' }, 1.4);

      // Scene 1
      tl.to(scenesRef.current[0], { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 1.45);
      tl.to(scenesRef.current[0], { opacity: 0, y: -30, duration: 0.45, ease: 'power2.in' }, 2.25);

      // Scene 2
      tl.to(cabinRef.current, { scale: 1.1, xPercent: -2, duration: 1.4, ease: 'none' }, 2.2);
      tl.to(scenesRef.current[1], { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 2.6);
      tl.to(scenesRef.current[1], { opacity: 0, y: -30, duration: 0.45, ease: 'power2.in' }, 3.4);

      // Scene 3
      tl.to(cabinRef.current, { scale: 1.16, xPercent: 1.5, yPercent: -2, duration: 1.4, ease: 'none' }, 3.3);
      tl.to(scenesRef.current[2], { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 3.75);
      tl.to(scenesRef.current[2], { opacity: 1, y: 0, duration: 0.5, ease: 'none' }, 4.2);

      // gentle settle at end
      tl.to(cabinRef.current, { scale: 1.2, duration: 0.8, ease: 'none' }, 4.2);
      tl.to(progressRef.current, { opacity: 0.9, duration: 0.3 }, 4.5);
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <div className="app">
      {/* NAVBAR */}
      <header className={`nav-wrap ${scrolled ? 'scrolled' : ''}`} ref={navRef}>
        <nav className="nav container" aria-label="Principal">
          <a className="brand" href="#inicio" aria-label="Ir para o início">
            <span className="brand-mark" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <path d="M2 16l8-2 2 6 2-2 1-6 7-2-7-2-1-6-2-2-2 6-8 2z" fill="currentColor" opacity="0.9"/>
              </svg>
            </span>
            <span className="brand-name">LATAM</span>
            <span className="brand-tag">AIRLINES</span>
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
                  <a className="nav-link" href={l.href} onClick={() => setMenuOpen(false)}>
                    {l.label}
                  </a>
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
      {/* HERO */}
      <section className="hero" id="inicio" ref={heroRef}>
        <div className="hero-media" aria-hidden="true">
          <img
            ref={planeRef}
            src="https://images.unsplash.com/photo-1474302770737-173ee21bab63?auto=format&fit=crop&w=1920&q=80"
            alt=""
            className="hero-bg"
            fetchPriority="high"
            decoding="async"
          />
          <img
            ref={cabinRef}
            src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=1920&q=80"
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
            <span className="hero-title-line">O mundo espera.</span>
            <span className="hero-title-line hero-title-italic">Vá mais longe.</span>
          </h1>

          <p className="hero-lead">
            Descubra uma nova forma de voar com o Boeing 777-300ER. Mais conforto,
            mais cuidado e a experiência de viagem que só a LATAM pode oferecer.
          </p>

          <div className="hero-actions">
            <a className="btn-primary" href="#reservar">
              <span>Reservar agora</span>
              <span className="btn-arrow" aria-hidden="true">→</span>
            </a>
            <a className="btn-outline" href="#experiencia">
              <span>Conheça a experiência</span>
            </a>
          </div>

          <div className="hero-meta">
            <div className="hero-meta-item">
              <span className="hero-meta-label">Aeronave</span>
              <span className="hero-meta-value">Boeing 777-300ER</span>
            </div>
            <div className="hero-meta-divider" aria-hidden="true" />
            <div className="hero-meta-item">
              <span className="hero-meta-label">Malha</span>
              <span className="hero-meta-value">150+ destinos</span>
            </div>
            <div className="hero-meta-divider" aria-hidden="true" />
            <div className="hero-meta-item">
              <span className="hero-meta-label">Experiência</span>
              <span className="hero-meta-value hero-meta-available">
                <span className="available-dot" aria-hidden="true" />
                Pronta para decolar
              </span>
            </div>
          </div>
        </div>

        <div className="hero-scenes" aria-hidden="true">
          <div className="hero-scene" ref={(el) => (scenesRef.current[0] = el)}>
            <p className="hero-scene-kicker">02 — A bordo</p>
            <h2 className="hero-scene-title">Bem-vindo<br /><em>à LATAM.</em></h2>
            <p className="hero-scene-desc">Entre no Boeing 777-300ER e sinta o cuidado em cada detalhe desde o primeiro passo a bordo.</p>
          </div>
          <div className="hero-scene" ref={(el) => (scenesRef.current[1] = el)}>
            <p className="hero-scene-kicker">03 — Cabine</p>
            <h2 className="hero-scene-title">Seu espaço.<br /><em>Seu conforto.</em></h2>
            <p className="hero-scene-desc">Cabines amplas, iluminação suave e o silêncio que transforma horas de voo em momentos de descanso.</p>
          </div>
          <div className="hero-scene" ref={(el) => (scenesRef.current[2] = el)}>
            <p className="hero-scene-kicker">04 — Experiência</p>
            <h2 className="hero-scene-title">Viajar é<br /><em>ir mais longe.</em></h2>
            <p className="hero-scene-desc">Do embarque ao destino, a LATAM conecta você ao que importa com a experiência que você merece.</p>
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
          <span className="hero-side-text">BOEING 777-300ER</span>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...Array(2)].map((_, i) => (
            <div className="marquee-group" key={i}>
              <span>América do Sul</span>
              <span className="marquee-star">✦</span>
              <span>Boeing 777-300ER</span>
              <span className="marquee-star">✦</span>
              <span>Conforto Premium</span>
              <span className="marquee-star">✦</span>
              <span>150+ Destinos</span>
              <span className="marquee-star">✦</span>
              <span>LATAM Pass</span>
              <span className="marquee-star">✦</span>
              <span>Viaje Mais Longe</span>
              <span className="marquee-star">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* ABOUT / EXPERIENCE INTRO */}
      <section className="section about" id="experiencia">
        <div className="container about-grid">
          <FadeContent className="about-media" duration={900} y={40}>
            <div className="about-image-wrap">
              <img
                src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=1000&q=80"
                alt="Aeronave LATAM na pista ao entardecer"
                className="about-image"
                loading="lazy"
              />
              <div className="about-image-tag">
                <span className="about-image-tag-big">777-300ER</span>
                <span className="about-image-tag-small">Longo Alcance</span>
              </div>
            </div>
          </FadeContent>

          <div className="about-content">
            <FadeContent duration={800} y={30}>
              <p className="section-label">A experiência LATAM</p>
            </FadeContent>
            <FadeContent duration={900} y={30} delay={100}>
              <h2 className="section-title about-title">
                Cada detalhe pensado
                <br />
                <em>para o seu conforto.</em>
              </h2>
            </FadeContent>
            <FadeContent duration={900} y={30} delay={180}>
              <p className="section-desc about-desc">
                Do embarque ao desembarque, a LATAM cuida de cada momento da sua viagem.
                Nossa frota de Boeing 777-300ER foi projetada para oferecer mais espaço,
                silêncio e bem-estar em voos de longo alcance.
              </p>
            </FadeContent>
            <FadeContent duration={900} y={30} delay={260}>
              <p className="section-desc about-desc">
                Conectamos a América do Sul ao mundo com a paixão de quem conhece cada destino
                e o compromisso de fazer você chegar mais longe, sempre com segurança e cuidado.
              </p>
            </FadeContent>

            <FadeContent duration={900} y={30} delay={340}>
              <div className="about-signature">
                <div className="about-signature-mark" aria-hidden="true">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <path d="M2 16l8-2 2 6 2-2 1-6 7-2-7-2-1-6-2-2-2 6-8 2z" />
                  </svg>
                </div>
                <div>
                  <p className="about-signature-name">LATAM Airlines</p>
                  <p className="about-signature-role">Bem-vindo a bordo</p>
                </div>
                <a className="about-link" href="#cabines">
                  <span>Conheça as cabines</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </FadeContent>
          </div>
        </div>
      </section>
      {/* CABINES / SERVICES */}
      <section className="section services" id="cabines">
        <div className="container">
          <div className="section-head section-head-row">
            <div>
              <FadeContent duration={800} y={30}>
                <p className="section-label">Cabines &amp; Serviços</p>
              </FadeContent>
              <FadeContent duration={900} y={30} delay={100}>
                <h2 className="section-title">
                  Conforto em cada
                  <br />
                  <em>detalhe do voo.</em>
                </h2>
              </FadeContent>
            </div>
            <FadeContent duration={900} y={30} delay={180} className="section-head-aside">
              <p className="section-desc">
                Do espaço da poltrona ao sabor a bordo, tudo foi pensado para que
                sua viagem seja tão especial quanto o destino.
              </p>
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

      {/* FEATURE / IMMERSIVE BREAK */}
      <section className="feature-break" aria-label="Destaque">
        <div className="feature-break-media" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1569629743817-70d8db6c323b?auto=format&fit=crop&w=1800&q=80"
            alt=""
            className="feature-break-img"
            loading="lazy"
          />
          <div className="feature-break-overlay" />
        </div>
        <div className="container feature-break-inner">
          <FadeContent duration={900} y={30}>
            <p className="section-label section-label-light">Boeing 777-300ER</p>
          </FadeContent>
          <FadeContent duration={1000} y={30} delay={100}>
            <h2 className="feature-break-title">
              Projetado para ir longe.
              <br />
              <em>Feito para você.</em>
            </h2>
          </FadeContent>
          <FadeContent duration={900} y={30} delay={200}>
            <p className="feature-break-desc">
              O 777-300ER é a aeronave de longo alcance da nossa frota. Mais amplo, mais silencioso
              e mais eficiente, ele foi escolhido para levar você aos destinos mais distantes
              com o conforto que você merece.
            </p>
          </FadeContent>
        </div>
      </section>
      {/* DESTINOS */}
      <section className="section projects" id="destinos">
        <div className="container">
          <div className="section-head section-head-row">
            <div>
              <FadeContent duration={800} y={30}>
                <p className="section-label">Destinos em destaque</p>
              </FadeContent>
              <FadeContent duration={900} y={30} delay={100}>
                <h2 className="section-title">
                  Seu próximo destino
                  <br />
                  <em>começa aqui.</em>
                </h2>
              </FadeContent>
            </div>
            <FadeContent duration={900} y={30} delay={180} className="section-head-aside">
              <p className="section-desc">
                De São Paulo a Madri, de Santiago ao mundo. Explore os lugares que
                a LATAM conecta com você.
              </p>
            </FadeContent>
          </div>

          <div className="projects-list">
            {DESTINOS.map((p, i) => (
              <FadeContent key={p.title} duration={900} y={50} delay={i * 120}>
                <article className={`project-card ${i === 0 ? 'project-card-featured' : ''}`}>
                  <a className="project-media" href="#reservar">
                    <img src={p.image} alt={p.alt} loading="lazy" className="project-img" />
                    <div className="project-media-overlay" />
                    <div className="project-media-cta">
                      <span>Explorar destino</span>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                        <path d="M7 17 17 7M7 7h10v10" />
                      </svg>
                    </div>
                  </a>
                  <div className="project-body">
                    <p className="project-tag">{p.tag}</p>
                    <h3 className="project-title">{p.title}</h3>
                    <p className="project-desc">{p.desc}</p>
                  </div>
                </article>
              </FadeContent>
            ))}
          </div>
        </div>
      </section>

      {/* STATS / LATAM PASS */}
      <section className="section experience" id="latam-pass">
        <div className="container experience-grid">
          <div className="experience-intro">
            <FadeContent duration={800} y={30}>
              <p className="section-label">LATAM Pass</p>
            </FadeContent>
            <FadeContent duration={900} y={30} delay={100}>
              <h2 className="section-title">
                Viaje mais.
                <br />
                <em>Viva mais.</em>
              </h2>
            </FadeContent>
            <FadeContent duration={900} y={30} delay={180}>
              <p className="section-desc experience-desc">
                Com o LATAM Pass, cada voo te leva mais longe. Acumule milhas, aproveite
                benefícios exclusivos e transforme suas viagens em novas experiências.
              </p>
            </FadeContent>
            <FadeContent duration={900} y={30} delay={260}>
              <a className="btn-primary" href="#reservar">
                <span>Conheça o LATAM Pass</span>
                <span className="btn-arrow" aria-hidden="true">→</span>
              </a>
            </FadeContent>
          </div>

          <div className="stats-grid">
            {STATS.map((s, i) => (
              <FadeContent key={s.label} duration={800} delay={i * 100} y={30}>
                <div className="stat-card">
                  <span className="stat-value">{s.value}</span>
                  <span className="stat-label">{s.label}</span>
                </div>
              </FadeContent>
            ))}
          </div>
        </div>
      </section>
      {/* PROCESS / JOURNEY */}
      <section className="section process">
        <div className="container">
          <div className="section-head section-head-center">
            <FadeContent duration={800} y={30}>
              <p className="section-label section-label-center">Sua jornada</p>
            </FadeContent>
            <FadeContent duration={900} y={30} delay={100}>
              <h2 className="section-title">
                Viajar com a LATAM é
                <br />
                <em>simples assim.</em>
              </h2>
            </FadeContent>
          </div>

          <div className="process-grid">
            {[
              { n: '01', title: 'Escolha seu destino', desc: 'Encontre o voo ideal entre mais de 150 destinos na América do Sul e no mundo.' },
              { n: '02', title: 'Personalize sua viagem', desc: 'Selecione sua cabine, assento e os serviços que combinam com você.' },
              { n: '03', title: 'Embarque com tranquilidade', desc: 'Check-in rápido, atendimento atencioso e tudo pronto para o seu voo.' },
              { n: '04', title: 'Viva o destino', desc: 'Chegue descansado e pronto para aproveitar cada momento da sua viagem.' },
            ].map((step, i) => (
              <FadeContent key={step.n} duration={800} delay={i * 100} y={30}>
                <div className="process-step">
                  <span className="process-num">{step.n}</span>
                  <h3 className="process-title">{step.title}</h3>
                  <p className="process-desc">{step.desc}</p>
                </div>
              </FadeContent>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / BOOKING */}
      <section className="section contact" id="reservar">
        <div className="contact-media" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1800&q=80"
            alt=""
            className="contact-bg"
            loading="lazy"
          />
          <div className="contact-overlay" />
        </div>
        <div className="container contact-inner">
          <FadeContent duration={800} y={30}>
            <p className="section-label section-label-light">Reserve sua viagem</p>
          </FadeContent>
          <FadeContent duration={1000} y={30} delay={100}>
            <h2 className="contact-title">
              O próximo capítulo
              <br />
              da sua história <em>começa agora.</em>
            </h2>
          </FadeContent>
          <FadeContent duration={900} y={30} delay={200}>
            <p className="contact-desc">
              Escolha seu destino, embarque no Boeing 777-300ER e descubra por que
              milhões de pessoas escolhem a LATAM para ir mais longe.
            </p>
          </FadeContent>
          <FadeContent duration={900} y={30} delay={300}>
            <div className="contact-actions">
              <a className="btn-primary" href="https://www.latamairlines.com" target="_blank" rel="noopener noreferrer">
                <span>Buscar voos</span>
                <span className="btn-arrow" aria-hidden="true">→</span>
              </a>
              <a className="btn-outline" href="#latam-pass">
                <span>Conheça o LATAM Pass</span>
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
              <span className="brand-mark" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                  <path d="M2 16l8-2 2 6 2-2 1-6 7-2-7-2-1-6-2-2-2 6-8 2z" fill="currentColor" opacity="0.9"/>
                </svg>
              </span>
              <span className="brand-name">LATAM</span>
            </div>
            <p className="footer-tagline">
              Conectando a América do Sul
              <br />
              ao mundo, todos os dias.
            </p>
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
                <li><a href="https://www.latamairlines.com/br/pt/experiencia" target="_blank" rel="noopener noreferrer" className="footer-link">Experiência</a></li>
                <li><a href="https://www.latamairlines.com/br/pt/destinos" target="_blank" rel="noopener noreferrer" className="footer-link">Destinos</a></li>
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
          <p className="footer-copy-muted">Projeto conceitual de demonstração.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;



