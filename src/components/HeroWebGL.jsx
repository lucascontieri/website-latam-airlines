import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * WebGL/3D hero: scroll-driven camera flies into the aircraft.
 * - Exterior image is a textured plane (approach).
 * - Cabin image is mapped inside a 3D cylinder (interior) the camera enters.
 * - ScrollTrigger drives camera Z (frames-by-scroll) for a realistic dolly-in.
 */
export default function HeroWebGL({ progressRef, scenesRef }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const contentRef = useRef(null);
  const hintRef = useRef(null);
  const sideRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    // --- renderer ---
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(wrap.clientWidth, wrap.clientHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setClearColor(0x0a0716, 1);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0716, 0.035);

    const camera = new THREE.PerspectiveCamera(55, wrap.clientWidth / wrap.clientHeight, 0.1, 100);
    camera.position.set(0, 0.1, 7.5);

    // lights (warm cabin feel)
    const ambient = new THREE.AmbientLight(0xfff1e6, 0.85);
    scene.add(ambient);
    const warm = new THREE.PointLight(0xffcfa8, 1.2, 30);
    warm.position.set(0, 1.2, -2);
    scene.add(warm);
    const cool = new THREE.PointLight(0x8ea2ff, 0.35, 30);
    cool.position.set(0, 0.5, 4);
    scene.add(cool);

    const loader = new THREE.TextureLoader();
    const loadTex = (url) => new Promise((resolve) => {
      loader.load(url, (t) => {
        t.colorSpace = THREE.SRGBColorSpace;
        t.minFilter = THREE.LinearFilter;
        t.magFilter = THREE.LinearFilter;
        resolve(t);
      }, undefined, () => resolve(null));
    });

    let disposed = false;
    let frameId;
    let cleanupInner = () => {};
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    const onMouse = (e) => {
      const r = wrap.getBoundingClientRect();
      mouse.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      mouse.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouse);

    const state = { progress: 0 };

    Promise.all([
      loadTex('/images/hero-exterior.jpg'),
      loadTex('/images/hero-cabin.jpg'),
    ]).then(([exteriorTex, cabinTex]) => {
      if (disposed) return;

      // Exterior plane (the aircraft outside)
      const extAspect = exteriorTex && exteriorTex.image ? exteriorTex.image.width / exteriorTex.image.height : 16 / 9;
      const extH = 6.2;
      const extW = extH * extAspect;
      const extGeo = new THREE.PlaneGeometry(extW, extH, 1, 1);
      const extMat = new THREE.MeshBasicMaterial({ map: exteriorTex, transparent: true, opacity: 1 });
      const exterior = new THREE.Mesh(extGeo, extMat);
      exterior.position.set(0.3, 0.1, 0); // slight offset so fuselage sits naturally
      scene.add(exterior);

      // Cabin interior: cylinder (camera travels inside)
      const cabinRadius = 3.2;
      const cabinLen = 18;
      const cabinGeo = new THREE.CylinderGeometry(cabinRadius, cabinRadius, cabinLen, 48, 1, true);
      cabinGeo.rotateX(Math.PI / 2); // run along Z
      const cabinMat = new THREE.MeshStandardMaterial({
        map: cabinTex,
        side: THREE.BackSide,
        transparent: true,
        opacity: 0,
        roughness: 0.85,
        metalness: 0.05,
        emissive: new THREE.Color(0xffe6d2),
        emissiveIntensity: 0.18,
      });
      const cabin = new THREE.Mesh(cabinGeo, cabinMat);
      cabin.position.set(0, 0, -8.5);
      scene.add(cabin);

      // Cabin glow for depth
      const glowGeo = new THREE.PlaneGeometry(2.2, 14);
      const glowMat = new THREE.MeshBasicMaterial({ color: 0xffe8d6, transparent: true, opacity: 0, blending: THREE.AdditiveBlending });
      const glow = new THREE.Mesh(glowGeo, glowMat);
      glow.rotation.x = -Math.PI / 2;
      glow.position.set(0, -1.2, -7);
      scene.add(glow);

      // Subtle particles (dust in cabin light)
      const pCount = 180;
      const pPos = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        pPos[i * 3] = (Math.random() - 0.5) * 3.2;
        pPos[i * 3 + 1] = (Math.random() - 0.5) * 2.2;
        pPos[i * 3 + 2] = -Math.random() * 16;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
      const pMat = new THREE.PointsMaterial({ color: 0xffe9d8, size: 0.025, transparent: true, opacity: 0, depthWrite: false });
      const particles = new THREE.Points(pGeo, pMat);
      scene.add(particles);

      // Dark portal ring (door frame feel) to sell the "entering" moment
      const ringGeo = new THREE.RingGeometry(1.1, 3.4, 64);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0x070510, transparent: true, opacity: 0, side: THREE.DoubleSide });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.set(0.15, 0.05, -0.6);
      scene.add(ring);

      const onResize = () => {
        if (disposed) return;
        const w = wrap.clientWidth;
        const h = wrap.clientHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      };
      window.addEventListener('resize', onResize);

      // Scroll-driven timeline (the "frames" driver)
      const dots = progressRef?.current ? Array.from(progressRef.current.querySelectorAll('.hero-progress-dot')) : [];
      const setActiveDot = (idx) => { dots.forEach((d, i) => d.classList.toggle('active', i === idx)); };

      let tl;
      if (!reduceMotion) {
        tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrap,
            start: 'top top',
            end: '+=450%',
            scrub: 1.1,
            pin: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              state.progress = self.progress;
              const p = self.progress;
              if (p < 0.25) setActiveDot(-1);
              else if (p < 0.50) setActiveDot(0);
              else if (p < 0.75) setActiveDot(1);
              else setActiveDot(2);
            }
          }
        });

        // DOM overlays (text) timed to the camera journey
        if (contentRef.current) tl.to(contentRef.current, { opacity: 0, y: -120, scale: 0.96, duration: 0.8, ease: 'power1.inOut' }, 0);
        if (hintRef.current) tl.to(hintRef.current, { opacity: 0, duration: 0.25 }, 0);
        if (sideRef.current) tl.to(sideRef.current, { opacity: 0, duration: 0.25 }, 0);
        if (progressRef?.current) tl.to(progressRef.current, { opacity: 1, duration: 0.3 }, 1.6);

        const s0 = scenesRef?.current?.[0];
        const s1 = scenesRef?.current?.[1];
        const s2 = scenesRef?.current?.[2];
        if (s0) { tl.to(s0, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 1.8); tl.to(s0, { opacity: 0, y: -30, duration: 0.35, ease: 'power2.in' }, 2.8); }
        if (s1) { tl.to(s1, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 3.2); tl.to(s1, { opacity: 0, y: -30, duration: 0.35, ease: 'power2.in' }, 4.2); }
        if (s2) { tl.to(s2, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 4.6); tl.to(s2, { opacity: 1, duration: 0.6 }, 5.2); }
      }

      // render loop: map progress -> 3D camera "frames"
      const clock = new THREE.Clock();
      const render = () => {
        if (disposed) return;
        const t = clock.getElapsedTime();
        const p = reduceMotion ? 0 : state.progress;

        // smooth mouse parallax
        mouse.x += (mouse.tx - mouse.x) * 0.03;
        mouse.y += (mouse.ty - mouse.y) * 0.03;

        // Camera journey (scroll = frames): outside (z=7.5) -> door -> inside cabin
        const camZ = 7.5 - p * 14.2;
        const approach = Math.min(1, p / 0.45); // 0..1 approaching the plane
        const inside = Math.max(0, (p - 0.45) / 0.55); // 0..1 inside cabin
        const camX = (approach * 0.28 - inside * 0.18) + mouse.x * 0.10;
        const camY = 0.12 - approach * 0.06 - inside * 0.06 - mouse.y * 0.06;
        camera.position.set(camX, camY, camZ);
        // subtle FOV dolly feel (more immersive as we enter)
        camera.fov = 55 - approach * 6 + inside * 4;
        camera.updateProjectionMatrix();
        camera.lookAt(0.25 + mouse.x * 0.05, 0.02 - mouse.y * 0.04, camZ - 2.8);

        // Exterior: scales up as we approach, then fades as we pass through the fuselage
        const extScale = 1 + p * 2.6;
        exterior.scale.set(extScale, extScale, 1);
        exterior.position.x = 0.35 - p * 0.55;
        exterior.position.y = 0.1 - p * 0.05;
        exterior.material.opacity = p < 0.36 ? 1 : Math.max(0, 1 - (p - 0.36) / 0.20);

        // Door ring appears at the "entry" moment
        ring.material.opacity = p > 0.28 && p < 0.55 ? Math.sin(((p - 0.28) / 0.27) * Math.PI) * 0.35 : 0;
        ring.position.z = 1.2 - p * 2;

        // Cabin interior fades in as we enter
        const cabinIn = Math.min(1, Math.max(0, (p - 0.32) / 0.25));
        cabinMat.opacity = cabinIn;
        cabinMat.emissiveIntensity = 0.18 + cabinIn * 0.25 + Math.sin(t * 0.6) * 0.02;
        cabin.rotation.z = Math.sin(t * 0.08) * 0.003; // subtle alive feel

        // interior glow + particles
        glowMat.opacity = cabinIn * 0.12;
        pMat.opacity = cabinIn * 0.55;
        particles.rotation.y = t * 0.01;
        particles.position.z = (p * 2) % 2;

        // warm light moves with camera inside cabin
        warm.position.set(0.2, 1.0, camZ - 2.5);
        warm.intensity = 0.6 + cabinIn * 1.1;

        renderer.render(scene, camera);
        frameId = requestAnimationFrame(render);
      };
      render();

      cleanupInner = () => {
        window.removeEventListener('resize', onResize);
        if (tl) { tl.scrollTrigger?.kill(); tl.kill(); }
        extGeo.dispose(); extMat.dispose();
        cabinGeo.dispose(); cabinMat.dispose();
        glowGeo.dispose(); glowMat.dispose();
        pGeo.dispose(); pMat.dispose();
        ringGeo.dispose(); ringMat.dispose();
        if (exteriorTex) exteriorTex.dispose();
        if (cabinTex) cabinTex.dispose();
      };
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMouse);
      cleanupInner();
      renderer.dispose();
      ScrollTrigger.getAll().forEach((st) => { if (st.trigger === wrap) st.kill(); });
    };
  }, [progressRef, scenesRef]);

  return (
    <section className="hero hero-3d" id="inicio" ref={wrapRef}>
      <div className="hero-media hero-media-3d" aria-hidden="true">
        <canvas ref={canvasRef} className="hero-webgl" />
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

      <div className="hero-hud" aria-hidden="true">
        <span className="hero-hud-pill">Boeing 777-300ER</span>
        <span className="hero-hud-dot" />
        <span className="hero-hud-pill">Experiência LATAM</span>
      </div>

      <div className="hero-side" ref={sideRef} aria-hidden="true">
        <span className="hero-side-text">BEM-VINDO A BORDO</span>
      </div>
    </section>
  );
}
