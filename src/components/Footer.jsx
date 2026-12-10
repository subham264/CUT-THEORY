import RevealLine from "./RevealLine.jsx";

export default function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <RevealLine as="h2">CUT THEORY</RevealLine>
        <RevealLine as="p" delay={0.1}>
          FEEL MORE. WEAR MORE.
        </RevealLine>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} CUT THEORY STUDIO</span>
        <div>
          <button>SHOP</button>
          <a href="/#manifesto">ABOUT</a>
          <a href="/#newsletter">CONTACT</a>
        </div>
        <button>CUSTOMER CARE</button>
        <button>PRIVACY</button>
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>BACK TO TOP ↑</button>
      </div>
      <p className="store-note">CONCEPT STORE / ORIGINAL AI FASHION IMAGERY / USD</p>
    </footer>
  );
}
