import { NextResponse } from "next/server";
import { Resend } from "resend";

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
] as const;

const budgets = [
  "Less than $5k",
  "$5k - $10k",
  "$10k - $25k",
  "$25k - $50k",
  "$50k+",
] as const;

const timelines = [
  "As soon as possible",
  "1 - 2 months",
  "3 - 6 months",
  "Exploring options",
] as const;

type Inquiry = {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  service?: unknown;
  budget?: unknown;
  timeline?: unknown;
  message?: unknown;
  website?: unknown;
};

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL ?? "hello@polymalabs.com";
  const from = process.env.CONTACT_FROM_EMAIL ?? "PolymaLabs Website <onboarding@resend.dev>";

  let body: Inquiry;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Silently accept bot submissions without sending an email.
  if (typeof body.website === "string" && body.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(body.name, 100);
  const email = clean(body.email, 160);
  const company = clean(body.company, 120);
  const service = clean(body.service, 100);
  const budget = clean(body.budget, 40);
  const timeline = clean(body.timeline, 40);
  const message = clean(body.message, 4000);

  if (!name || !email || !service || !budget || !message) {
    return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!services.includes(service as (typeof services)[number])) {
    return NextResponse.json({ error: "Please select a valid service." }, { status: 400 });
  }
  if (!budgets.includes(budget as (typeof budgets)[number])) {
    return NextResponse.json({ error: "Please select a valid budget range." }, { status: 400 });
  }
  if (timeline && !timelines.includes(timeline as (typeof timelines)[number])) {
    return NextResponse.json({ error: "Please select a valid timeline." }, { status: 400 });
  }
  if (!apiKey) {
    return NextResponse.json(
      { error: "Email delivery is not configured yet. Please email hello@polymalabs.com directly." },
      { status: 500 },
    );
  }

  const details = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company || "Not provided"}`,
    `Service Needed: ${service}`,
    `Budget Range: ${budget}`,
    `Timeline: ${timeline || "Not provided"}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const resend = new Resend(apiKey);
  try {
    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email,
      subject: "New PolymaLabs Project Inquiry",
      text: details,
    }, {
      idempotencyKey: crypto.randomUUID(),
    });
    if (error) {
      console.error("Resend contact form delivery failed:", error);
      return NextResponse.json(
        { error: "We could not send your inquiry. Please email hello@polymalabs.com directly." },
        { status: 500 },
      );
    }
  } catch (error) {
    console.error("Resend contact form request failed:", error);
    return NextResponse.json(
      { error: "We could not send your inquiry. Please email hello@polymalabs.com directly." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}
