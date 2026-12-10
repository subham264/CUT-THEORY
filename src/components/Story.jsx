import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal.jsx";
import RevealLine from "./RevealLine.jsx";

export default function Story() {
  return (
    <section className="story" id="story">
      <div className="story-photo">
        <img alt="Editorial portrait in cobalt blue" loading="lazy" src="/images/about-editorial-portrait.webp" />
      </div>
      <div className="story-copy">
        <Reveal as="div" className="section-index">
          03 / WHO WE ARE
        </Reveal>
        <Reveal>
          <RevealLine as="p" className="eyebrow">
            WE DON&apos;T FOLLOW TRENDS
            <br />
            WE MAKE STATEMENTS
          </RevealLine>
          <h2>
            <RevealLine as="span" className="home-reveal-line">
              WHAT
            </RevealLine>{" "}
            <RevealLine as="span" className="home-reveal-line" delay={0.08}>
              MOVES
            </RevealLine>{" "}
            <RevealLine as="i" className="home-reveal-line" delay={0.16}>
              YOU?
            </RevealLine>
          </h2>
          <RevealLine as="p" className="story-description" delay={0.2}>
            We believe what you wear should say something before you do. CUT THEORY is a celebration of expression,
            imagination, and being impossible to ignore.
          </RevealLine>
          <button className="text-link">
            JOIN THE MOVEMENT <ArrowUpRight size={18} />
          </button>
        </Reveal>
        <span className="story-number">(UA) — 2024</span>
      </div>
    </section>
  );
}
