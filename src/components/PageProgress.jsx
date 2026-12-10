import { useEffect, useRef } from "react";

// Thin red bar across the very top of the page that fills as you scroll down.
export default function PageProgress() {
  const ref = useRef(null);

  useEffect(() => {
    function onScroll() {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const progress = max > 0 ? doc.scrollTop / max : 0;
      if (ref.current) ref.current.style.transform = `scaleX(${progress})`;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return <div ref={ref} className="page-progress" aria-hidden="true" style={{ transformOrigin: "0% 50%" }} />;
}
