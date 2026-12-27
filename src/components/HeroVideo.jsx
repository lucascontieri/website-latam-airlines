import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Hero "entrar na aeronave" - igual ao conceito do site de referência:
 * seção pinned/sticky + scroll controla currentTime do vídeo (scrub frame a frame).
 * Referência: aviao-abacus.vercel.app (vídeo sticky, currentTime mapeado ao scroll).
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
    let rafId;
    let targetTime = 0;
    let duration = 0;
    let ready = false;
    let destroyed = false;

    const setActiveDot = (p) => {
      const dots = progressRef?.current ? Array.from(progressRef.current.querySelectorAll('.hero-progress-dot')) : [];
      const idx = p < 0.18 ? -1 : p < 0.42 ? 0 : p < 0.70 ? 1 : 2;
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    };

    const clampTime = (t) => {
      const max = Math.max(0, duration - 0.05);
      return Math.min(Math.max(0, t), max);
    };

    const syncMeta = () => {
      if (video.duration && !Number.isNaN(video.duration) && video.duration > 0) {
        duration = video.duration;
        ready = true;
        return true;
      }
      return false;
    };

    // iOS/mobile unlock: primeiro gesto habilita decodificação
    let unlocked = false;
    const unlock = () => {
      if (unlocked) return;
      unlocked = true;
      try {
        video.muted = true;
        video.defaultMuted = true;
        video.setAttribute('muted', '');
        const p = video.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            try { video.pause(); } catch {}
            try { if (syncMeta()) video.currentTime = clampTime(targetTime || 0.001); } catch {}
          }).catch(() => {});
        } else {
          try { video.pause(); } catch {}
        }
      } catch {}
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('touchend', unlock);
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('click', unlock);
      window.removeEventListener('wheel', unlock);
      window.removeEventListener('scroll', unlock);
    };
    window.addEventListener('touchstart', unlock, { passive: true });
    window.addEventListener('touchend', unlock, { passive: true });
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('click', unlock);
    window.addEventListener('wheel', unlock, { passive: true });
    window.addEventListener('scroll', unlock, { passive: true });

    const applyTime = () => {
      if (!ready || reduceMotion) return;
      const cur = video.currentTime || 0;
      const diff = targetTime - cur;
      if (Math.abs(diff) < 0.02) return;
      try {
        // Igual referência: mapeia scroll -> currentTime
        if (Math.abs(diff) > 0.5) {
          video.currentTime = targetTime;
        } else {
          video.currentTime = cur + diff * 0.45;
        }
      } catch {
        try { video.currentTime = targetTime; } catch {}
      }
    };

    const tick = () => {
      if (destroyed) return;
      if (!ready) syncMeta();
      applyTime();
      rafId = requestAnimationFrame(tick);
    };

    // Cria o pin/scrub IMEDIATAMENTE (não depende do metadata) para funcionar no primeiro scroll
    if (!reduceMotion) {
      tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end: () => '+=' + Math.max(window.innerHeight * 4.2, 2400),
          scrub: 0.5,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: () => { syncMeta(); applyTime(); },
          onUpdate: (self) => {
            const p = self.progress;
            targetTime = clampTime(p * (duration || video.duration || 0));
            setActiveDot(p);
          },
        },
      });

      // overlays sincronizados com a entrada
      if (contentRef.current) tl.to(contentRef.current, { opacity: 0, y: -120, scale: 0.96, duration: 0.7, ease: 'power1.inOut' }, 0);
      if (hintRef.current) tl.to(hintRef.current, { opacity: 0, duration: 0.2 }, 0);
      if (sideRef.current) tl.to(sideRef.current, { opacity: 0, duration: 0.2 }, 0);
      if (progressRef?.current) tl.to(progressRef.current, { opacity: 1, duration: 0.25 }, 0.9);

      const s0 = scenesRef?.current?.[0];
      const s1 = scenesRef?.current?.[1];
      const s2 = scenesRef?.current?.[2];
      if (s0) { tl.to(s0, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 1.1); tl.to(s0, { opacity: 0, y: -28, duration: 0.3, ease: 'power2.in' }, 2.1); }
      if (s1) { tl.to(s1, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 2.5); tl.to(s1, { opacity: 0, y: -28, duration: 0.3, ease: 'power2.in' }, 3.5); }
      if (s2) { tl.to(s2, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 3.9); tl.to(s2, { opacity: 1, duration: 0.6 }, 4.6); }
    }

    const onMeta = () => {
      if (syncMeta()) {
        try { video.pause(); } catch {}
        try { if ((video.currentTime || 0) < 0.01) video.currentTime = 0.001; } catch {}
        // tenta acordar decoder (ajuda mobile)
        try {
          const pr = video.play();
          if (pr && typeof pr.then === 'function') {
            pr.then(() => { try { video.pause(); } catch {} }).catch(() => {});
          }
        } catch {}
        ScrollTrigger.refresh();
      }
    };

    video.addEventListener('loadedmetadata', onMeta);
    video.addEventListener('durationchange', onMeta);
    video.addEventListener('loadeddata', onMeta);
    video.addEventListener('canplay', onMeta);

    // força carregamento
    video.muted = true;
    video.defaultMuted = true;
    video.preload = 'auto';
    try { video.load(); } catch {}
    syncMeta();
    if (video.readyState >= 1) onMeta();

    rafId = requestAnimationFrame(tick);

    // refreshes para mobile (barra de endereço/layout)
    requestAnimationFrame(() => ScrollTrigger.refresh());
    setTimeout(() => ScrollTrigger.refresh(), 80);
    setTimeout(() => ScrollTrigger.refresh(), 500);
    setTimeout(() => ScrollTrigger.refresh(), 1500);
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });

    const onVis = () => { if (!document.hidden && ready) { try { video.pause(); } catch {} } };
    document.addEventListener('visibilitychange', onVis);

    // Garante que o poster/video apareça mesmo antes do decode
    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', onResize);

    return () => {
      destroyed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('touchend', unlock);
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('click', unlock);
      window.removeEventListener('wheel', unlock);
      window.removeEventListener('scroll', unlock);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);
      video.removeEventListener('loadedmetadata', onMeta);
      video.removeEventListener('durationchange', onMeta);
      video.removeEventListener('loadeddata', onMeta);
      video.removeEventListener('canplay', onMeta);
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
          autoPlay
          playsInline
          preload="auto"
          disablePictureInPicture
          controls={false}
          webkit-playsinline="true"
          onLoadedMetadata={(e) => { try { e.currentTarget.pause(); e.currentTarget.currentTime = e.currentTarget.currentTime || 0.001; } catch {} }}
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
