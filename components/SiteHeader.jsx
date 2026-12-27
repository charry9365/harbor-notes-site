import Link from "next/link";
import DarkModeToggle from "./DarkModeToggle";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/">
        Harbor Notes
      </Link>
      <nav>
        <a href="#features">Features</a>
        <a href="#pricing">Pricing</a>
        <a href="#faq">FAQ</a>
      </nav>
      <DarkModeToggle />
    </header>
  );
}
