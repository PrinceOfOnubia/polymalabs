import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="brand" aria-label="PolymaLabs home">
      <span>POLYMA</span>
      <span>LABS</span>
      <span className="prompt-mark">&gt;_</span>
    </Link>
  );
}
