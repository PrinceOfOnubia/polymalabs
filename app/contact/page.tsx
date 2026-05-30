import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { ContactLinks } from "@/components/contact-actions";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Contact", description: "Start a software project with PolymaLabs. Tell us what you are building and where you want to take it." };
export default function ContactPage() {
  return <>
    <PageHero eyebrow="Contact" title={<>Let&apos;s build something useful.</>} copy="Tell us what you are working on, where you are in the process, and what a strong outcome looks like. We will take it from there." aside={<aside className="system-aside grid-panel"><p>{"// Channel Status"}</p><div>{["Inbox","Online","Response","Direct","Scope","Open","Build","Ready"].map(x=><span key={x}>{x}</span>)}</div></aside>} />
    <section className="contact-grid">
      <div className="contact-copy grid-panel"><p className="card-kicker">{"// Start A Conversation"}</p><h2>A direct line to the studio.</h2><p>Share the context, even if the idea is still taking shape. Early conversations are often where the best product decisions begin.</p><a className="email-link" href="mailto:hello@polymalabs.com">hello@polymalabs.com -&gt;</a><ContactLinks /><ul className="signal-list" style={{marginTop:"36px"}}><li>Product discovery and scoping</li><li>Clear technical recommendations</li><li>A practical path to launch</li></ul></div>
      <ContactForm />
    </section>
  </>;
}
