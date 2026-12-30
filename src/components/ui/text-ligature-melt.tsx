"use client";

import { useEffect, useId, useRef } from "react";

type LigatureMeltProps = {
  text: string;
  className?: string;
  sigma?: number;
  swell?: number;
  pull?: number;
  blur?: number;
};

/** Selectable, accessible headline text with a lightweight cursor-reactive melt. */
export function LigatureMelt({
  text,
  className = "",
  sigma = 76,
  swell = 0.28,
  pull = 5,
  blur = 4,
}: LigatureMeltProps) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const blurRef = useRef<SVGFEGaussianBlurElement>(null);
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const filterId = `ligature-melt-${id}`;

  useEffect(() => {
    const root = rootRef.current;
    const line = lineRef.current;
    if (!root || !line) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const glyphs = Array.from(line.children) as HTMLElement[];
    const centers = glyphs.map((el) => el.offsetLeft + el.offsetWidth / 2);
    const widths = glyphs.map((el) => el.offsetWidth);
    const originalLeft = glyphs.map((el) => el.offsetLeft);
    let pointerX = centers[0] ?? 0;
    let active = false;
    let frame = 0;
    let currentBlur = 0;

    const render = () => {
      let peak = 0;
      glyphs.forEach((glyph, index) => {
        const distance = pointerX - centers[index];
        const influence = active ? Math.exp(-(distance * distance) / (2 * sigma * sigma)) : 0;
        peak = Math.max(peak, influence);
        const scale = 1 + swell * influence;
        const offset = active ? pull * influence * Math.tanh(distance / 28) : 0;
        glyph.style.transform = `translateX(${offset.toFixed(2)}px) scaleX(${(1 + (scale - 1) * 0.7).toFixed(3)}) scaleY(${scale.toFixed(3)})`;
        glyph.style.transformOrigin = "center";
        glyph.style.marginLeft = index ? "0" : "";
      });
      const target = blur * peak;
      currentBlur += (target - currentBlur) * 0.16;
      blurRef.current?.setAttribute("stdDeviation", currentBlur.toFixed(2));
      frame = requestAnimationFrame(render);
    };

    const move = (event: PointerEvent) => {
      pointerX = event.clientX - root.getBoundingClientRect().left;
      active = true;
    };
    const leave = () => { active = false; };
    const focus = () => { pointerX = root.clientWidth / 2; active = true; };

    root.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", leave);
    root.addEventListener("focus", focus);
    root.addEventListener("blur", leave);
    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
      root.removeEventListener("focus", focus);
      root.removeEventListener("blur", leave);
      glyphs.forEach((glyph, index) => {
        glyph.style.transform = "";
        glyph.style.transformOrigin = "";
        glyph.style.marginLeft = "";
        void originalLeft[index];
        void widths[index];
      });
    };
  }, [sigma, swell, pull, blur, text]);

  return (
    <span ref={rootRef} tabIndex={0} className={`inline-block rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 ${className}`}>
      <svg aria-hidden="true" className="absolute h-0 w-0">
        <defs>
          <filter id={filterId} x="-25%" y="-50%" width="150%" height="200%">
            <feGaussianBlur ref={blurRef} in="SourceGraphic" stdDeviation="0" result="blurred" />
            <feColorMatrix in="blurred" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8" />
          </filter>
        </defs>
      </svg>
      <span ref={lineRef} aria-label={text} className="inline-block whitespace-pre" style={{ filter: `url(#${filterId})` }}>
        {Array.from(text).map((character, index) => (
          <span key={index} aria-hidden="true" className="inline-block will-change-transform">{character}</span>
        ))}
      </span>
    </span>
  );
}

export default LigatureMelt;
