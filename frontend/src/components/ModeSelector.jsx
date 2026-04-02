import { useKiosk } from '../context/KioskContext';
import { modeInfo } from '../utils/modeDetector';

export default function ModeSelector() {
    const { setMode } = useKiosk();

    const modes = Object.entries(modeInfo);

    return (
        <div className="ms-root">
            <style>{styles}</style>

            {/* Ambient background blobs */}
            <div className="ms-blob ms-blob-1" />
            <div className="ms-blob ms-blob-2" />
            <div className="ms-blob ms-blob-3" />

            <div className="ms-wrap">

                {/* ── Welcome ── */}
                <div className="ms-hero">
                    <div className="ms-hero-icon-wrap">
                        <span className="ms-hero-ring ms-hero-ring-1" />
                        <span className="ms-hero-ring ms-hero-ring-2" />
                        <span className="ms-hero-emoji">♿</span>
                    </div>
                    <h2 className="ms-heading">Welcome to UniKiosk</h2>
                    <p className="ms-sub">
                        "Designed for All. Built for Each"
                    </p>
                </div>

                {/* ── Mode grid ── */}
                <div className="ms-grid">
                    {modes.map(([key, info], index) => (
                        <button
                            key={key}
                            onClick={() => setMode(key)}
                            className="ms-card"
                            style={{
                                '--card-color': info.color,
                                animationDelay: `${index * 80}ms`,
                            }}
                        >
                            {/* Card glow on hover */}
                            <span className="ms-card-glow" />

                            <div className="ms-card-top">
                                <span className="ms-card-icon-wrap">
                                    <span className="ms-card-icon">{info.icon}</span>
                                </span>
                                <span className="ms-card-arrow">→</span>
                            </div>

                            <p className="ms-card-title">{info.label}</p>
                            <p className="ms-card-desc">{info.description}</p>

                            {/* Bottom color bar */}
                            <span className="ms-card-bar" />
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');

  /* ── Root ── */
  .ms-root {
    position: relative;
    min-height: calc(100vh - 72px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem 1rem;
    overflow: hidden;
    font-family: 'DM Sans', sans-serif;
  }

  /* ── Ambient blobs ── */
  .ms-blob {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    pointer-events: none;
    z-index: 0;
  }
  .ms-blob-1 {
    width: 400px; height: 400px;
    top: -100px; left: -100px;
    background: radial-gradient(circle, rgba(99,102,241,0.18), transparent 70%);
    animation: blobFloat 12s ease-in-out infinite;
  }
  .ms-blob-2 {
    width: 350px; height: 350px;
    bottom: -80px; right: -80px;
    background: radial-gradient(circle, rgba(245,158,11,0.14), transparent 70%);
    animation: blobFloat 15s ease-in-out infinite reverse;
  }
  .ms-blob-3 {
    width: 250px; height: 250px;
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    background: radial-gradient(circle, rgba(139,92,246,0.08), transparent 70%);
    animation: blobFloat 9s ease-in-out infinite 2s;
  }
  @keyframes blobFloat {
    0%, 100% { transform: translate(0, 0) scale(1); }
    33%       { transform: translate(30px, -20px) scale(1.05); }
    66%       { transform: translate(-20px, 15px) scale(0.97); }
  }

  /* ── Content wrap ── */
  .ms-wrap {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 780px;
    display: flex;
    flex-direction: column;
    gap: 2.25rem;
    animation: wrapIn 0.5s ease both;
  }
  @keyframes wrapIn {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── Hero ── */
  .ms-hero { text-align: center; }

  .ms-hero-icon-wrap {
    position: relative;
    width: 88px;
    height: 88px;
    margin: 0 auto 1.25rem;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .ms-hero-ring {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 2px solid rgba(99,102,241,0.3);
    animation: ringPulse 3s ease-out infinite;
  }
  .ms-hero-ring-2 {
    inset: -12px;
    border-color: rgba(245,158,11,0.2);
    animation-delay: 1s;
  }
  @keyframes ringPulse {
    0%   { transform: scale(1);    opacity: 0.8; }
    100% { transform: scale(1.35); opacity: 0; }
  }
  .ms-hero-emoji {
    font-size: 3rem;
    position: relative;
    z-index: 1;
    filter: drop-shadow(0 0 16px rgba(99,102,241,0.4));
  }

  .ms-heading {
    margin: 0 0 0.6rem;
    font-size: clamp(1.6rem, 4vw, 2.4rem);
    font-weight: 800;
    letter-spacing: -0.03em;
    background: linear-gradient(120deg, #fff 40%, #a5b4fc 70%, #fbbf24);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .ms-sub {
    margin: 0 auto;
    max-width: 420px;
    font-size: 0.95rem;
    color: rgba(255,255,255,0.42);
    line-height: 1.65;
  }



  /* ── Mode grid ── */
  .ms-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 0.75rem;
  }
  @media (min-width: 520px) { .ms-grid { grid-template-columns: 1fr 1fr; } }
  @media (min-width: 860px) { .ms-grid { grid-template-columns: repeat(3, 1fr); } }

  .ms-card {
    position: relative;
    padding: 1.4rem 1.25rem 1.25rem;
    border-radius: 18px;
    border: 1px solid rgba(255,255,255,0.07);
    background: rgba(255,255,255,0.04);
    text-align: left;
    cursor: pointer;
    overflow: hidden;
    transition: transform 0.18s, border-color 0.18s, box-shadow 0.18s;
    animation: cardIn 0.4s ease both;
  }
  @keyframes cardIn {
    from { opacity: 0; transform: translateY(14px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .ms-card:hover {
    transform: translateY(-3px);
    border-color: color-mix(in srgb, var(--card-color) 45%, transparent);
    box-shadow:
      0 8px 28px rgba(0,0,0,0.2),
      0 0 0 1px color-mix(in srgb, var(--card-color) 20%, transparent);
  }
  .ms-card:active { transform: scale(0.97); }

  /* Hover glow */
  .ms-card-glow {
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at 30% 0%, color-mix(in srgb, var(--card-color) 14%, transparent), transparent 70%);
    opacity: 0;
    transition: opacity 0.25s;
    pointer-events: none;
  }
  .ms-card:hover .ms-card-glow { opacity: 1; }

  .ms-card-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    margin-bottom: 0.9rem;
  }
  .ms-card-icon-wrap {
    width: 48px;
    height: 48px;
    border-radius: 14px;
    background: color-mix(in srgb, var(--card-color) 16%, transparent);
    border: 1px solid color-mix(in srgb, var(--card-color) 25%, transparent);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    transition: transform 0.2s;
  }
  .ms-card:hover .ms-card-icon-wrap { transform: scale(1.1) rotate(-3deg); }

  .ms-card-arrow {
    font-size: 1rem;
    color: rgba(255,255,255,0.15);
    transition: color 0.2s, transform 0.2s;
    margin-top: 4px;
  }
  .ms-card:hover .ms-card-arrow {
    color: var(--card-color);
    transform: translate(3px, -2px);
  }

  .ms-card-title {
    margin: 0 0 0.4rem;
    font-size: 1rem;
    font-weight: 700;
    color: rgba(255,255,255,0.9);
    letter-spacing: -0.01em;
  }
  .ms-card-desc {
    margin: 0;
    font-size: 0.78rem;
    color: rgba(255,255,255,0.38);
    line-height: 1.55;
  }

  /* Bottom color bar */
  .ms-card-bar {
    display: block;
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, var(--card-color), transparent);
    opacity: 0;
    transition: opacity 0.2s;
  }
  .ms-card:hover .ms-card-bar { opacity: 1; }
`;