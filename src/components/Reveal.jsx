import { useEffect, useRef, useState } from "react";

// Mirrors the site's `.reveal` / `.reveal.visible` CSS transition (see src/styles/global.css):
// fades and slides an element up the first time it scrolls into view.
export default function Reveal({ as: Tag = "div", className = "", children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`reveal${visible ? " visible" : ""}${className ? " " + className : ""}`} {...rest}>
      {children}
    </Tag>
  );
}
