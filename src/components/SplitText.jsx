import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * React Bits - SplitText (adapted)
 * https://www.reactbits.dev/text-animations/split-text
 */
export default function SplitText({
  text,
  className = '',
  delay = 50,
  duration = 1.25,
  ease = 'power3.out',
  splitType = 'chars',
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = '-100px',
  textAlign = 'center',
  tag = 'p',
  onLetterAnimationComplete,
}) {
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!ref.current || !text || hasAnimated.current) return;

    const el = ref.current;
    const chars = splitType === 'words' ? text.split(' ') : text.split('');
    el.innerHTML = '';

    const spans = chars.map((char, i) => {
      const span = document.createElement('span');
      span.style.display = 'inline-block';
      span.style.whiteSpace = 'pre';
      span.style.willChange = 'transform, opacity';
      span.textContent = splitType === 'words' ? char + (i < chars.length - 1 ? '\u00A0' : '') : char;
      Object.assign(span.style, {
        opacity: from.opacity ?? 0,
        transform: `translate3d(${from.x || 0}px, ${from.y || 0}px, 0)`,
      });
      el.appendChild(span);
      return span;
    });

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: `top ${(1 - threshold) * 100}%`,
        once: true,
        onEnter: () => {
          hasAnimated.current = true;
          gsap.to(spans, {
            ...to,
            x: to.x || 0,
            y: to.y || 0,
            duration,
            ease,
            stagger: delay / 1000,
            onComplete: onLetterAnimationComplete,
          });
        },
      });
    }, el);

    // Also trigger if already in view
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
      // ScrollTrigger will handle it; but ensure refresh
      ScrollTrigger.refresh();
    }

    return () => ctx.revert();
  }, [text, delay, duration, ease, splitType, from, to, threshold, rootMargin, onLetterAnimationComplete]);

  const Tag = tag;
  return (
    <Tag
      ref={ref}
      className={className}
      style={{ textAlign, overflow: 'hidden', display: 'inline-block' }}
      aria-label={text}
    >
      {text}
    </Tag>
  );
}
