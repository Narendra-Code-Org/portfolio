import { Link } from "react-router-dom";

const links: [string, string][] = [
  ["About", "/#about"],
  ["Projects", "/#projects"],
  ["Experience", "/#experience"],
  ["Skills", "/#skills"],
  ["Blog", "/blog"],
  ["Contact", "/#contact"],
];

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4" aria-label="Main">
        <Link to="/" className="font-display text-lg font-bold">NRM</Link>
        <ul className="flex gap-5 text-sm text-muted">
          {links.map(([label, to]) => (
            <li key={to} className={["About", "Skills", "Experience"].includes(label) ? "hidden md:block" : ""}>
              <Link to={to} className="hover:text-ink">{label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
