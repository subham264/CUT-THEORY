import { useEffect, useRef, useState } from "react";
import { Heart, ArrowUpRight } from "lucide-react";

const OBJECT_POSITION = {
  "form-coat": "50% 35%",
  "electric-dress": "50% 35%",
  "poplin-shirt": "50% 0%",
};

export default function ProductCard({ product, saved, onToggleSave, onView, onQuickPreview }) {
  const ref = useRef(null);
  const [arrived, setArrived] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setArrived(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className={`product-card ${arrived ? "piece-arrived" : "piece-pending"}`}
      data-product-id={product.id}
      style={{ "--scroll-lift": "8px" }}
    >
      <button className="product-image" aria-label={`View ${product.name}`} onClick={() => onView(product)}>
        <img
          alt={`Model wearing ${product.name}`}
          loading="lazy"
          src={product.modelImage ?? product.image}
          style={{ objectPosition: OBJECT_POSITION[product.slug] ?? "50% 50%" }}
          onError={(e) => {
            e.target.style.display = "none";
            e.target.parentElement.style.background = product.colorHex;
          }}
        />
        <span className="product-quick">
          VIEW PIECE <ArrowUpRight size={16} />
        </span>
      </button>

      <button
        className={`heart ${saved ? "saved" : ""}`}
        aria-pressed={saved}
        aria-label={`Save ${product.name}`}
        onClick={() => onToggleSave(product.id)}
      >
        <Heart size={19} fill={saved ? "currentColor" : "none"} />
      </button>

      <div className="product-meta">
        <div>
          <small>
            {product.department} / {product.category}
          </small>
          <h3>
            <button onClick={() => onView(product)}>{product.name}</button>
          </h3>
        </div>
        <strong>${product.price}</strong>
      </div>

      <button
        className="home-quick-preview"
        type="button"
        aria-label={`Quick preview: ${product.name}`}
        onClick={() => onQuickPreview(product)}
      >
        Quick preview <ArrowUpRight size={16} />
      </button>
    </article>
  );
}
