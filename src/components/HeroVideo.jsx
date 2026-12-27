import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Hero "entrar na aeronave" (estilo referência aviao-abacus):
 * scroll pinned + timeline controlando camadas:
 * 1) avião 777-300ER de lado (primeiro plano)
 * 2) entrando no bico / visão frontal
 * 3) cabine do piloto (cockpit)
 * 4) interior da cabine (passageiros)
 */
export default function HeroVideo({ progressRef, scenesRef }) {
  const wrapRef = useRef(null);
  const contentRef = useRef(null);
  const hintRef = useRef(null);
  const sideRef = useRef(null);
  const sideImgRef = useRef(null);
  const noseImgRef = useRef(null);
  const cockpitImgRef = useRef(null);
  const cabinImgRef = useRef(null);
  const glowRef = useRef(null);
  const logoRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      const dots = progressRef?.current ? Array.from(progressRef.current.querySelectorAll('.hero-progress-dot')) : [];
      const setActiveDot = (idx) => { dots.forEach((d, i) => d.classList.toggle('active', i === idx)); };

      gsap.set(sideImgRef.current, { opacity: 1, scale: 1.06, xPercent: -3, yPercent: 0, transformOrigin: '62% 58%' });
      gsap.set(noseImgRef.current, { opacity: 0, scale: 1.02, xPercent: 0, yPercent: 0, transformOrigin: '50% 52%' });
      gsap.set(cockpitImgRef.current, { opacity: 0, scale: 1.18, xPercent: 0, yPercent: 2, transformOrigin: '50% 50%' });
      gsap.set(cabinImgRef.current, { opacity: 0, scale: 1.18, xPercent: 0, yPercent: 2, transformOrigin: '50% 55%' });
      gsap.set(glowRef.current, { opacity: 0 });
      if (logoRef.current) gsap.set(logoRef.current, { opacity: 0, y: 16 });

      if (reduceMotion) {
        gsap.set([sideImgRef.current, noseImgRef.current, cockpitImgRef.current, cabinImgRef.current], {
          scale: 1,
          xPercent: 0,
          yPercent: 0,
        });
        const reducedTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: wrap,
            start: 'top top',
            end: () => '+=' + Math.max(window.innerHeight * 3.4, 2000),
            scrub: true,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              if (p < 0.14) setActiveDot(-1);
              else if (p < 0.40) setActiveDot(0);
              else if (p < 0.66) setActiveDot(1);
              else setActiveDot(2);
            },
          },
        });

        if (contentRef.current) reducedTimeline.to(contentRef.current, { opacity: 0, duration: 0.35 }, 0);
        if (hintRef.current) reducedTimeline.to(hintRef.current, { opacity: 0, duration: 0.1 }, 0);
        if (sideRef.current) reducedTimeline.to(sideRef.current, { opacity: 0, duration: 0.1 }, 0);
        if (progressRef?.current) reducedTimeline.to(progressRef.current, { opacity: 1, duration: 0.1 }, 0.2);
        if (logoRef.current) reducedTimeline.to(logoRef.current, { opacity: 1, y: 0, duration: 0.2 }, 0.3);

        reducedTimeline.to(sideImgRef.current, { opacity: 0, duration: 0.12 }, 0.9);
        reducedTimeline.to(noseImgRef.current, { opacity: 1, duration: 0.12 }, 0.9);
        reducedTimeline.to(noseImgRef.current, { opacity: 0, duration: 0.12 }, 1.8);
        reducedTimeline.to(cockpitImgRef.current, { opacity: 1, duration: 0.12 }, 1.8);
        reducedTimeline.to(cockpitImgRef.current, { opacity: 0, duration: 0.12 }, 2.7);
        reducedTimeline.to(cabinImgRef.current, { opacity: 1, duration: 0.12 }, 2.7);

        const reducedScenes = scenesRef?.current || [];
        if (reducedScenes[0]) {
          reducedTimeline.to(reducedScenes[0], { opacity: 1, y: 0, duration: 0.15 }, 1.0);
          reducedTimeline.to(reducedScenes[0], { opacity: 0, y: 0, duration: 0.1 }, 1.75);
        }
        if (reducedScenes[1]) {
          reducedTimeline.to(reducedScenes[1], { opacity: 1, y: 0, duration: 0.15 }, 1.9);
          reducedTimeline.to(reducedScenes[1], { opacity: 0, y: 0, duration: 0.1 }, 2.65);
        }
        if (reducedScenes[2]) {
          reducedTimeline.to(reducedScenes[2], { opacity: 1, y: 0, duration: 0.15 }, 2.8);
        }

        requestAnimationFrame(() => ScrollTrigger.refresh());
        setTimeout(() => ScrollTrigger.refresh(), 150);
        setTimeout(() => ScrollTrigger.refresh(), 700);
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end: () => '+=' + Math.max(window.innerHeight * 5.2, 3200),
          scrub: 0.85,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            if (p < 0.14) setActiveDot(-1);
            else if (p < 0.40) setActiveDot(0);
            else if (p < 0.66) setActiveDot(1);
            else setActiveDot(2);
          },
        },
      });

      // UI inicial sai
      if (contentRef.current) tl.to(contentRef.current, { opacity: 0, y: -120, scale: 0.96, duration: 0.7, ease: 'power1.inOut' }, 0);
      if (hintRef.current) tl.to(hintRef.current, { opacity: 0, duration: 0.2 }, 0);
      if (sideRef.current) tl.to(sideRef.current, { opacity: 0, duration: 0.2 }, 0);
      if (progressRef?.current) tl.to(progressRef.current, { opacity: 1, duration: 0.25 }, 0.8);
      if (logoRef.current) tl.to(logoRef.current, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 0.6);

      // 1) Avião de lado (primeiro plano)
      tl.to(sideImgRef.current, { scale: 1.16, xPercent: 4, yPercent: -1, duration: 1.4, ease: 'none' }, 0);

      // 2) Entrando no bico / frontal
      tl.to(sideImgRef.current, { scale: 1.55, xPercent: 10, duration: 0.8, ease: 'power1.in' }, 1.1);
      tl.to(glowRef.current, { opacity: 0.38, duration: 0.5, ease: 'power1.inOut' }, 1.4);
      tl.to(sideImgRef.current, { opacity: 0, duration: 0.6, ease: 'power1.inOut' }, 1.6);
      tl.to(noseImgRef.current, { opacity: 1, scale: 1.08, duration: 0.8, ease: 'power2.out' }, 1.5);
      tl.to(noseImgRef.current, { scale: 1.45, yPercent: -2, duration: 1.1, ease: 'power2.in' }, 2.1);

      // 3) Cabine do piloto
      tl.to(glowRef.current, { opacity: 0.18, duration: 0.3 }, 2.9);
      tl.to(noseImgRef.current, { opacity: 0, scale: 1.75, duration: 0.7, ease: 'power2.inOut' }, 2.9);
      tl.to(cockpitImgRef.current, { opacity: 1, scale: 1.06, yPercent: 0, duration: 0.9, ease: 'power2.out' }, 2.9);
      tl.to(cockpitImgRef.current, { scale: 1.0, duration: 1.2, ease: 'none' }, 3.8);

      // 4) Cabine interna (passageiros)
      tl.to(cockpitImgRef.current, { opacity: 0, scale: 1.12, duration: 0.7, ease: 'power2.inOut' }, 4.6);
      tl.to(cabinImgRef.current, { opacity: 1, scale: 1.06, yPercent: 0, duration: 0.9, ease: 'power2.out' }, 4.6);
      tl.to(cabinImgRef.current, { scale: 1.0, duration: 1.6, ease: 'none' }, 5.4);
      tl.to(glowRef.current, { opacity: 0.06, duration: 0.6 }, 4.8);

      // Cenas de texto
      const s0 = scenesRef?.current?.[0];
      const s1 = scenesRef?.current?.[1];
      const s2 = scenesRef?.current?.[2];
      if (s0) { tl.to(s0, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 1.9); tl.to(s0, { opacity: 0, y: -28, duration: 0.3, ease: 'power2.in' }, 2.8); }
      if (s1) { tl.to(s1, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 3.6); tl.to(s1, { opacity: 0, y: -28, duration: 0.3, ease: 'power2.in' }, 4.6); }
      if (s2) { tl.to(s2, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 5.2); tl.to(s2, { opacity: 1, duration: 0.8 }, 6.0); }

      requestAnimationFrame(() => ScrollTrigger.refresh());
      setTimeout(() => ScrollTrigger.refresh(), 150);
      setTimeout(() => ScrollTrigger.refresh(), 700);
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
        {/* 1. Lado (primeiro plano) */}
        <img ref={sideImgRef} src="/images/hero/hero-side.jpg" alt="" className="hero-seq-layer hero-seq-side" fetchPriority="high" decoding="async" />
        {/* 2. Bico / frontal */}
        <img ref={noseImgRef} src="/images/hero/hero-front.jpg" alt="" className="hero-seq-layer hero-seq-front" decoding="async" />
        {/* 3. Cabine do piloto */}
        <img ref={cockpitImgRef} src="/images/hero/hero-cockpit.jpg" alt="" className="hero-seq-layer hero-seq-cockpit" decoding="async" />
        {/* 4. Interior da aeronave */}
        <img ref={cabinImgRef} src="/images/hero/hero-cabin.jpg" alt="" className="hero-seq-layer hero-seq-cabin" decoding="async" />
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
        <div className="hero-scene" ref={(el) => (scenesRef.current[0] = el)}>
          <p className="hero-scene-kicker">02 — Na entrada</p>
          <h2 className="hero-scene-title">Bem-vindo<br /><em>à LATAM.</em></h2>
          <p className="hero-scene-desc">Do lado de fora ao primeiro passo a bordo, a viagem começa antes de decolar.</p>
        </div>
        <div className="hero-scene" ref={(el) => (scenesRef.current[1] = el)}>
          <p className="hero-scene-kicker">03 — Cabine do piloto</p>
          <h2 className="hero-scene-title">Tecnologia e<br /><em>precisão.</em></h2>
          <p className="hero-scene-desc">No comando do Boeing 777-300ER, segurança e excelência em cada detalhe.</p>
        </div>
        <div className="hero-scene" ref={(el) => (scenesRef.current[2] = el)}>
          <p className="hero-scene-kicker">04 — A bordo</p>
          <h2 className="hero-scene-title">Seu espaço.<br /><em>Seu conforto.</em></h2>
          <p className="hero-scene-desc">Sinta a experiência de voar com a LATAM para onde você quiser ir.</p>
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
