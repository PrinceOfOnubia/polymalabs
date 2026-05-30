import Link from "next/link";
import type { ReactNode } from "react";

export function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return (
    <div className="section-heading">
      <span className="page-kicker">{`// ${eyebrow}`}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, copy, aside }: { eyebrow: string; title: ReactNode; copy: string; aside?: ReactNode }) {
  return (
    <section className="page-hero grid-panel">
      <div>
        <p className="eyebrow">{`// ${eyebrow}`}</p>
        <h1 className="page-title">{title}</h1>
        <p className="page-copy">{copy}</p>
      </div>
      {aside}
    </section>
  );
}

export function CTASection() {
  return (
    <section className="footer-cta grid-panel">
      <div className="orbital-grid" aria-hidden="true" />
      <div><h2>Have an idea? Let&apos;s build it.</h2><p>Turn the concept into a working product.</p></div>
      <a href="/contact" className="btn btn-secondary footer-cta-action">Start A Project -&gt;</a>
    </section>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="text-link">{children} -&gt;</Link>;
}
