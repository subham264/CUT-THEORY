import { useState } from "react";
import { Link } from "react-router-dom";
import { X, ArrowUpRight } from "lucide-react";

const LINKS = [
  { href: "/women", label: "WOMEN" },
  { href: "/men", label: "MEN" },
];

const QUICK_LINKS = [
  { number: "01", label: "SHOP ALL", href: "/shop", internal: true },
  { number: "02", label: "THE MANIFESTO", href: "/#manifesto" },
  { number: "03", label: "OUR STORY", href: "/#story" },
  { number: "04", label: "GET IN TOUCH", href: "/#newsletter" },
];

export default function MenuOverlay({ open, onClose }) {
  const [query, setQuery] = useState("");

  return (
    <div
      className={`menu-overlay ${open ? "open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Navigation"
      aria-hidden={!open}
      inert={open ? undefined : true}
    >
      <div className="menu-bar">
        <span>CUT THEORY / NAVIGATION</span>
        <button onClick={onClose}>
          <X size={22} /> CLOSE
        </button>
      </div>

      <div className="menu-editorial" aria-hidden="true">
        <img alt="" src="/images/fashion-hero.webp" />
      </div>

      <input
        aria-label="Search the collection"
        className="menu-search"
        placeholder="SEARCH THE COLLECTION"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <div className="menu-links">
        {LINKS.map((link) => (
          <Link key={link.href} to={link.href} onClick={onClose}>
            {link.label} <ArrowUpRight size={24} />
          </Link>
        ))}
        {QUICK_LINKS.map((link) =>
          link.internal ? (
            <Link key={link.href} to={link.href} onClick={onClose}>
              <span>{link.number}</span> {link.label} <ArrowUpRight size={24} />
            </Link>
          ) : (
            <a key={link.href} href={link.href} onClick={onClose}>
              <span>{link.number}</span> {link.label} <ArrowUpRight size={24} />
            </a>
          )
        )}
      </div>

      <p>FOR THE FEELING. FOR THE FUTURE.</p>
    </div>
  );
}
