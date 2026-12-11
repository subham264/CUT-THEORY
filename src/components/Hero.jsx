import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import RevealLine from "./RevealLine.jsx";

const TILE_COLS = 6;
const TILE_ROWS = 4;

function makeTiles() {
  const tiles = [];
  for (let row = 0; row < TILE_ROWS; row++) {
    for (let col = 0; col < TILE_COLS; col++) {
      const direction = (row + col) % 2 === 0 ? 1 : -1;
      const magnitude = 60 + Math.random() * 80;
      tiles.push({
        key: `${row}-${col}`,
        x: (col / (TILE_COLS - 1)) * 100 + "%",
        y: (row / (TILE_ROWS - 1)) * 100 + "%",
        delay: ((row * TILE_COLS + col) * 0.018 + Math.random() * 0.05).toFixed(3) + "s",
        offset: (direction * magnitude).toFixed(0) + "px",
      });
    }
  }
  return tiles;
}

export default function Hero({ ready = true }) {
  const [tiles] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? []
      : makeTiles()
  );
  const [showTiles, setShowTiles] = useState(false);

  // The tile layer must not be mounted until the loading screen has actually finished
  // revealing the hero — otherwise its CSS animation plays out (and finishes) while
  // still hidden behind it, and the user never sees the effect. The loading screen's
  // own exit transition is 0.8s (see LoadingScreen.jsx), so wait for that to clear.
  useEffect(() => {
    if (!ready || tiles.length === 0) return;
    const revealTimer = setTimeout(() => setShowTiles(true), 850);
    return () => clearTimeout(revealTimer);
  }, [ready, tiles.length]);

  useEffect(() => {
    if (!showTiles) return;
    const hideTimer = setTimeout(() => setShowTiles(false), 950);
    return () => clearTimeout(hideTimer);
  }, [showTiles]);

  return (
    <section className="hero">
      <div className="hero-image">
        <div className="campaign-frames" aria-hidden="true">
          <div
            className="campaign-still"
            style={{ backgroundImage: "url(/images/fashion-hero.webp)" }}
          />
          {showTiles && (
            <div className="campaign-slices">
              {tiles.map((tile) => (
                <span
                  key={tile.key}
                  style={{
                    "--prior-look": "url(/images/fashion-hero.webp)",
                    "--tile-x": tile.x,
                    "--tile-y": tile.y,
                    "--tile-delay": tile.delay,
                    "--tile-offset": tile.offset,
                  }}
                />
              ))}
            </div>
          )}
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
