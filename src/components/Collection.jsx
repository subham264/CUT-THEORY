import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal.jsx";
import RevealLine from "./RevealLine.jsx";
import ProductCard from "./ProductCard.jsx";
import { PRODUCTS, HOME_FEATURED_IDS } from "../data/products.js";

const featured = HOME_FEATURED_IDS.map((id) => PRODUCTS.find((p) => p.id === id));

export default function Collection({ savedIds, onToggleSave, onOpenProduct }) {
  return (
    <section className="collection section-pad selected-pieces" id="collection">
      <Reveal className="collection-head">
        <div>
          <RevealLine as="p" className="eyebrow">
            THE FEELING EDIT
          </RevealLine>
          <RevealLine as="h1" x={-18}>
            SELECTED PIECES
            <span className="red-dot">.</span>
          </RevealLine>
        </div>
        <RevealLine as="p" delay={0.1}>
          Clothing collection / {featured.length} pieces
        </RevealLine>
      </Reveal>

      <section className="category-group">
        <div className="product-grid">
          {featured.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              saved={savedIds.has(product.id)}
              onToggleSave={onToggleSave}
              onView={onOpenProduct}
              onQuickPreview={onOpenProduct}
            />
          ))}
        </div>
      </section>

      <p className="collection-count" aria-live="polite">
        {featured.length} SIGNATURE PIECES
      </p>
      <Link className="outline-button shop-collection-link" to="/shop">
        SHOP THE FULL COLLECTION <ArrowUpRight size={17} />
      </Link>
    </section>
  );
}
