import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { beats, profile } from './content';
import type { Lock } from './lock';
import dunes from './images/dunes.webp';
import dunesPhone from './images/dunes-phone.webp';
import { Magnetic, calm } from './motion';

const FIRST = 'DILPREET';

/** The opening scene. The lock stays in view while scrolling turns it from word to word. */
export function Opening() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [flat, setFlat] = useState(false);

  useEffect(() => {
    let lock: Lock | undefined;
    let gone = false;
    const still = calm();
    const position = { dial: 0 };
    const aim = (e: PointerEvent) => lock?.point(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5);

    const context = gsap.context(() => {
      if (still) return;
      const panels = gsap.utils.toArray<HTMLElement>('.beat');
      const story = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.6 },
      });
      panels.forEach((panel, i) => {
        if (i > 0) {
          story.to(position, { dial: i, duration: 1, onUpdate: () => lock?.dial(position.dial) }, i * 1.5 - 1);
          story.fromTo(panel, { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power2.out' }, i * 1.5 - 0.4);
        }
        if (i < panels.length - 1) story.to(panel, { autoAlpha: 0, y: -60, duration: 0.35, ease: 'power2.in' }, i * 1.5 + 0.4);
      });
      story.to({}, { duration: 0.4 });
      gsap.fromTo('.scene img', { scale: 1 }, {
        scale: 1.28,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.6 },
      });
    }, root);

    // The 3D code loads after the text, so the page is readable straight away.
    Promise.all([import('./lock'), document.fonts.load("48px 'Tenor Sans'")])
      .then(([{ createLock }]) => {
        if (gone || !canvas.current) return;
        lock = createLock(canvas.current, [FIRST, ...beats.map((b) => b.word)]);
        lock.dial(position.dial);
        gsap.to(canvas.current, { opacity: 1, duration: still ? 0 : 1.2 });
        if (still) return;
        const spin = { amount: 1 };
        lock.scramble(1);
        gsap.to(spin, { amount: 0, duration: 3, ease: 'expo.out', onUpdate: () => lock?.scramble(spin.amount) });
        addEventListener('pointermove', aim);
      })
      .catch(() => { if (!gone) setFlat(true); });

    ScrollTrigger.refresh();
    return () => {
      gone = true;
      removeEventListener('pointermove', aim);
      context.revert();
      lock?.destroy();
    };
  }, []);

  return (
    <section ref={root} className="opening" aria-label="Introduction">
      <div className="stage">
        <picture className="scene">
          <source media="(max-width: 48rem) and (orientation: portrait)" srcSet={dunesPhone} />
          <img src={dunes} alt="" width="1920" height="1200" {...{ fetchpriority: "high" }} />
        </picture>
        <div className="lock" aria-hidden="true">
          {flat ? <span className="lock-flat">{FIRST}</span> : <canvas ref={canvas} />}
        </div>
        <div className="beats">
          <div className="beat first">
            <h1 data-split="load">{profile.headline}</h1>
            <div>
              <p>{profile.intro}</p>
              <div className="actions">
                <Magnetic><a className="button" href={`mailto:${profile.email}`}>Email me</a></Magnetic>
                <Magnetic><a className="button glass" href="#projects">See projects</a></Magnetic>
              </div>
            </div>
          </div>
          {beats.map((beat) => (
            <div className="beat" key={beat.word}>
              <h2>{beat.title}</h2>
              <p>{beat.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
