import { useEffect } from "react";
import Lenis from "lenis";

// Sets up Lenis smooth-scroll and drives it from requestAnimationFrame.
// Adds the "lenis" class to <html>, which src/styles/global.css already targets.
export default function useLenis() {
  useEffect(() => {
    const lenis = new Lenis();

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    const frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);
}
