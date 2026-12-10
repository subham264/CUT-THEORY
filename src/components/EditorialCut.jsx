import RevealLine from "./RevealLine.jsx";

export default function EditorialCut() {
  return (
    <section className="editorial-cut" aria-label="CUT THEORY campaign editorial">
      <div className="editorial-copy">
        <RevealLine as="p" className="eyebrow">
          THE FEELING EDIT
        </RevealLine>
        <h2>
          <RevealLine>MAKE IT</RevealLine>
          <RevealLine delay={0.1}>YOURS.</RevealLine>
        </h2>
      </div>
      <div className="editorial-circle" aria-hidden="true">
        <img alt="" loading="lazy" src="/images/blue-dress-campaign.webp" />
      </div>
      <div className="editorial-inset" aria-hidden="true">
        <img alt="" loading="lazy" src="/images/models/poplin-shirt.webp" />
      </div>
    </section>
  );
}
