"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The name across the bottom of the footer, sized to the full width.
 *
 * The reference does this with an <svg viewBox="0 0 1259 203"> wrapping a
 * <foreignObject> — 1259 being the natural width of "COHESION" set at 225px/900
 * and 203 its line box. The viewBox is what makes it scale: the svg is 100%
 * wide, so at 1440 it renders 232 tall (1440/1259 x 203), at 900 it renders 145
 * and at 390 it renders 63. All three measured on the build.
 *
 * The same trick needs the natural width of OUR string, which is different per
 * language and not knowable at build time — so it is measured once, on mount,
 * from a hidden copy at a known size. Before that measurement the viewBox uses
 * a ratio close enough that the first paint is not obviously wrong, and the
 * corrected value replaces it in the same frame the font settles.
 *
 * Not a hard-coded number per locale, deliberately: those go stale silently the
 * day somebody edits the name, and nothing would report it.
 */
const FONT_SIZE = 225;
const LINE_HEIGHT = 202.5; // 0.9em, the reference's own

export default function Wordmark({ text }) {
  const measureRef = useRef(null);
  // 6.2 is roughly the width-to-height ratio of a ten-character name at this
  // weight — only ever visible for the frame before the measurement lands.
  const [width, setWidth] = useState(LINE_HEIGHT * 6.2);

  useEffect(() => {
    const el = measureRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setWidth(w);
    };
    measure();
    // Web fonts land after hydration and change the width outright.
    if (document.fonts?.ready) document.fonts.ready.then(measure);
  }, [text]);

  return (
    <>
      {/* The measuring copy: same family, weight and size as the real one, laid
          out off-screen so it cannot affect anything. `absolute` rather than
          `display:none`, because a hidden element has no width to read. */}
      <span
        ref={measureRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 -z-10 whitespace-nowrap opacity-0"
        style={{ fontSize: FONT_SIZE, fontWeight: 900, lineHeight: `${LINE_HEIGHT}px` }}
      >
        {text}
      </span>

      {/* `min-h-full` with `YMax` is what keeps the name touching the bottom of
          the page at every width. The crop heights are the design's fixed
          50/80/160, and they only ever crop something because "COHESION" is a
          short word: set to the full width it comes out taller than its crop at
          every size. "YAKOV TOME" is half again as wide per unit of height, so
          below 379px — and for the ten pixels above 1200, where the crop steps
          up to 160 — the type is SHORTER than the crop and would have left a
          band of panel beneath it. The floor pins the svg box to the crop and
          YMax sits the type on its bottom edge, so the name meets the page edge
          whether it is being cut by it or just resting on it. */}
      <svg
        className="block min-h-full w-full"
        viewBox={`0 0 ${Math.round(width)} ${LINE_HEIGHT}`}
        preserveAspectRatio="xMidYMax meet"
        role="img"
        aria-label={text}
      >
        {/* A <foreignObject> holding a real <p>, which is what the reference does,
            and not an <svg><text>. The difference is where the baseline lands:
            <text> needs one to be given, and any number chosen for Public Sans is
            wrong for Heebo — the Hebrew page would sit at a different height in
            the crop. A <p> puts the baseline where the font's own metrics put it,
            in both languages, without anything being hard-coded.

            `overflow: visible` because glyphs at 225px on a 202.5px line stick out
            of the line box by ~36px each way, and a foreignObject clips to its own
            height by default. The crop that matters is .footer-mark's. */}
        <foreignObject
          x="0"
          y="0"
          width={Math.round(width)}
          height={LINE_HEIGHT}
          overflow="visible"
          style={{ overflow: "visible" }}
        >
          <p
            xmlns="http://www.w3.org/1999/xhtml"
            style={{
              margin: 0,
              fontSize: FONT_SIZE,
              fontWeight: 900,
              lineHeight: `${LINE_HEIGHT}px`,
              whiteSpace: "nowrap",
              textAlign: "center",
            }}
          >
            {text}
          </p>
        </foreignObject>
      </svg>
    </>
  );
}
