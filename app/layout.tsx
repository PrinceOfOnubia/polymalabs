import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { FloatingContactActions } from "@/components/contact-actions";

export const metadata: Metadata = {
  title: {
    default: "PolymaLabs | Software Systems for Modern Businesses",
    template: "%s | PolymaLabs",
  },
  description:
    "PolymaLabs is a software development studio building modern digital products across Web2, Web3, AI, automation, and emerging technology.",
  metadataBase: new URL("https://polymalabs.com"),
  openGraph: {
    title: "PolymaLabs | Software Systems for Modern Businesses",
    description:
      "We design, build, and launch modern digital products across Web2, Web3, AI, and emerging technology.",
    url: "https://polymalabs.com",
    siteName: "PolymaLabs",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <div className="site-shell">
          <Header />
          <main>{children}</main>
          <FloatingContactActions />
          <Footer />
        </div>
      </body>
    </html>
  );
}
