import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import RevealLine from "./RevealLine.jsx";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-image">
        <div className="campaign-frames" aria-hidden="true">
          <div
            className="campaign-still"
            style={{ backgroundImage: "url(/images/about-editorial-portrait.webp)" }}
          />
          <motion.div
            className="campaign-fade"
            style={{ backgroundImage: "url(/images/fashion-hero.webp)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, delay: 0.6 }}
          />
        </div>
      </div>

      <div className="hero-shade" />

      <div className="hero-top">
        <span>INDEPENDENT FASHION / EST. 2024</span>
        <span>ISSUE 01 — THE FEELING EDIT</span>
      </div>

      <div className="hero-copy">
        <RevealLine as="p" className="eyebrow light" y={0}>
          THE NEW COLLECTION IS HERE
        </RevealLine>

        <h1>
          <span className="hero-line-wrap">
            <RevealLine as="span" className="hero-line">
              WEAR YOUR
            </RevealLine>
          </span>
          <span className="hero-line-wrap">
            <RevealLine as="span" className="hero-line" delay={0.1}>
              <em>OWN</em> NARRATIVE<span className="asterisk">✳</span>
            </RevealLine>
          </span>
        </h1>

        <RevealLine as="div" className="hero-bottom" delay={0.2}>
          <p>
            Clothes for the wonderfully
            <br />
            unpredictable.
          </p>
          <a className="pill white" href="#collection">
            EXPLORE THE COLLECTION <ArrowUpRight size={17} />
          </a>
        </RevealLine>
      </div>

      <RevealLine as="a" href="#manifesto" className="hero-scroll" delay={0.3}>
        SCROLL TO EXPLORE <ArrowDown size={14} />
      </RevealLine>
    </section>
  );
}
