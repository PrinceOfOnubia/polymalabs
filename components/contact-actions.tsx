import { Phone, WhatsApp } from "@/components/icons";

const phone = "+234 8105 128082";
const phoneHref = "tel:+2348105128082";
const whatsAppHref = "https://wa.me/2348105128082";

export function ContactLinks() {
  return (
    <div className="contact-links">
      <a className="contact-channel" href={phoneHref} aria-label={`Call PolymaLabs at ${phone}`}>
        <Phone className="contact-icon" />
        <span><small>Call us</small>{phone}</span>
      </a>
      <a className="contact-channel" href={whatsAppHref} target="_blank" rel="noreferrer" aria-label={`WhatsApp PolymaLabs at ${phone}`}>
        <WhatsApp className="contact-icon" />
        <span><small>WhatsApp us</small>{phone}</span>
      </a>
    </div>
  );
}

export function FloatingContactActions() {
  return (
    <aside className="floating-contact-actions" aria-label="Quick contact">
      <a href={whatsAppHref} target="_blank" rel="noreferrer" aria-label={`WhatsApp PolymaLabs at ${phone}`}>
        <WhatsApp />
        <span>WhatsApp</span>
      </a>
      <a href={phoneHref} aria-label={`Call PolymaLabs at ${phone}`}>
        <Phone />
        <span>Call</span>
      </a>
    </aside>
  );
}
