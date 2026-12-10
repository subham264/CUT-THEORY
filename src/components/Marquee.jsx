export default function Marquee({ paused, onTogglePaused }) {
  return (
    <div className="marquee" aria-label="Dress like you mean it. Own the feeling.">
      <button className="motion-toggle" aria-pressed={paused} onClick={onTogglePaused}>
        {paused ? "RESUME MOTION" : "PAUSE MOTION"}
      </button>
      <div aria-hidden="true" className="marquee-track">
        {Array.from({ length: 4 }).map((_, i) => (
          <span key={i}>
            DRESS LIKE YOU MEAN IT <b>✳</b> OWN THE FEELING <b>✳</b>{" "}
          </span>
        ))}
      </div>
    </div>
  );
}
