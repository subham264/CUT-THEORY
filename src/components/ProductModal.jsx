import { useEffect, useMemo, useState } from "react";
import { X, ZoomIn, ChevronLeft, ChevronRight, Check, Plus, Minus, ArrowUpRight } from "lucide-react";

function defaultSize(sizes) {
  return sizes.includes("M") ? "M" : sizes[Math.floor((sizes.length - 1) / 2)];
}

export default function ProductModal({ product, onClose, onAddToBag }) {
  const gallery = useMemo(
    () => product.gallery ?? [{ label: "Editorial", src: product.modelImage ?? product.image }],
    [product]
  );
  const [viewIndex, setViewIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [size, setSize] = useState(() => defaultSize(product.sizes));

  useEffect(() => {
    setViewIndex(0);
    setZoomed(false);
    setSize(defaultSize(product.sizes));
  }, [product]);

  const current = gallery[viewIndex];

  function next() {
    setZoomed(false);
    setViewIndex((i) => (i + 1) % gallery.length);
  }
  function prev() {
    setZoomed(false);
    setViewIndex((i) => (i - 1 + gallery.length) % gallery.length);
  }

  return (
    <section className="product-modal product-details-dialog" role="dialog" aria-modal="true" aria-labelledby="product-dialog-title">
      <button className="modal-close" aria-label="Close product details" onClick={onClose}>
        <X size={23} />
      </button>

      <div className="product-gallery" role="group" aria-label="Product image gallery">
        <div className={`modal-photo product-detail-photo ${zoomed ? "is-zoomed" : ""}`}>
          <button
            className="product-photo-zoom"
            aria-label="Zoom into product image"
            aria-pressed={zoomed}
            onClick={() => setZoomed((z) => !z)}
          >
            <img
              alt={`${product.name} — ${current.label} view`}
              src={current.src}
              onError={(e) => {
                e.target.style.display = "none";
                e.target.parentElement.style.background = product.colorHex;
              }}
            />
            <span className="zoom-label">
              <ZoomIn size={17} /> EXPLORE THE DETAILS
            </span>
          </button>
          <span className="gallery-status" aria-live="polite">
            {current.label} · {viewIndex + 1}/{gallery.length}
          </span>
          {gallery.length > 1 && (
            <>
              <button className="gallery-arrow gallery-prev" aria-label="Previous product view" onClick={prev}>
                <ChevronLeft size={24} />
              </button>
              <button className="gallery-arrow gallery-next" aria-label="Next product view" onClick={next}>
                <ChevronRight size={24} />
              </button>
            </>
          )}
        </div>

        {gallery.length > 1 && (
          <div className="gallery-thumbnails" aria-label="Choose product view">
            {gallery.map((view, i) => (
              <button
                key={view.label}
                aria-label={`Show ${view.label.toLowerCase()} view`}
                aria-pressed={i === viewIndex}
                onClick={() => {
                  setZoomed(false);
                  setViewIndex(i);
                }}
              >
                <img
                  alt=""
                  loading="lazy"
                  src={view.src}
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.parentElement.style.background = product.colorHex;
                  }}
                />
                <span>{view.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="modal-info product-info-panel">
        <small>{product.type}</small>
        <h2 id="product-dialog-title">{product.name}</h2>

        <div className="product-price-row">
          <p className="modal-price">${product.price}</p>
          <span>ILLUSTRATIVE PRICE / USD</span>
        </div>

        <p className="product-design-description">{product.description}</p>

        <div className="product-color-row">
          <span className="product-color-swatch" style={{ backgroundColor: product.colorHex }} />
          <span>{product.color}</span>
        </div>

        <fieldset className="product-size-fieldset">
          <legend>
            CHOOSE YOUR SIZE <span>{size}</span>
          </legend>
          <div className="sizes" style={{ gridTemplateColumns: `repeat(${product.sizes.length}, 1fr)` }}>
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                className={s === size ? "selected" : ""}
                aria-pressed={s === size}
                onClick={() => setSize(s)}
              >
                {s}
                {s === size && <Check size={10} />}
              </button>
            ))}
          </div>
        </fieldset>

        <details className="product-detail-section">
          <summary>
            <span>Size guide</span>
            <Plus size={16} className="detail-plus" />
            <Minus size={16} className="detail-minus" />
          </summary>
          <div className="detail-section-content">
            <p>Available sizes: {product.sizes.join(", ")}.</p>
            <p>
              For a fit check, measure your chest at the fullest point, waist at the natural waistline, and hips at
              the widest point. Keep the tape level and comfortably snug.
            </p>
            <p>Product measurements are pending. The available size labels are illustrative.</p>
          </div>
        </details>

        <button className="dark-button product-add-button" onClick={() => onAddToBag(product, size)}>
          ADD TO BAG — ${product.price}
          <ArrowUpRight size={20} />
        </button>

        <p className="product-concept-note">
          Original design concept with AI-generated imagery. Fit, materials and availability have not been verified.
        </p>

        <div className="product-details-list">
          <details className="product-detail-section">
            <summary>
              <span>01. DESIGN NOTES</span>
              <Plus size={16} className="detail-plus" />
              <Minus size={16} className="detail-minus" />
            </summary>
            <div className="detail-section-content">
              <p>{product.description}</p>
              <p>Images illustrate the design direction. Final garment specifications and care instructions will be provided before purchase.</p>
            </div>
          </details>
          <details className="product-detail-section">
            <summary>
              <span>02. SHIPPING &amp; RETURNS</span>
              <Plus size={16} className="detail-plus" />
              <Minus size={16} className="detail-minus" />
            </summary>
            <div className="detail-section-content">
              <p>This preview does not accept real orders or payments. Delivery destinations, charges and return terms will be confirmed when the store launches.</p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
