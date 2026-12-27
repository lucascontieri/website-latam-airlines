import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HERO_FRAMES = [
  { src: '/images/hero/hero-side.jpg', className: 'hero-seq-side', label: 'Vista lateral do Boeing 777-300ER' },
  { src: '/images/hero/sequence-ramp.jpg', className: 'hero-seq-ramp', label: 'Boeing 777-300ER no pátio' },
  { src: '/images/hero/sequence-flight.jpg', className: 'hero-seq-flight', label: 'Boeing 777-300ER em voo' },
  { src: '/images/hero/sequence-altitude.jpg', className: 'hero-seq-altitude', label: 'Aeronave vista do nível do solo' },
  { src: '/images/hero/sequence-front-wide.jpg', className: 'hero-seq-front-wide', label: 'Aproximação frontal da aeronave' },
  { src: '/images/hero/hero-front.jpg', className: 'hero-seq-front', label: 'Nariz do Boeing 777-300ER' },
  { src: '/images/hero/sequence-cockpit-entry.jpg', className: 'hero-seq-cockpit-entry', label: 'Entrada do cockpit' },
  { src: '/images/hero/sequence-cockpit-crew.jpg', className: 'hero-seq-cockpit-crew', label: 'Cockpit com assentos dos pilotos' },
  { src: '/images/hero/hero-cockpit.jpg', className: 'hero-seq-cockpit', label: 'Painel do cockpit do Boeing 777' },
  { src: '/images/hero/hero-cabin.jpg', className: 'hero-seq-cabin', label: 'Interior da cabine LATAM' },
  { src: '/images/hero/sequence-business-aisle.jpg', className: 'hero-seq-business-aisle', label: 'Corredor da cabine Business' },
  { src: '/images/hero/sequence-business-seats.jpg', className: 'hero-seq-business-seats', label: 'Assentos da cabine Business' },
  { src: '/images/hero/sequence-cabin-economy-01.jpg', className: 'hero-seq-economy', label: 'Cabine de passageiros LATAM' },
  { src: '/images/hero/sequence-cabin-economy-02.jpg', className: 'hero-seq-economy-aisle', label: 'Corredor da cabine de passageiros' },
  { src: '/images/hero/sequence-window-seat.jpg', className: 'hero-seq-window-seat', label: 'Assento junto à janela' },
  { src: '/images/hero/sequence-inflight-screen.jpg', className: 'hero-seq-inflight', label: 'Entretenimento a bordo' },
];

const FRAME_STEP = 0.68;
const FIRST_FRAME_AT = 0.2;
const frameAt = (index) => FIRST_FRAME_AT + index * FRAME_STEP;

/** Scroll-pinned, 16-photo walkthrough: exterior -> nose -> cockpit -> passenger cabin. */
export default function HeroVideo({ progressRef, scenesRef }) {
  const wrapRef = useRef(null);
  const contentRef = useRef(null);
  const hintRef = useRef(null);
  const sideRef = useRef(null);
  const imageRefs = useRef([]);
  const glowRef = useRef(null);
  const logoRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const frames = imageRefs.current.filter(Boolean);
    const cues = scenesRef?.current || [];
    const dots = progressRef?.current
      ? Array.from(progressRef.current.querySelectorAll('.hero-progress-dot'))
      : [];
    const setActiveFrame = (progress) => {
      const index = Math.min(HERO_FRAMES.length - 1, Math.floor(progress * HERO_FRAMES.length));
      dots.forEach((dot, dotIndex) => dot.classList.toggle('active', dotIndex === index));
    };

    const ctx = gsap.context(() => {
      gsap.set(frames, {
        opacity: 0,
        scale: reduceMotion ? 1 : 1.12,
        xPercent: 0,
        yPercent: 0,
        transformOrigin: '50% 52%',
      });
      gsap.set(frames[0], { opacity: 1 });
      gsap.set(glowRef.current, { opacity: 0 });
      if (logoRef.current) gsap.set(logoRef.current, { opacity: 0, y: 16 });

      const stageLength = FIRST_FRAME_AT + HERO_FRAMES.length * FRAME_STEP;
      const getPinLength = () => {
        const narrowScreen = window.matchMedia('(max-width: 700px)').matches;
        return reduceMotion
          ? Math.max(window.innerHeight * (narrowScreen ? 4.8 : 5.2), 3600)
          : Math.max(window.innerHeight * (narrowScreen ? 5.4 : 6.4), 4200);
      };
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end: () => `+=${getPinLength()}`,
          scrub: reduceMotion ? true : 0.8,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => setActiveFrame(self.progress),
        },
      });

      if (contentRef.current) {
        tl.to(contentRef.current, {
          opacity: 0,
          y: reduceMotion ? 0 : -100,
          scale: reduceMotion ? 1 : 0.97,
          duration: reduceMotion ? 0.25 : 0.6,
          ease: 'power1.inOut',
        }, 0);
      }
      if (hintRef.current) tl.to(hintRef.current, { opacity: 0, duration: 0.15 }, 0);
      if (sideRef.current) tl.to(sideRef.current, { opacity: 0, duration: 0.15 }, 0);
      if (progressRef?.current) tl.to(progressRef.current, { opacity: 1, duration: 0.2 }, 0.45);
      if (logoRef.current) {
        tl.to(logoRef.current, {
          opacity: 1,
          y: 0,
          duration: reduceMotion ? 0.2 : 0.4,
          ease: 'power2.out',
        }, 0.35);
      }

      if (!reduceMotion) {
        tl.to(frames[0], { scale: 1.02, xPercent: 2, duration: FRAME_STEP, ease: 'none' }, 0);
      }

      HERO_FRAMES.forEach((frame, index) => {
        if (index === 0) return;
        const at = frameAt(index);
        const previous = frames[index - 1];
        const current = frames[index];
        const fadeDuration = reduceMotion ? 0.14 : 0.34;

        tl.to(previous, { opacity: 0, duration: fadeDuration, ease: 'none' }, at);
        tl.to(current, { opacity: 1, duration: fadeDuration, ease: 'none' }, at);
        if (!reduceMotion) {
          const pan = index % 2 === 0 ? -1.5 : 1.5;
          tl.to(current, {
            scale: 1.015,
            xPercent: pan,
            yPercent: index % 3 === 0 ? -0.6 : 0.4,
            duration: FRAME_STEP,
            ease: 'none',
          }, at);
        }
      });

      if (!reduceMotion) {
        tl.to(glowRef.current, { opacity: 0.28, duration: 0.35, ease: 'power1.inOut' }, frameAt(4));
        tl.to(glowRef.current, { opacity: 0.08, duration: 0.45, ease: 'power1.inOut' }, frameAt(6));
        tl.to(glowRef.current, { opacity: 0.02, duration: 0.5, ease: 'power1.inOut' }, frameAt(10));
      }

      const cueFrames = [5, 7, 10];
      cueFrames.forEach((frameIndex, cueIndex) => {
        const cue = cues[cueIndex];
        if (!cue) return;
        const cueStart = frameAt(frameIndex) + 0.04;
        tl.to(cue, {
          opacity: 1,
          y: 0,
          duration: reduceMotion ? 0.12 : 0.32,
          ease: 'power2.out',
        }, cueStart);
        if (cueIndex < cueFrames.length - 1) {
          tl.to(cue, {
            opacity: 0,
            y: reduceMotion ? 0 : -24,
            duration: reduceMotion ? 0.1 : 0.28,
            ease: 'power2.in',
          }, cueStart + FRAME_STEP * 1.6);
        }
      });

      // Keep the last photo on screen while the pinned sequence releases.
      tl.to(frames[frames.length - 1], { opacity: 1, duration: 0.15 }, stageLength - 0.1);
      requestAnimationFrame(() => ScrollTrigger.refresh());
      window.setTimeout(() => ScrollTrigger.refresh(), 200);
      window.setTimeout(() => ScrollTrigger.refresh(), 700);
    }, wrap);

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad, { once: true });
    return () => {
      window.removeEventListener('load', onLoad);
      ctx.revert();
    };
  }, [progressRef, scenesRef]);

  return (
    <section className="hero hero-3d hero-video hero-sequence" id="inicio" ref={wrapRef}>
      <div className="hero-media hero-media-3d" aria-hidden="true">
        {HERO_FRAMES.map((frame, index) => (
          <div
            key={frame.src}
            ref={(element) => { imageRefs.current[index] = element; }}
            className={`hero-seq-layer ${frame.className}`}
            style={{ '--scene-image': `url("${frame.src}")` }}
          >
            <div className="hero-seq-backdrop" aria-hidden="true" />
            <img
              src={frame.src}
              alt=""
              className="hero-seq-photo"
              fetchPriority={index === 0 ? 'high' : undefined}
              decoding="async"
            />
          </div>
        ))}
        <div ref={glowRef} className="hero-entry-glow" />
        <div className="hero-vignette hero-vignette-3d" />
        <div className="hero-overlay-bottom hero-overlay-bottom-3d" />
      </div>

      <div className="hero-brand-float" ref={logoRef} aria-hidden="true">
        <img src="/images/brand/latam-logo-hero.png" alt="LATAM" />
      </div>

      <div className="hero-inner container" ref={contentRef}>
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
        <div className="hero-scene" ref={(element) => { scenesRef.current[0] = element; }}>
          <p className="hero-scene-kicker">02 — Na entrada</p>
          <h2 className="hero-scene-title">Bem-vindo<br /><em>à LATAM.</em></h2>
          <p className="hero-scene-desc">Do lado de fora ao primeiro passo a bordo, a viagem começa antes de decolar.</p>
        </div>
        <div className="hero-scene" ref={(element) => { scenesRef.current[1] = element; }}>
          <p className="hero-scene-kicker">03 — Cabine do piloto</p>
          <h2 className="hero-scene-title">Tecnologia e<br /><em>precisão.</em></h2>
          <p className="hero-scene-desc">No comando do Boeing 777-300ER, segurança e excelência em cada detalhe.</p>
        </div>
        <div className="hero-scene" ref={(element) => { scenesRef.current[2] = element; }}>
          <p className="hero-scene-kicker">04 — A bordo</p>
          <h2 className="hero-scene-title">Seu espaço.<br /><em>Seu conforto.</em></h2>
          <p className="hero-scene-desc">Sinta a experiência de voar com a LATAM para onde você quiser ir.</p>
        </div>
      </div>

      <div className="hero-progress" ref={progressRef} aria-hidden="true">
        {HERO_FRAMES.map((frame, index) => (
          <span className="hero-progress-dot" key={frame.src} title={`Cena ${index + 1}`} />
        ))}
      </div>

      <div className="hero-scroll-hint" ref={hintRef} aria-hidden="true">
        <span className="hero-scroll-text">Role para embarcar</span>
        <span className="hero-scroll-line"><span className="hero-scroll-line-fill" /></span>
      </div>

      <div className="hero-side" ref={sideRef} aria-hidden="true">
        <span className="hero-side-text">BEM-VINDO A BORDO</span>
      </div>

      <div className="hero-hud" aria-hidden="true">
        <span className="hero-hud-pill">Boeing 777-300ER</span>
        <span className="hero-hud-dot" />
        <span className="hero-hud-pill">Experiência LATAM</span>
      </div>
    </section>
  );
}
