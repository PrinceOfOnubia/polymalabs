"use client";

import { useState } from "react";

const services = [
  "Custom Web Development",
  "MVP Build",
  "Web3 Product",
  "AI / Automation Tool",
  "Technical Strategy",
  "SaaS Application Development",
  "Landing Page / Marketing Website",
  "UI/UX Design",
  "Backend & API Development",
  "Mobile App Development",
  "Smart Contract Development",
  "Wallet Integration",
  "Dashboard & Analytics Platform",
  "Marketplace Development",
  "Maintenance & Support",
  "Other / Custom Request",
];

const budgets = ["Less than $5k", "$5k - $10k", "$10k - $25k", "$25k - $50k", "$50k+"];

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setError("");

    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(form.entries())),
      });
      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        setError(result.error ?? "We could not send your inquiry. Please try again.");
        return;
      }
      setSent(true);
    } catch {
      setError("We could not send your inquiry. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="contact-form grid-panel" onSubmit={submit}>
      {sent ? (
        <div className="success-panel">
          <div>
            <p className="card-kicker">{"// Transmission Complete"}</p>
            <h2>Inquiry Sent.</h2>
            <p>Thanks for reaching out. Your project details have been delivered to PolymaLabs.</p>
            <button type="button" onClick={() => setSent(false)}>[ Send Another Inquiry ] _</button>
          </div>
        </div>
      ) : (
        <>
          <div className="form-grid">
            <Field label="Name"><input required name="name" placeholder="Your name" className="input" /></Field>
            <Field label="Email"><input required type="email" name="email" placeholder="you@company.com" className="input" /></Field>
            <Field label="Company"><input name="company" placeholder="Company name" className="input" /></Field>
            <Field label="Service Needed">
              <select required name="service" className="input" defaultValue="">
                <option value="" disabled>Select a service</option>
                {services.map((service) => <option key={service}>{service}</option>)}
              </select>
            </Field>
            <Field label="Budget / Price Range">
              <select required name="budget" className="input" defaultValue="">
                <option value="" disabled>Select a range</option>
                {budgets.map((budget) => <option key={budget}>{budget}</option>)}
              </select>
            </Field>
            <Field label="Timeline">
              <select name="timeline" className="input" defaultValue="">
                <option value="">Select a timeline</option>
                <option>As soon as possible</option>
                <option>1 - 2 months</option>
                <option>3 - 6 months</option>
                <option>Exploring options</option>
              </select>
            </Field>
          </div>
          <label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
          <div className="message-field">
            <Field label="Tell us about the project">
              <textarea required name="message" rows={6} placeholder="What are you building, and what would a successful outcome look like?" className="input" />
            </Field>
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="form-submit" type="submit" disabled={sending}>{sending ? "Sending..." : "Send Inquiry ->"}</button>
        </>
      )}
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="field">{label}{children}</label>;
}
