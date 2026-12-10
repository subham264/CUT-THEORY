import { ArrowUpRight } from "lucide-react";
import RevealLine from "./RevealLine.jsx";

export default function Manifesto() {
  return (
    <section className="intro section-pad" id="manifesto">
      <div className="section-index">01 / THE MANIFESTO</div>
      <div className="intro-main">
        <RevealLine as="p" className="eyebrow" x={120}>
          A DIFFERENT KIND OF FASHION LABEL
        </RevealLine>
        <h2>
          <RevealLine as="span" className="home-reveal-line">
            WE DON&apos;T FOLLOW
          </RevealLine>{" "}
          <RevealLine as="span" className="home-reveal-line" delay={0.1}>
            THE EXPECTED.
          </RevealLine>
        </h2>
        <div className="intro-lower">
          <RevealLine as="p" delay={0.15}>
            We make clothes for people who refuse to blend in. Pieces with presence. Attitude without apology. A
            wardrobe that feels entirely yours.
          </RevealLine>
          <button className="text-link">
            DISCOVER OUR STORY <ArrowUpRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
