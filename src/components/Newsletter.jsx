import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal.jsx";
import RevealLine from "./RevealLine.jsx";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // Preview form only — emails are not sent or stored (matches the original site's note below).
    setSubmitted(true);
  }

  return (
    <section className="newsletter section-pad" id="newsletter">
      <Reveal>
        <RevealLine as="p" className="eyebrow">
          LET&apos;S KEEP IN TOUCH
        </RevealLine>
        <h2>
          <RevealLine as="span" className="home-reveal-line">
            GOOD THINGS
          </RevealLine>{" "}
          <RevealLine as="span" className="home-reveal-line" delay={0.08}>
            ARE <i>COMING.</i>
          </RevealLine>
        </h2>
      </Reveal>

      <form onSubmit={handleSubmit}>
        <label htmlFor="email">FIRST ACCESS, NEW DROPS &amp; OTHER GOOD THINGS.</label>
        <div className="email-line">
          <input
            id="email"
            placeholder="YOUR EMAIL ADDRESS"
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button aria-label="Subscribe" type="submit">
            <ArrowUpRight size={25} />
          </button>
        </div>
        <small>{submitted ? "THANKS — WE'LL BE IN TOUCH." : "PREVIEW FORM — EMAILS ARE NOT SENT OR STORED."}</small>
      </form>
    </section>
  );
}
