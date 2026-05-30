import Link from "next/link";
import { CTASection, TextLink } from "@/components/ui";
import { FloatingContactActions } from "@/components/contact-actions";

const services = [
  ["01", "Web Applications", "Modern frontend and backend systems designed for product growth."],
  ["02", "Web3 Products", "dApps, wallet flows, contract integrations, and onchain interfaces."],
  ["03", "AI / Automation", "Focused intelligent tools that remove friction from real operations."],
];
const process = [["ID", "01", "Discover", "Define the objective and the shortest path to value."], ["[]", "02", "Design", "Turn requirements into a clear product system."], [">_", "03", "Build", "Ship clean, scalable software in visible increments."], ["+", "04", "Launch", "Release, measure, improve, and keep moving."]];

export default function Home() {
  return (
    <>
      <section className="hero-grid" aria-labelledby="hero-title">
        <div>
          <p className="eyebrow">{"// Software Systems Studio"}</p>
          <h1 id="hero-title" className="hero-title">Software for the next wave of the internet.</h1>
          <p className="subheadline">PolymaLabs designs, builds, and launches modern digital products across Web2, Web3, AI, and emerging technologies.</p>
          <ul className="signal-list"><li>Design useful products</li><li>Build scalable systems</li><li>Launch with precision</li></ul>
          <div className="hero-actions">
            <Link href="/contact" className="btn btn-primary">Start Project -&gt;</Link>
            <Link href="/services" className="btn btn-secondary">View Services -&gt;</Link>
          </div>
        </div>
        <article className="terminal-card grid-panel">
          <div className="frame-label">Classified Build Terminal</div>
          <div className="terminal-card-header"><span>Studio: <b className="green">Polyma</b></span><span>Status: <b className="green">Online</b></span></div>
          <div className="terminal-visual"><div className="terminal-core" /></div>
          <div className="terminal-transcript">
            <p><span className="green">&gt;</span> SYSTEMS ONLINE.</p>
            <p><span className="green">&gt;</span> MODERN PRODUCTS. BUILT TO SCALE.</p>
            <p><span className="green">&gt;</span> WEB2 / WEB3 / AI / AUTOMATION.</p>
            <p><span className="green">&gt;</span> READY TO BUILD?</p>
            <i className="cursor" />
          </div>
          <Link href="/contact" className="terminal-btn terminal-entry">[ Open Project Channel ] _</Link>
        </article>
      </section>

      <section className="metrics-panel grid-panel">
        <div className="panel-heading"><span>{"// Studio Capabilities"}</span><span>Build Systems Active</span></div>
        <div className="metrics-grid">
          {[
            ["[+]", "Execution Mode", "FAST MVP", "Focused delivery for product momentum."],
            ["[@]", "Architecture", "SCALABLE", "Clean foundations for the next stage."],
            ["[#]", "Technology Range", "WEB2 + WEB3", "Practical fluency across the stack."],
            ["[*]", "Product Approach", "FOUNDER FIRST", "Clear process. Direct collaboration."],
          ].map(([icon,label,value,copy]) => <article className="metric" key={label}><span className="metric-icon">{icon}</span><p>{label}</p><strong>{value}</strong><span>{copy}</span></article>)}
        </div>
      </section>

      <section className="content-grid">
        <article className="info-card grid-panel">
          <p className="card-kicker">{"// What We Do"}</p><h2>Software With A Job To Do</h2>
          <p>We help startups, founders, and businesses turn ambitious ideas into reliable digital products.</p>
          <p>Every build starts with the objective, then moves through design, engineering, and launch.</p>
          <TextLink href="/services">Explore Services</TextLink>
        </article>
        <article className="info-card grid-panel">
          <p className="card-kicker">{"// Process"}</p><h2>How It Works</h2>
          <ol className="workflow">{process.map(([icon,num,title,copy]) => <li key={num}><span className="step-icon">{icon}</span><span className="step-num">{num}</span><div><strong>{title}</strong><p>{copy}</p></div></li>)}</ol>
        </article>
        <article className="info-card grid-panel">
          <p className="card-kicker">{"// Core Systems"}</p><h2>Built Across The Stack</h2>
          <ul className="use-list"><li>SaaS platforms</li><li>Fintech products</li><li>Crypto / Web3 apps</li><li>AI tools</li><li>Dashboards</li><li>Marketplaces</li><li>Automation systems</li></ul>
        </article>
      </section>
      <section className="services-grid">
        {services.map(([num,title,copy]) => <article key={num} className="service-card grid-panel"><span className="card-num">[{num}]</span><h2>{title}</h2><p>{copy}</p><TextLink href="/services">View Capability</TextLink></article>)}
      </section>
      <CTASection />
      <FloatingContactActions />
    </>
  );
}
