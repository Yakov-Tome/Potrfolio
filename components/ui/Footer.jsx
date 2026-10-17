import { site } from "@/lib/content";
import Wordmark from "./Wordmark";

/**
 * The closing panel, which in the reference is the whole <footer> and not just
 * a copyright line. Measured on the build at all three bands:
 *
 *              1440             900              390
 *   footer     1440x900         900x900          390x1085
 *   padding    192px 24px 0     192px 24px 0     96px 16px 192px
 *   fill       rgb(250,250,250) — Gray/98, the only tinted panel on the page
 *   radius     48px 48px 0 0    — the top corners round, the bottom does not
 *   direction  row              row              column, gap 96
 *
 * and pinned to its bottom edge, a name set to the full width of the page:
 *
 *   clip box   1440x160         900x80           390x50
 *   the type   1440x232         900x145          390x63   — taller than the
 *              clip, so the bottoms of the letters are cut by the page edge
 *
 * The letters really are cropped. The clip box's bottom is the footer's bottom
 * in all three, and its height is less than the type's every time — 160 of 232,
 * 80 of 145, 50 of 63. That is the effect, not a rounding error.
 *
 * Nothing here animates: sampled at six scroll depths through the reference,
 * the mark's transform stays `none` and its opacity 1.
 *
 * The copyright row and the contact columns both live inside this panel — the
 * reference's footer holds them in a `display: contents` wrapper alongside the
 * absolutely positioned mark. Hence `children`: <Contact> is passed in by the
 * layout rather than rendered by the page.
 *
 * Measured on the build rather than read off the canvas because the Framer file
 * does not hold this. The bridge sees only the open page, and all the footer
 * has there is its slot — a "Contact Scroll Section" frame at each breakpoint,
 * empty, whose height is recorded against .footer-panel in globals.css. Every
 * number above comes from cohesion.framer.ai.
 */
export default function Footer({ t, children }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-panel">
      {/* The columns, passed in so the section keeps its own id for the nav. */}
      {children}

      {/* No gutter here: the panel already carries it. 96px below the columns
          at phone and 192 from 810, which is the reference's own gap between
          its closing columns and this row. */}
      <div className="shell pt-24 md:pt-[192px]">
        <div className="cap flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="t-body-small">
            © {year} {site.name}. {t.footer.rights}
          </p>
          <p className="t-span">{t.footer.built}</p>
        </div>
      </div>

      {/* Bottom-anchored and clipped. `aria-hidden` because the name is already
          in the copyright line above it — a screen reader does not need it
          twice, and a 1440px-wide word is decoration by this point. */}
      <div className="footer-mark" aria-hidden="true">
        <Wordmark text={t.footer.wordmark} />
      </div>
    </footer>
  );
}
