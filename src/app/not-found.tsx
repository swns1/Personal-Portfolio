import Link from "next/link";

export default function NotFound() {
  return <section className="wrap missing"><p className="eyebrow">404</p>
    <h1>Page unavailable.</h1><Link href="/">Return to the portfolio</Link>
  </section>;
}
