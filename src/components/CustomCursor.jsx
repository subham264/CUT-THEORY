import { useEffect, useRef, useState } from "react";

// Small red dot that follows the pointer; grows into a "VIEW ↗" badge over product images.
export default function CustomCursor() {
  const ref = useRef(null);
  const [isProduct, setIsProduct] = useState(false);

  useEffect(() => {
    function onMove(e) {
      const node = ref.current;
      if (!node) return;
      node.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      node.style.opacity = "1";
      setIsProduct(Boolean(e.target.closest?.(".product-image, .editorial-circle, .feature-image")));
    }
    function onLeave() {
      if (ref.current) ref.current.style.opacity = "0";
    }
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return <div ref={ref} className={`custom-cursor ${isProduct ? "is-product" : ""}`} aria-hidden="true" style={{ opacity: 0 }} />;
}
