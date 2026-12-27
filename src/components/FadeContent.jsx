import { useRef, useEffect, useState } from 'react';

/**
 * React Bits - FadeContent (adapted)
 * https://www.reactbits.dev/animations/fade-content
 */
const FadeContent = ({
  children,
  blur = false,
  duration = 1000,
  easing = 'ease-out',
  delay = 0,
  threshold = 0.1,
  initialOpacity = 0,
  className = '',
  style = {},
  y = 30,
  once = false,
}) => {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.unobserve(element);
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, once]);

  return (
    <div
      ref={ref}
      className={`fade-content ${className}`.trim()}
      style={{
        opacity: inView ? 1 : initialOpacity,
        transform: inView ? 'translate3d(0, 0, 0)' : `translate3d(0, ${y}px, 0)`,
        filter: blur ? (inView ? 'blur(0px)' : 'blur(10px)') : 'none',
        transition: `opacity ${duration}ms ${easing}, transform ${duration}ms ${easing}, filter ${duration}ms ${easing}`,
        transitionDelay: `${delay}ms`,
        willChange: 'opacity, transform, filter',
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export default FadeContent;
