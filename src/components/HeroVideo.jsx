import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Hero "entrar na aeronave" (estilo referência aviao-abacus):
 * scroll pinned + timeline controlando camadas (lado -> frente/aproximação -> dentro da cabine).
 * Usa fotos reais LATAM Boeing 777-300ER (lado e cabine).
 */
export default function HeroVideo({ progressRef, scenesRef }) {
  const wrapRef = useRef(null);
  const contentRef = useRef(null);
  const hintRef = useRef(null);
  const sideRef = useRef(null);
  const sideImgRef = useRef(null);
  const frontImgRef = useRef(null);
  const cabinImgRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const dots = progressRef?.current ? Array.from(progressRef.current.querySelectorAll('.hero-progress-dot')) : [];
      const setActiveDot = (idx) => { dots.forEach((d, i) => d.classList.toggle('active', i === idx)); };

      // initial states
      gsap.set(sideImgRef.current, { opacity: 1, scale: 1.05, xPercent: -4, yPercent: 0, transformOrigin: '65% 55%' });
      gsap.set(frontImgRef.current, { opacity: 0, scale: 1, xPercent: 0, yPercent: 0, transformOrigin: '50% 55%' });
      gsap.set(cabinImgRef.current, { opacity: 0, scale: 1.25, xPercent: 0, yPercent: 2, transformOrigin: '50% 55%' });
      gsap.set(glowRef.current, { opacity: 0 });

      if (reduceMotion) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end: () => '+=' + Math.max(window.innerHeight * 4.5, 2600),
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            if (p < 0.18) setActiveDot(-1);
            else if (p < 0.42) setActiveDot(0);
            else if (p < 0.70) setActiveDot(1);
            else setActiveDot(2);
          },
        },
      });

      // Texto inicial sai
      if (contentRef.current) tl.to(contentRef.current, { opacity: 0, y: -120, scale: 0.96, duration: 0.8, ease: 'power1.inOut' }, 0);
      if (hintRef.current) tl.to(hintRef.current, { opacity: 0, duration: 0.25 }, 0);
      if (sideRef.current) tl.to(sideRef.current, { opacity: 0, duration: 0.25 }, 0);
      if (progressRef?.current) tl.to(progressRef.current, { opacity: 1, duration: 0.25 }, 0.9);

      // 1) Lado voando (vista lateral) - leve movimento cinematográfico
      tl.to(sideImgRef.current, { scale: 1.14, xPercent: 3, yPercent: -1, duration: 1.5, ease: 'none' }, 0);

      // 2) Aproximação frontal (avião vindo de frente / entrada) 
      tl.to(sideImgRef.current, { scale: 1.55, xPercent: 8, yPercent: -1, duration: 0.8, ease: 'power1.in' }, 1.2);
      tl.to(glowRef.current, { opacity: 0.35, duration: 0.5, ease: 'power1.inOut' }, 1.6);
      tl.to(sideImgRef.current, { opacity: 0, duration: 0.6, ease: 'power1.inOut' }, 1.8);
      tl.to(frontImgRef.current, { opacity: 1, scale: 1.08, duration: 0.8, ease: 'power2.out' }, 1.7);
      tl.to(frontImgRef.current, { scale: 1.55, xPercent: 2, yPercent: -2, duration: 1.1, ease: 'power2.in' }, 2.2);

      // 3) Entrada na aeronave (crossfade para cabine interna)
      tl.to(glowRef.current, { opacity: 0.12, duration: 0.4 }, 3.0);
      tl.to(frontImgRef.current, { opacity: 0, scale: 1.9, duration: 0.7, ease: 'power2.inOut' }, 3.0);
      tl.to(cabinImgRef.current, { opacity: 1, scale: 1.08, yPercent: 0, duration: 1.0, ease: 'power2.out' }, 2.9);
      tl.to(cabinImgRef.current, { scale: 1.0, duration: 1.6, ease: 'none' }, 3.8);

      // Cenas de texto dentro da cabine
      const s0 = scenesRef?.current?.[0];
      const s1 = scenesRef?.current?.[1];
      const s2 = scenesRef?.current?.[2];
      if (s0) { tl.to(s0, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 3.4); tl.to(s0, { opacity: 0, y: -28, duration: 0.3, ease: 'power2.in' }, 4.2); }
      if (s1) { tl.to(s1, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 4.5); tl.to(s1, { opacity: 0, y: -28, duration: 0.3, ease: 'power2.in' }, 5.3); }
      if (s2) { tl.to(s2, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 5.6); tl.to(s2, { opacity: 1, duration: 0.8 }, 6.2); }

      // refreshes (mobile address bar/layout)
      requestAnimationFrame(() => ScrollTrigger.refresh());
      setTimeout(() => ScrollTrigger.refresh(), 150);
      setTimeout(() => ScrollTrigger.refresh(), 600);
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
        {/* Lado voando (Boeing 777-300ER LATAM) */}
        <img ref={sideImgRef} src="/images/latam-777-side.jpg" alt="" className="hero-seq-layer hero-seq-side" fetchPriority="high" decoding="async" />
        {/* Aproximação / frente (zoom da mesma cena para sensação "de frente") */}
        <img ref={frontImgRef} src="/images/latam-777-side.jpg" alt="" className="hero-seq-layer hero-seq-front" decoding="async" />
        {/* Dentro da cabine */}
        <img ref={cabinImgRef} src="/images/latam-777-cabin.jpg" alt="" className="hero-seq-layer hero-seq-cabin" decoding="async" />
        <div ref={glowRef} className="hero-entry-glow" />
        <div className="hero-vignette hero-vignette-3d" />
        <div className="hero-overlay-bottom hero-overlay-bottom-3d" />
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
