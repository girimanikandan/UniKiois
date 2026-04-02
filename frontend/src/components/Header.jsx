import { useKiosk } from '../context/KioskContext';
import { modeInfo } from '../utils/modeDetector';

export default function Header() {
    const { mode, cartCount, phase, toggleAnalytics, resetKiosk } = useKiosk();

    return (
        <>
            <style>{styles}</style>
            <header className="hdr-root">
                <div className="hdr-inner">

                    {/* Logo */}
                    <div className="hdr-logo">
                        <div className="hdr-logo-icon">
                            <span className="hdr-logo-emoji">♿</span>
                            <span className="hdr-logo-glow" />
                        </div>
                        <div className="hdr-logo-text">
                            <h1 className="hdr-brand">UniKiosk</h1>
                            <p className="hdr-tagline">AI‑Powered Inclusive Ordering</p>
                        </div>
                    </div>

                    {/* Mode Badge */}
                    {mode && (
                        <div
                            className="hdr-mode-badge"
                            style={{
                                '--badge-color': modeInfo[mode].color,
                            }}
                        >
                            <span className="hdr-mode-dot" />
                            <span className="hdr-mode-icon">{modeInfo[mode].icon}</span>
                            <span className="hdr-mode-label">{modeInfo[mode].label}</span>
                        </div>
                    )}

                    {/* Actions */}
                    <div className="hdr-actions">
                        {mode && phase === 'ordering' && (
                            <button
                                className="hdr-btn hdr-cart-btn"
                                aria-label={`Cart: ${cartCount} items`}
                            >
                                <span className="hdr-btn-icon">🛒</span>
                                {cartCount > 0 && (
                                    <span className="hdr-cart-badge">{cartCount}</span>
                                )}
                            </button>
                        )}

                        <button
                            onClick={toggleAnalytics}
                            className="hdr-btn"
                            aria-label="Analytics"
                            title="Analytics"
                        >
                            <span className="hdr-btn-icon">📊</span>
                        </button>

                        {mode && (
                            <button
                                onClick={resetKiosk}
                                className="hdr-btn hdr-reset-btn"
                                aria-label="Reset kiosk"
                                title="Reset kiosk"
                            >
                                <span className="hdr-btn-icon">↺</span>
                            </button>
                        )}
                    </div>
                </div>

                {/* Gradient line at bottom */}
                <div className="hdr-line" />
            </header>
        </>
    );
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&display=swap');

  .hdr-root {
    position: sticky;
    top: 0;
    z-index: 50;
    background: rgba(10, 10, 14, 0.82);
    backdrop-filter: blur(20px) saturate(1.4);
    -webkit-backdrop-filter: blur(20px) saturate(1.4);
    border-bottom: 1px solid rgba(255,255,255,0.07);
    font-family: 'DM Sans', sans-serif;
  }

  .hdr-inner {
    max-width: 80rem;
    margin: 0 auto;
    padding: 0.6rem 1.25rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }

  /* ── Logo ── */
  .hdr-logo {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex-shrink: 0;
  }

  .hdr-logo-icon {
    position: relative;
    width: 40px;
    height: 40px;
    border-radius: 12px;
    background: linear-gradient(135deg, #6366f1, #f59e0b);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    box-shadow: 0 4px 16px rgba(99,102,241,0.35);
    flex-shrink: 0;
  }
  .hdr-logo-emoji { position: relative; z-index: 1; }
  .hdr-logo-glow {
    position: absolute;
    inset: -2px;
    border-radius: 14px;
    background: linear-gradient(135deg, #6366f1, #f59e0b);
    opacity: 0.35;
    filter: blur(6px);
    z-index: 0;
  }

  .hdr-logo-text { line-height: 1; }
  .hdr-brand {
    margin: 0;
    font-size: 1.05rem;
    font-weight: 800;
    letter-spacing: -0.03em;
    background: linear-gradient(90deg, #fff 30%, #a5b4fc);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .hdr-tagline {
    margin: 0.15rem 0 0;
    font-size: 0.65rem;
    font-weight: 500;
    letter-spacing: 0.02em;
    color: rgba(255,255,255,0.32);
    white-space: nowrap;
  }

  /* ── Mode badge ── */
  .hdr-mode-badge {
    display: none;
    align-items: center;
    gap: 0.45rem;
    padding: 0.35rem 0.9rem 0.35rem 0.6rem;
    border-radius: 999px;
    background: color-mix(in srgb, var(--badge-color) 12%, transparent);
    border: 1px solid color-mix(in srgb, var(--badge-color) 35%, transparent);
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--badge-color);
    letter-spacing: 0.01em;
    animation: badgeIn 0.3s ease both;
  }
  @media (min-width: 540px) { .hdr-mode-badge { display: flex; } }
  @keyframes badgeIn {
    from { opacity: 0; transform: scale(0.88); }
    to   { opacity: 1; transform: scale(1); }
  }

  .hdr-mode-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--badge-color);
    box-shadow: 0 0 6px var(--badge-color);
    animation: dotPulse 2s ease infinite;
    flex-shrink: 0;
  }
  @keyframes dotPulse {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0.4; }
  }
  .hdr-mode-icon { font-size: 0.9rem; }
  .hdr-mode-label { white-space: nowrap; }

  /* ── Action buttons ── */
  .hdr-actions {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    flex-shrink: 0;
  }

  .hdr-btn {
    position: relative;
    width: 38px;
    height: 38px;
    border-radius: 11px;
    border: 1px solid rgba(255,255,255,0.09);
    background: rgba(255,255,255,0.05);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: background 0.15s, border-color 0.15s, transform 0.12s, box-shadow 0.15s;
  }
  .hdr-btn:hover {
    background: rgba(255,255,255,0.1);
    border-color: rgba(255,255,255,0.18);
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.25);
  }
  .hdr-btn:active { transform: scale(0.93); }

  .hdr-btn-icon { font-size: 1rem; line-height: 1; }

  /* Cart-specific */
  .hdr-cart-btn:hover {
    border-color: rgba(245,158,11,0.4);
    box-shadow: 0 4px 16px rgba(245,158,11,0.15);
  }
  .hdr-cart-badge {
    position: absolute;
    top: -5px;
    right: -5px;
    min-width: 18px;
    height: 18px;
    padding: 0 4px;
    border-radius: 999px;
    background: #f59e0b;
    color: #000;
    font-size: 0.6rem;
    font-weight: 800;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px solid rgba(10,10,14,0.9);
    animation: badgePop 0.25s cubic-bezier(0.34,1.56,0.64,1) both;
  }
  @keyframes badgePop {
    from { transform: scale(0); }
    to   { transform: scale(1); }
  }

  /* Reset button */
  .hdr-reset-btn .hdr-btn-icon {
    font-size: 1.1rem;
    font-family: sans-serif;
    color: rgba(255,255,255,0.55);
    transition: color 0.15s;
  }
  .hdr-reset-btn:hover .hdr-btn-icon { color: #ef4444; }
  .hdr-reset-btn:hover {
    border-color: rgba(239,68,68,0.35);
    box-shadow: 0 4px 16px rgba(239,68,68,0.12);
  }

  /* Bottom gradient rule */
  .hdr-line {
    height: 1px;
    background: linear-gradient(90deg,
      transparent,
      rgba(99,102,241,0.4) 20%,
      rgba(245,158,11,0.3) 60%,
      transparent
    );
  }
`;