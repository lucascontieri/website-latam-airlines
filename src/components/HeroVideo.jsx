import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Hero "entrar na aeronave" no mesmo comportamento do site de referência:
 * vídeo preso (sticky/pin) + currentTime controlado pelo scroll (scrub).
 * Quanto mais o usuário rola, mais "frames" do vídeo avançam (entrada real na cabine).
 */
export default function HeroVideo({ progressRef, scenesRef }) {
  const wrapRef = useRef(null);
  const videoRef = useRef(null);
  const contentRef = useRef(null);
  const hintRef = useRef(null);
  const sideRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const video = videoRef.current;
    if (!wrap || !video) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let tl;

    const setup = () => {
      const dur = video.duration || 1;
      if (reduceMotion) {
        try { video.pause(); video.currentTime = 0; } catch {}
        return;
      }

      const dots = progressRef?.current ? Array.from(progressRef.current.querySelectorAll('.hero-progress-dot')) : [];
      const setActiveDot = (idx) => { dots.forEach((d, i) => d.classList.toggle('active', i === idx)); };

      tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end: '+=520%',
          scrub: 1.0,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress;
            // Map scroll progress -> video time (frames)
            const target = Math.min(dur - 0.05, Math.max(0, p * dur));
            // Only seek when difference is meaningful to avoid jitter
            if (Math.abs(video.currentTime - target) > 0.033) {
              try { video.currentTime = target; } catch {}
            }
            if (p < 0.20) setActiveDot(-1);
            else if (p < 0.45) setActiveDot(0);
            else if (p < 0.72) setActiveDot(1);
            else setActiveDot(2);
          },
        },
      });

      // UI overlays synced with the "entry"
      if (contentRef.current) tl.to(contentRef.current, { opacity: 0, y: -120, scale: 0.96, duration: 0.7, ease: 'power1.inOut' }, 0);
      if (hintRef.current) tl.to(hintRef.current, { opacity: 0, duration: 0.2 }, 0);
      if (sideRef.current) tl.to(sideRef.current, { opacity: 0, duration: 0.2 }, 0);
      if (progressRef?.current) tl.to(progressRef.current, { opacity: 1, duration: 0.25 }, 0.9);

      const s0 = scenesRef?.current?.[0];
      const s1 = scenesRef?.current?.[1];
      const s2 = scenesRef?.current?.[2];
      // Scenes appear as we are already entering / inside
      if (s0) { tl.to(s0, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 1.1); tl.to(s0, { opacity: 0, y: -28, duration: 0.3, ease: 'power2.in' }, 2.1); }
      if (s1) { tl.to(s1, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 2.5); tl.to(s1, { opacity: 0, y: -28, duration: 0.3, ease: 'power2.in' }, 3.5); }
      if (s2) { tl.to(s2, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 3.9); tl.to(s2, { opacity: 1, duration: 0.6 }, 4.6); }
    };

    const onMeta = () => {
      try { video.pause(); video.currentTime = 0; } catch {}
      setup();
      ScrollTrigger.refresh();
    };

    if (video.readyState >= 1) onMeta();
    else video.addEventListener('loadedmetadata', onMeta, { once: true });

    // Ensure first frame shows
    video.addEventListener('error', () => { /* fallback: poster/black */ });

    return () => {
      video.removeEventListener('loadedmetadata', onMeta);
      if (tl) { tl.scrollTrigger?.kill(); tl.kill(); }
      ScrollTrigger.getAll().forEach((st) => { if (st.trigger === wrap) st.kill(); });
    };
  }, [progressRef, scenesRef]);

  return (
    <section className="hero hero-3d hero-video" id="inicio" ref={wrapRef}>
      <div className="hero-media hero-media-3d" aria-hidden="true">
        <video
          ref={videoRef}
          className="hero-video-el"
          src="/images/hero-video.mp4"
          poster="/images/hero-exterior.jpg"
          muted
          playsInline
          preload="auto"
        />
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
