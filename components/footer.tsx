import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <span>POLYMA</span><span>LABS</span>
        <small>(c) {new Date().getFullYear()} PolymaLabs</small>
      </div>
      <nav aria-label="Footer links">
        {links.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        <a href="#">X/Twitter</a><a href="#">GitHub</a><a href="#">LinkedIn</a>
      </nav>
    </footer>
  );
}
