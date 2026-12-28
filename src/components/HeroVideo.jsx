import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Hero "entrar na aeronave" (referência aviao-abacus):
 * sequência longa de fotos com scroll fixo e avanço contínuo para frente:
 * lateral -> aproximação -> bico/nariz -> vidro do cockpit -> pilotos ->
 * cabine do piloto -> cabine de passageiros -> detalhes do voo.
 */
const HERO_FRAMES = [
  { src: '/images/hero/hero-side.jpg', className: 'hero-seq-side', origin: '30% 54%', label: 'Vista lateral do Boeing 777-300ER' },
  { src: '/images/hero/sequence-side-approach-01.jpg', className: 'hero-seq-side-approach', origin: '28% 52%', label: 'Mesmo lado: aproximação da aeronave' },
  { src: '/images/hero/sequence-boarding.jpg', className: 'hero-seq-boarding', origin: '34% 50%', label: 'Passageiros embarcando no Boeing 777' },
  { src: '/images/hero/sequence-boarding-close-01.jpg', className: 'hero-seq-boarding-close-01', origin: '30% 50%', label: 'Embarque mais próximo do bico' },
  { src: '/images/hero/sequence-boarding-close-02.jpg', className: 'hero-seq-boarding-close-02', origin: '26% 48%', label: 'Bico e porta de embarque de perto' },
  { src: '/images/hero/sequence-nose-approach-01.jpg', className: 'hero-seq-nose-approach-01', origin: '22% 48%', label: 'Aproximação do bico da aeronave' },
  { src: '/images/hero/sequence-nose-approach-03.jpg', className: 'hero-seq-nose-approach-03', origin: '20% 48%', label: 'Bico da aeronave mais próximo, mesmo lado' },
  { src: '/images/hero/sequence-nose-approach-02.jpg', className: 'hero-seq-nose-approach-02', origin: '18% 48%', label: 'Bico do Boeing 777-300ER de frente' },
  { src: '/images/hero/hero-front.jpg', className: 'hero-seq-front', origin: '60% 46%', label: 'Nariz do Boeing 777-300ER de frente' },
  { src: '/images/hero/sequence-front-mid-01.jpg', className: 'hero-seq-front-mid-01', origin: '62% 44%', label: 'Frontal da aeronave mais próximo do bico' },
  { src: '/images/hero/sequence-nose-close-01.jpg', className: 'hero-seq-nose-close-01', origin: '62% 44%', label: 'Aproximação do bico e dos motores' },
  { src: '/images/hero/sequence-nose-close-02.jpg', className: 'hero-seq-nose-close-02', origin: '64% 44%', label: 'Bico da aeronave mais próximo' },
  { src: '/images/hero/sequence-nose-close-03.jpg', className: 'hero-seq-nose-close-03', origin: '66% 44%', label: 'Nariz e janelas do cockpit de perto' },
  { src: '/images/hero/sequence-nose-close-04.jpg', className: 'hero-seq-nose-close-04', origin: '64% 42%', label: 'Vidros do cockpit preenchendo a imagem' },
  { src: '/images/hero/sequence-cockpit-glass.jpg', className: 'hero-seq-cockpit-glass', origin: '50% 42%', label: 'Atravessando o vidro do cockpit' },
  { src: '/images/hero/sequence-cockpit-glass-02.jpg', className: 'hero-seq-cockpit-glass-02', origin: '50% 40%', label: 'Vidro do cockpit preenchendo a imagem' },
  { src: '/images/hero/sequence-cockpit-entry.jpg', className: 'hero-seq-cockpit-entry', origin: '50% 48%', label: 'Vidro do bico e entrada do cockpit' },
  { src: '/images/hero/sequence-cockpit-door.jpg', className: 'hero-seq-cockpit-door', origin: '50% 50%', label: 'Porta e assento auxiliar do cockpit' },
  { src: '/images/hero/sequence-cockpit-crew.jpg', className: 'hero-seq-cockpit-crew', origin: '50% 48%', label: 'Frente para os pilotos' },
  { src: '/images/hero/hero-cockpit.jpg', className: 'hero-seq-cockpit', origin: '50% 46%', label: 'Cabine do piloto do Boeing 777' },
  { src: '/images/hero/hero-cabin.jpg', className: 'hero-seq-cabin', origin: '50% 52%', label: 'Interior da cabine LATAM' },
  { src: '/images/hero/sequence-business-aisle.jpg', className: 'hero-seq-business-aisle', origin: '50% 50%', label: 'Corredor da cabine Business' },
  { src: '/images/hero/sequence-business-seats.jpg', className: 'hero-seq-business-seats', origin: '50% 52%', label: 'Assentos da cabine Business' },
  { src: '/images/hero/sequence-business-suite.jpg', className: 'hero-seq-business-suite', origin: '50% 50%', label: 'Suíte Business LATAM' },
  { src: '/images/hero/sequence-business-detail.jpg', className: 'hero-seq-business-detail', origin: '50% 52%', label: 'Detalhe do assento Business' },
  { src: '/images/hero/sequence-business-bed-01.jpg', className: 'hero-seq-business-bed-01', origin: '50% 52%', label: 'Assento Business em posição cama' },
  { src: '/images/hero/sequence-business-bed-02.jpg', className: 'hero-seq-business-bed-02', origin: '50% 52%', label: 'Conforto em voo de longo curso' },
  { src: '/images/hero/sequence-seat-8a.jpg', className: 'hero-seq-seat-8a', origin: '50% 50%', label: 'Assento junto à janela' },
  { src: '/images/hero/sequence-window-seat.jpg', className: 'hero-seq-window-seat', origin: '50% 52%', label: 'Poltrona e janela da cabine' },
  { src: '/images/hero/sequence-window-view.jpg', className: 'hero-seq-window-view', origin: '50% 50%', label: 'Janela da aeronave em solo' },
  { src: '/images/hero/sequence-inflight-screen.jpg', className: 'hero-seq-inflight', origin: '50% 48%', label: 'Entretenimento a bordo' },
  { src: '/images/hero/sequence-screen-close.jpg', className: 'hero-seq-screen-close', origin: '50% 48%', label: 'Tela do sistema de vídeo' },
  { src: '/images/hero/sequence-business-lifestyle.jpg', className: 'hero-seq-business-lifestyle', origin: '50% 50%', label: 'Experiência Business LATAM' },
  { src: '/images/hero/sequence-galley.jpg', className: 'hero-seq-galley', origin: '50% 50%', label: 'Galley do Boeing 777' },
  { src: '/images/hero/sequence-overhead-bin.jpg', className: 'hero-seq-overhead-bin', origin: '50% 50%', label: 'Compartimento superior da cabine' },
  { src: '/images/hero/sequence-cabin-economy-01.jpg', className: 'hero-seq-economy', origin: '50% 48%', label: 'Cabine de passageiros LATAM' },
  { src: '/images/hero/sequence-cabin-economy-02.jpg', className: 'hero-seq-economy-aisle', origin: '50% 52%', label: 'Corredor da cabine de passageiros' },
  { src: '/images/hero/sequence-cabin-red.jpg', className: 'hero-seq-cabin-red', origin: '50% 50%', label: 'Cabine LATAM durante o embarque' },
  { src: '/images/hero/sequence-cabin-night.jpg', className: 'hero-seq-cabin-night', origin: '50% 50%', label: 'Cabine Business em voo' },
  { src: '/images/hero/sequence-wing-01.jpg', className: 'hero-seq-wing-01', origin: '50% 50%', label: 'Asa e motor do Boeing 777 em voo' },
  { src: '/images/hero/sequence-wing-02.jpg', className: 'hero-seq-wing-02', origin: '50% 50%', label: 'Vista da asa durante o voo' },
  { src: '/images/hero/sequence-wing-03.jpg', className: 'hero-seq-wing-03', origin: '50% 50%', label: 'Motor e horizonte a bordo' },
];

const FRAME_STEP = 0.55;
const FIRST_FRAME_AT = 0.25;
const frameAt = (index) => FIRST_FRAME_AT + index * FRAME_STEP;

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
    const cueFrames = [13, 16, 19, 21, 39];
    const setActiveFrame = (progress) => {
      const stageLength = FIRST_FRAME_AT + HERO_FRAMES.length * FRAME_STEP;
      const rawIndex = Math.floor((progress * stageLength - FIRST_FRAME_AT) / FRAME_STEP);
      const index = Math.max(0, Math.min(HERO_FRAMES.length - 1, rawIndex));
      dots.forEach((dot, dotIndex) => dot.classList.toggle('active', dotIndex === index));
    };
    const updateCues = (progress) => {
      const stageLength = FIRST_FRAME_AT + HERO_FRAMES.length * FRAME_STEP;
      const time = progress * stageLength;
      cueFrames.forEach((frameIndex, cueIndex) => {
        const cue = cues[cueIndex];
        if (!cue) return;
        const start = frameAt(frameIndex);
        const nextStart = cueIndex < cueFrames.length - 1 ? frameAt(cueFrames[cueIndex + 1]) : stageLength;
        const end = cueIndex < cueFrames.length - 1
          ? Math.min(nextStart, start + FRAME_STEP * 4)
          : stageLength;
        let opacity = 0;
        if (time >= start && time <= end) {
          const fadeIn = Math.min(1, (time - start) / 0.35);
          const fadeOut = cueIndex < cueFrames.length - 1
            ? Math.min(1, Math.max(0, (end - time) / 0.35))
            : 1;
          opacity = Math.min(fadeIn, fadeOut);
        }
        gsap.set(cue, {
          opacity,
          y: reduceMotion ? 0 : (1 - opacity) * 24,
        });
      });
    };

    const ctx = gsap.context(() => {
      frames.forEach((frameEl, index) => {
        gsap.set(frameEl, {
          opacity: 0,
          scale: reduceMotion ? 1 : 1.16,
          xPercent: 0,
          yPercent: 0,
          transformOrigin: HERO_FRAMES[index]?.origin || '50% 50%',
          filter: reduceMotion ? 'none' : 'blur(6px) brightness(0.88)',
        });
      });
      gsap.set(frames[0], { opacity: 1, scale: reduceMotion ? 1 : 1.12, filter: 'blur(0px) brightness(1)' });
      gsap.set(glowRef.current, { opacity: 0 });
      if (logoRef.current) gsap.set(logoRef.current, { opacity: 0, y: 16 });

      const stageLength = FIRST_FRAME_AT + HERO_FRAMES.length * FRAME_STEP;
      const getPinLength = () => {
        const narrowScreen = window.matchMedia('(max-width: 700px)').matches;
        const factor = reduceMotion ? (narrowScreen ? 7.6 : 8.8) : (narrowScreen ? 9.6 : 11.2);
        return Math.max(window.innerHeight * factor, narrowScreen ? 7600 : 8200);
      };
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end: () => `+=${getPinLength()}`,
          scrub: reduceMotion ? true : 0.8,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setActiveFrame(self.progress);
            updateCues(self.progress);
          },
        },
      });

      if (contentRef.current) {
        tl.to(contentRef.current, {
          opacity: 0,
          y: reduceMotion ? 0 : -90,
          scale: reduceMotion ? 1 : 0.96,
          duration: reduceMotion ? 0.18 : 0.42,
          ease: 'power1.inOut',
        }, 0);
      }
      if (hintRef.current) tl.to(hintRef.current, { opacity: 0, width: 0, duration: 0.1 }, 0);
      if (sideRef.current) tl.to(sideRef.current, { opacity: 0, duration: 0.1 }, 0);
      if (progressRef?.current) tl.to(progressRef.current, { opacity: 1, duration: 0.18 }, 0.35);
      if (logoRef.current) {
        tl.to(logoRef.current, {
          opacity: 1,
          y: 0,
          duration: reduceMotion ? 0.18 : 0.36,
          ease: 'power2.out',
        }, 0.25);
      }

      // “Ser puxado para frente”: a primeira foto avança rumo ao bico da aeronave.
      if (!reduceMotion) {
        tl.to(frames[0], {
          scale: 2.22,
          xPercent: -6,
          yPercent: -3,
          filter: 'blur(4px) brightness(0.9)',
          duration: FRAME_STEP * 1.25,
          ease: 'power2.in',
        }, 0.05);
      }

      HERO_FRAMES.forEach((frame, index) => {
        if (index === 0) return;
        const at = frameAt(index);
        const previous = frames[index - 1];
        const current = frames[index];
        const direction = index % 2 === 0 ? -1 : 1;

        if (reduceMotion) {
          tl.to(previous, { opacity: 0, duration: 0.14 }, at);
          tl.fromTo(current, { opacity: 0 }, { opacity: 1, duration: 0.14, immediateRender: false }, at);
          return;
        }

        // A foto atual nasce mais distante, entra em foco e avança para "dentro" da próxima.
        tl.fromTo(current, {
          opacity: 0,
          scale: 1.16,
          xPercent: direction * 0.8,
          yPercent: 0.4,
          filter: 'blur(10px) brightness(0.8)',
        }, {
          opacity: 1,
          scale: 1.52,
          xPercent: 0,
          yPercent: 0,
          filter: 'blur(0px) brightness(1)',
          duration: FRAME_STEP * 0.6,
          ease: 'power2.out',
          immediateRender: false,
        }, at);

        // Continua avançando até preencher/atravessar a cena, como entrada na aeronave.
        tl.to(current, {
          scale: 2.28,
          xPercent: direction * -1.2,
          yPercent: -1.5,
          filter: 'blur(4px) brightness(0.94)',
          duration: FRAME_STEP * 0.62,
          ease: 'power2.in',
        }, at + FRAME_STEP * 0.48);

        // A foto anterior cresce para a câmera e some, reforçando avanço frontal.
        tl.to(previous, {
          opacity: 0,
          scale: '+=0.52',
          xPercent: direction * -0.8,
          yPercent: '-=2.5',
          filter: 'blur(12px) brightness(0.72)',
          duration: FRAME_STEP * 0.52,
          ease: 'power1.in',
        }, at - 0.06);
      });

      if (!reduceMotion) {
        tl.to(glowRef.current, { opacity: 0.34, duration: 0.35, ease: 'power1.inOut' }, frameAt(12));
        tl.to(glowRef.current, { opacity: 0.18, duration: 0.45, ease: 'power1.inOut' }, frameAt(16));
        tl.to(glowRef.current, { opacity: 0.05, duration: 0.7, ease: 'power1.inOut' }, frameAt(22));
      }

      updateCues(0);

      tl.to(frames[frames.length - 1], { opacity: 1, duration: 0.12 }, stageLength - 0.08);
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
          <p className="hero-scene-kicker">01 — O bico</p>
          <h2 className="hero-scene-title">Entrando na aeronave</h2>
          <p className="hero-scene-desc">A aproximação começa pelo nariz do Boeing 777-300ER.</p>
        </div>
        <div className="hero-scene" ref={(element) => { scenesRef.current[1] = element; }}>
          <p className="hero-scene-kicker">02 — Vidro do cockpit</p>
          <h2 className="hero-scene-title">De frente para os pilotos</h2>
          <p className="hero-scene-desc">Do vidro do bico até a porta da cabine de pilotagem.</p>
        </div>
        <div className="hero-scene" ref={(element) => { scenesRef.current[2] = element; }}>
          <p className="hero-scene-kicker">03 — Cabine do piloto</p>
          <h2 className="hero-scene-title">Tecnologia e precisão</h2>
          <p className="hero-scene-desc">No comando do Boeing 777-300ER, segurança em cada detalhe.</p>
        </div>
        <div className="hero-scene" ref={(element) => { scenesRef.current[3] = element; }}>
          <p className="hero-scene-kicker">04 — A bordo</p>
          <h2 className="hero-scene-title">Seu espaço. Seu conforto.</h2>
          <p className="hero-scene-desc">Da cabine do piloto para a próxima parte da aeronave.</p>
        </div>
        <div className="hero-scene" ref={(element) => { scenesRef.current[4] = element; }}>
          <p className="hero-scene-kicker">05 — Em voo</p>
          <h2 className="hero-scene-title">Sinta o mundo mais perto</h2>
          <p className="hero-scene-desc">Sinta a experiência de voar com a LATAM para onde você quiser ir.</p>
        </div>
      </div>

      <div className="hero-bottom-ui">
        <div className="hero-progress" ref={progressRef} aria-hidden="true">
          {HERO_FRAMES.map((frame, index) => (
            <span className="hero-progress-dot" key={frame.src} title={`Cena ${index + 1}`} />
          ))}
        </div>

        <div className="hero-scroll-hint" ref={hintRef} aria-hidden="true">
          <span className="hero-scroll-text">Role para embarcar</span>
          <span className="hero-scroll-line"><span className="hero-scroll-line-fill" /></span>
        </div>
      </div>

      <div className="hero-side" ref={sideRef} aria-hidden="true">
        <span className="hero-side-text">BEM-VINDO A BORDO</span>
      </div>

    </section>
  );
}
