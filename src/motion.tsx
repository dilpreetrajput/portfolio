import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const mouse = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Smooth scrolling, headings that rise line by line, tiles that arrive, and parallax. */
export function usePageMotion() {
  useEffect(() => {
    if (calm()) return;
    const lenis = new Lenis({ anchors: true, lerp: 0.09 });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    let gone = false;
    const context = gsap.context(() => {});
    document.fonts.ready.then(() => {
      if (gone) return;
      context.add(() => {
        gsap.utils.toArray<HTMLElement>('[data-split]').forEach((heading) => {
          SplitText.create(heading, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'line',
            autoSplit: true,
            onSplit: ({ lines }) => gsap.from(lines, {
              yPercent: 110,
              duration: 1.2,
              stagger: 0.09,
              ease: 'expo.out',
              scrollTrigger: heading.dataset.split === 'load' ? undefined : { trigger: heading, start: 'top 85%' },
            }),
          });
        });
        gsap.utils.toArray<HTMLElement>('[data-rise]').forEach((el) => {
          gsap.from(el, {
            y: 90,
            rotateX: -14,
            opacity: 0,
            transformPerspective: 1200,
            duration: 1.3,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 90%' },
          });
        });
        gsap.utils.toArray<HTMLElement>('[data-drift]').forEach((el) => {
          const distance = Number(el.dataset.drift);
          gsap.fromTo(el, { y: distance }, {
            y: -distance,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
          });
        });
      });
      ScrollTrigger.refresh();
    });

    return () => {
      gone = true;
      context.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
}

/** Pulls its child gently towards the pointer. */
export function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (calm() || !mouse()) return;
    const x = gsap.quickTo(el, 'x', { duration: 0.7, ease: 'elastic.out(1, 0.5)' });
    const y = gsap.quickTo(el, 'y', { duration: 0.7, ease: 'elastic.out(1, 0.5)' });
    const move = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      x((e.clientX - box.left - box.width / 2) * 0.35);
      y((e.clientY - box.top - box.height / 2) * 0.35);
    };
    const leave = () => { x(0); y(0); };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      gsap.killTweensOf(el);
    };
  }, []);
  return <span className="magnetic" ref={ref}>{children}</span>;
}

/** A glass tile that leans towards the pointer, with a highlight that follows it. */
export function Tile({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (calm() || !mouse()) return;
    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.8, ease: 'power3.out' });
    const ry = gsap.quickTo(el, 'rotationY', { duration: 0.8, ease: 'power3.out' });
    gsap.set(el, { transformPerspective: 1100 });
    const move = (e: PointerEvent) => {
      const box = el.parentElement!.getBoundingClientRect();
      const px = (e.clientX - box.left) / box.width;
      const py = (e.clientY - box.top) / box.height;
      ry((px - 0.5) * 9);
      rx((0.5 - py) * 9);
      el.style.setProperty('--gx', `${px * 100}%`);
      el.style.setProperty('--gy', `${py * 100}%`);
    };
    const leave = () => { rx(0); ry(0); };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      gsap.killTweensOf(el);
    };
  }, []);
  return (
    <article className={`cell ${className}`} data-rise>
      <div className="tile glass" ref={ref}>{children}</div>
    </article>
  );
}
