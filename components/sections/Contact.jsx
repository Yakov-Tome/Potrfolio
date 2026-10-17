import Link from "next/link";
import { site } from "@/lib/content";

/**
 * The page's closing region, in the shape the reference closes with.
 *
 * Measured on the build at 1440: the block is capped at 1200 and centred (x120,
 * width 1200), laid out as a row of columns with a 24px gap, each column headed
 * at 24px — Heading 4 — and the first one wide (490 against ~245 for the rest)
 * because it carries the call to action as well as the details. 192px below the
 * columns sits the copyright row, which is Footer.jsx.
 *
 * These columns are not a section of the page in their own right: the layout
 * renders them INSIDE <Footer>, because the reference's <footer> is the whole
 * tinted closing panel and these are its top half. They keep their own id so
 * the nav's Contact link and its scroll-spy still find them.
 *
 * There is no tinted card here and nothing is centred: the reference's closing
 * region is plain left-aligned columns. This used to be a centred tint-card
 * panel, which was the rebuild's own invention.
 *
 * Three columns rather than the reference's four. Its fourth is "Legal", and
 * filling that would mean publishing a privacy policy and terms that do not
 * exist — the geometry is the design's, the content stays true.
 *
 * The links are real destinations and the mail goes from the visitor's own
 * client, so they keep a copy in their sent folder; the previous site posted
 * through EmailJS, which put a public key in the bundle and gave the sender
 * nothing.
 */
export default function Contact({ t, locale }) {
  const links = [
    { href: `/${locale}#about`, label: t.nav.about },
    { href: `/${locale}#stack`, label: t.nav.stack },
    { href: `/${locale}#resume`, label: t.nav.resume },
    { href: `/${locale}#projects`, label: t.nav.projects },
    { href: `/${locale}/blog`, label: t.nav.blog },
  ];

  const social = [
    { href: site.github, label: "GitHub" },
    { href: site.linkedin, label: "LinkedIn" },
  ];

  return (
    <section id="contact" className="section section--in-footer">
      {/* Below 810 this is a two-column GRID with a 48px gap and the first
          column spanning both — measured on the reference at 390: columns
          155px 155px in a 358 block, children 358/155/155/155. From 810 it is a
          flex row on a 24px gap. It was a plain stack at phone.
          The columns take the reference's own 466:220:220 ratio (its fourth,
          Legal, is not built). With one column fewer they stretch to fill the
          row rather than leaving a 245px void where a column should be. */}
      <div className="cap shell grid w-full grid-cols-2 gap-12 md:flex md:flex-row md:gap-6">
        <div className="col-span-2 flex flex-col items-start gap-6 md:col-span-1 md:flex-[466] md:basis-0">
          <h2 className="t-h4 close-head">{t.contact.columns.contact}</h2>
          {/* A text link on the column's own rhythm, not a pill. The reference's
              "Book a Call" sits here with no background, no radius and no
              padding, at the same size and 2em line as the links beside it —
              the CTA button in this region was this rebuild's addition. */}
          <div className="flex flex-col">
            <a
              href={`mailto:${site.email}`}
              className="close-link link-underline font-medium text-black no-underline"
            >
              {t.contact.cta}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="close-link link-underline text-gray-30 no-underline"
            >
              {site.email}
            </a>
            <a
              href={site.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="close-link link-underline text-gray-30 no-underline"
            >
              {t.contact.locationValue}
            </a>
          </div>
        </div>

        <nav className="flex flex-col items-start gap-6 md:flex-[220] md:basis-0" aria-label={t.contact.columns.links}>
          <h2 className="t-h4 close-head">{t.contact.columns.links}</h2>
          <ul className="m-0 flex list-none flex-col p-0">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="close-link link-underline text-gray-30 no-underline hover:text-black">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col items-start gap-6 md:flex-[220] md:basis-0">
          <h2 className="t-h4 close-head">{t.contact.columns.social}</h2>
          <ul className="m-0 flex list-none flex-col p-0">
            {social.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="close-link link-underline text-gray-30 no-underline hover:text-black"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
