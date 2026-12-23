import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Reveal mask with room for accents (É) and descenders (g), without shifting the layout. */
const MASK = {
  display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom',
  padding: '0.16em 0.04em 0.2em', margin: '-0.16em -0.04em -0.2em',
} as const;

interface SectionHeadingProps {
  num: string;
  label: string;
  titleA: string;
  titleB: string;
}

/**
 * Shared section header with Awwwards-style word-by-word clip reveal.
 * Manages its own GSAP animation — no data-reveal needed.
 */
export default function SectionHeading({ num, label, titleA, titleB }: SectionHeadingProps) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.opacity = '1';
      return;
    }

    const eyebrow = el.querySelector<HTMLElement>('.sh-eyebrow');
    const words = el.querySelectorAll<HTMLElement>('.sh-word');
    const line = el.querySelector<HTMLElement>('.sh-line');

    const tl = gsap.timeline({
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    });

    tl.fromTo(line,
      { scaleX: 0 },
      { scaleX: 1, duration: 0.6, ease: 'power3.inOut' },
    )
      .fromTo(eyebrow,
        { opacity: 0, x: -16 },
        { opacity: 1, x: 0, duration: 0.55, ease: 'power3.out' },
        '-=0.3',
      )
      .fromTo(words,
        { y: 0, yPercent: 150, rotateZ: 1.5 },
        { y: 0, yPercent: 0, rotateZ: 0, duration: 1.05, ease: 'power4.out', stagger: 0.055 },
        '-=0.25',
      );

    return () => { tl.scrollTrigger?.kill(); tl.kill(); };
  }, [titleA, titleB]);

  const wordsA = titleA.split(' ');

  return (
    <div ref={wrapRef} style={{ marginBottom: 'clamp(40px, 6vw, 72px)' }}>
      <div className="mb-5 flex items-center gap-4">
        <span className="eyebrow">{num}</span>
        <span
          className="sh-line h-px w-10 origin-left"
          style={{ background: 'var(--ember)', transform: 'scaleX(0)' }}
        />
        <span className="sh-eyebrow eyebrow" style={{ color: 'var(--text-dim)', opacity: 0 }}>
          {label}
        </span>
      </div>

      <h2 className="display-xl" style={{ lineHeight: 0.92 }}>
        {wordsA.map((word, i) => (
          <span
            key={i}
            style={{ ...MASK, marginRight: '0.24em' }}
          >
            <span className="sh-word" style={{ display: 'inline-block', transform: 'translateY(150%)' }}>
              {word}
            </span>
          </span>
        ))}
        <span style={{ ...MASK }}>
          <span
            className="sh-word font-serif-i"
            style={{ display: 'inline-block', color: 'var(--ember)', fontSize: '0.82em', letterSpacing: 0, transform: 'translateY(150%)' }}
          >
            {titleB}
          </span>
        </span>
      </h2>
    </div>
  );
}
