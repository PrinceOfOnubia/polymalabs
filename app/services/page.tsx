import type { Metadata } from "next";
import { CTASection, PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = { title: "Services", description: "Explore PolymaLabs software development services across web apps, MVPs, Web3, AI, automation, backend engineering, and technical strategy." };
const services = [
  ["01","Custom Web Development","Responsive, high-performance applications shaped around the way your business actually works.",["Frontend","Full-stack","SaaS"]],
  ["02","MVP Builds","Focused product builds that help founders validate demand, reach users, and move with confidence.",["Strategy","Rapid Build","Launch"]],
  ["03","Web3 dApps","Accessible decentralized products with a careful balance of onchain mechanics and familiar UX.",["dApps","Wallets","Onchain UX"]],
  ["04","Smart Contract Integration","Reliable frontend and backend integrations for contracts, wallets, tokens, and blockchain data.",["Contracts","Indexing","APIs"]],
  ["05","AI Product Development","Purpose-built AI features and products that solve real workflow problems.",["AI Tools","Agents","LLMs"]],
  ["06","Automation Tools","Internal systems and connected workflows that remove repetition and increase operational leverage.",["Workflows","Integrations","Ops"]],
  ["07","Backend / API Development","Secure, maintainable APIs and data systems designed to support product growth.",["APIs","Databases","Cloud"]],
  ["08","Landing Pages & Product Sites","Sharp marketing sites that communicate clearly, load quickly, and support conversion.",["Marketing","Design","Frontend"]],
  ["09","Technical Strategy","Direct guidance on architecture, scope, stack decisions, and the path to release.",["Architecture","Roadmaps","Advisory"]],
];
export default function ServicesPage() {
  return <>
    <PageHero eyebrow="Services" title={<>Engineering depth. Product focus.</>} copy="From the first product decision to a stable release, PolymaLabs builds software that is useful on day one and ready for what follows." aside={<aside className="system-aside grid-panel"><p>{"// Capability Matrix"}</p><div>{["Web2","Web3","AI","Automation","Backend","Product"].map(x=><span key={x}>{x}</span>)}</div></aside>} />
    <SectionHeading eyebrow="What We Build" title="The right technical range for modern products." copy="Every engagement is shaped around the product objective. These capabilities are building blocks, not rigid packages." />
    <section className="services-grid">{services.map(([num,title,copy,tags])=><article className="service-card grid-panel" key={String(num)}><span className="card-num">[{String(num)}]</span><h2>{String(title)}</h2><p>{String(copy)}</p><div className="tag-row">{(tags as string[]).map(tag=><span className="tag" key={tag}>{tag}</span>)}</div></article>)}</section>
    <CTASection />
  </>;
}
