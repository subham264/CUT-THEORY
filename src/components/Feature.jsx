import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal.jsx";
import RevealLine from "./RevealLine.jsx";

export default function Feature() {
  return (
    <section className="feature">
      <div className="feature-image">
        <img
          alt="Model in an electric blue gown seated on an ivory bench"
          loading="lazy"
          src="/images/blue-dress-seated.webp"
        />
      </div>
      <Reveal className="feature-content">
        <RevealLine as="p" className="eyebrow light">
          THE ART OF STANDING OUT
        </RevealLine>
        <h2>
          <RevealLine as="span" className="home-reveal-line">
            MAKE
          </RevealLine>{" "}
          <RevealLine as="span" className="home-reveal-line" delay={0.08}>
            AN <i>ENTRANCE.</i>
          </RevealLine>
        </h2>
        <button className="pill white">
          DISCOVER THE DRESS <ArrowUpRight size={17} />
        </button>
      </Reveal>
      <div className="feature-count">04 / 04</div>
    </section>
  );
}
