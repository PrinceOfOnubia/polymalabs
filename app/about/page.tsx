import type { Metadata } from "next";
import { CTASection, PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = { title: "About", description: "Learn about PolymaLabs, a lean software studio focused on useful, scalable modern technology products." };
const principles = [
  ["01","Start With The Objective","Technology should serve a clear product and business outcome. We keep that outcome visible from the first conversation."],
  ["02","Build With Discipline","Good software is understandable, maintainable, and ready to evolve. We value clean systems over needless complexity."],
  ["03","Stay Close To The Edge","We explore emerging tools with a practical filter, adopting what creates meaningful leverage for the product."],
];
export default function AboutPage() {
  return <>
    <PageHero eyebrow="About PolymaLabs" title={<>A lean studio for ambitious software.</>} copy="PolymaLabs is a software development studio focused on building useful, scalable, modern technology products for founders, startups, and businesses." aside={<aside className="system-aside grid-panel"><p>{"// Studio Signal"}</p><div>{["Web2","Web3","AI","Automation","Lean","Precise"].map(x=><span key={x}>{x}</span>)}</div></aside>} />
    <section className="split-grid">
      <div className="split-panel grid-panel"><p className="card-kicker">{"// How We Think"}</p><h2 className="page-title" style={{fontSize:"28px"}}>Modern software should make the next move possible.</h2><p className="page-copy">Products need to work today without becoming a constraint tomorrow. That means clear thinking at the start, strong engineering in the middle, and a useful release at the end.</p></div>
      <div className="check-grid">{["Lean by design","Technically versatile","Focused on useful products","Direct and collaborative","Built for iteration","Quality-conscious"].map(x=><div className="check-item" key={x}>{x}</div>)}</div>
    </section>
    <SectionHeading eyebrow="Principles" title="A practical approach to technology." copy="We bring range without losing focus. These are the principles that guide the work." />
    <section className="principles-grid">{principles.map(([num,title,copy])=><article className="principle-card grid-panel" key={num}><span className="card-num">[{num}]</span><h2>{title}</h2><p>{copy}</p></article>)}</section>
    <CTASection />
  </>;
}
