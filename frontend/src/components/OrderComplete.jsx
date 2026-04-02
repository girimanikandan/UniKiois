import { useEffect, useState, useRef } from 'react';
import { useKiosk } from '../context/KioskContext';
import { speak, triggerVibration } from '../utils/speech';

const TOTAL = 15;

export default function OrderComplete() {
    const { resetKiosk, mode } = useKiosk();
    const [countdown, setCountdown] = useState(TOTAL);
    const [orderNum] = useState(() => Math.floor(100 + Math.random() * 900));

    useEffect(() => {
        if (mode === 'blind') {
            speak(`Your order is being prepared! Thank you for visiting UniKiosk. The kiosk will reset in ${TOTAL} seconds.`);
        }
        triggerVibration([200, 100, 200]);

        const timer = setInterval(() => {
            setCountdown((c) => {
                if (c <= 1) { clearInterval(timer); resetKiosk(); return 0; }
                return c - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const progress = ((TOTAL - countdown) / TOTAL) * 100;
    const circumference = 2 * Math.PI * 42;
    const dashOffset = circumference - (progress / 100) * circumference;

    return (
        <div className="oc-root">
            <style>{styles}</style>

            {/* Confetti dots */}
            {[...Array(18)].map((_, i) => (
                <span key={i} className="oc-confetti" style={{
                    '--x': `${Math.random() * 100}%`,
                    '--delay': `${Math.random() * 1.2}s`,
                    '--dur': `${1.4 + Math.random() * 1.2}s`,
                    '--color': ['#a78bfa','#fbbf24','#34d399','#f472b6','#60a5fa'][i % 5],
                    '--size': `${6 + Math.random() * 7}px`,
                }} />
            ))}

            {/* Ambient glow */}
            <div className="oc-blob oc-blob-1" />
            <div className="oc-blob oc-blob-2" />

            <div className="oc-card">

                {/* ── Celebration icon ── */}
                <div className="oc-icon-wrap">
                    <span className="oc-ring oc-ring-1" />
                    <span className="oc-ring oc-ring-2" />
                    <span className="oc-emoji">🎉</span>
                </div>

                <h2 className="oc-heading">Thank You!</h2>
                <p className="oc-sub">
                    Your order is being prepared.<br />
                    Please wait for your number to be called.
                </p>

                {/* ── Order number ── */}
                <div className="oc-order-chip">
                    <span className="oc-order-label">Your Order Number</span>
                    <span className="oc-order-num">#{orderNum}</span>
                    <div className="oc-order-pulse" />
                </div>

                {/* ── Countdown ring ── */}
                <div className="oc-countdown-wrap">
                    <svg className="oc-ring-svg" viewBox="0 0 96 96">
                        <circle cx="48" cy="48" r="42"
                            fill="none"
                            stroke="rgba(255,255,255,0.06)"
                            strokeWidth="5"
                        />
                        <circle cx="48" cy="48" r="42"
                            fill="none"
                            stroke="url(#oc-grad)"
                            strokeWidth="5"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            strokeDashoffset={dashOffset}
                            transform="rotate(-90 48 48)"
                            style={{ transition: 'stroke-dashoffset 1s linear' }}
                        />
                        <defs>
                            <linearGradient id="oc-grad" x1="0" y1="0" x2="1" y2="1">
                                <stop offset="0%" stopColor="#a78bfa" />
                                <stop offset="100%" stopColor="#fbbf24" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <div className="oc-countdown-inner">
                        <span className="oc-count-num">{countdown}</span>
                        <span className="oc-count-label">sec</span>
                    </div>
                </div>
                <p className="oc-reset-hint">Resetting automatically</p>

                {/* ── CTA ── */}
                <button onClick={resetKiosk} className="oc-cta">
                    <span className="oc-cta-bg" />
                    <span className="oc-cta-text">Start New Order</span>
                    <span className="oc-cta-arrow">→</span>
                </button>
            </div>
        </div>
    );
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=DM+Mono:wght@500&display=swap');

  /* ── Root ── */
  .oc-root {
    position: relative;
    min-height: calc(100vh - 72px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem 1rem;
    overflow: hidden;
    font-family: 'DM Sans', sans-serif;
  }

  /* ── Confetti ── */
  .oc-confetti {
    position: absolute;
    top: -10px;
    left: var(--x);
    width: var(--size);
    height: var(--size);
    border-radius: 2px;
    background: var(--color);
    opacity: 0;
    animation: confettiFall var(--dur) ease-in var(--delay) both;
    pointer-events: none;
    z-index: 0;
  }
  @keyframes confettiFall {
    0%   { opacity: 1; transform: translateY(0) rotate(0deg) scale(1); }
    100% { opacity: 0; transform: translateY(100vh) rotate(720deg) scale(0.5); }
  }

  /* ── Ambient blobs ── */
  .oc-blob {
    position: absolute;
    border-radius: 50%;
    filter: blur(90px);
    pointer-events: none;
    z-index: 0;
  }
  .oc-blob-1 {
    width: 360px; height: 360px;
    top: -80px; left: -80px;
    background: radial-gradient(circle, rgba(167,139,250,0.2), transparent 70%);
    animation: blobDrift 13s ease-in-out infinite;
  }
  .oc-blob-2 {
    width: 300px; height: 300px;
    bottom: -60px; right: -60px;
    background: radial-gradient(circle, rgba(251,191,36,0.15), transparent 70%);
    animation: blobDrift 10s ease-in-out infinite reverse;
  }
  @keyframes blobDrift {
    0%,100% { transform: translate(0,0); }
    50%      { transform: translate(20px,-18px); }
  }

  /* ── Card ── */
  .oc-card {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 420px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    padding: 2.5rem 2rem 2rem;
    border-radius: 28px;
    background: linear-gradient(160deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02));
    border: 1px solid rgba(255,255,255,0.09);
    box-shadow: 0 24px 64px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.07);
    backdrop-filter: blur(16px);
    text-align: center;
    animation: cardIn 0.5s cubic-bezier(0.34,1.4,0.64,1) both;
  }
  @keyframes cardIn {
    from { opacity: 0; transform: scale(0.88) translateY(20px); }
    to   { opacity: 1; transform: scale(1) translateY(0); }
  }

  /* ── Icon ── */
  .oc-icon-wrap {
    position: relative;
    width: 90px;
    height: 90px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 0.25rem;
  }
  .oc-ring {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 2px solid rgba(167,139,250,0.3);
    animation: ringOut 2.8s ease-out infinite;
  }
  .oc-ring-2 {
    inset: -14px;
    border-color: rgba(251,191,36,0.2);
    animation-delay: 1s;
  }
  @keyframes ringOut {
    0%   { transform: scale(1);    opacity: 0.9; }
    100% { transform: scale(1.5);  opacity: 0; }
  }
  .oc-emoji {
    font-size: 3.2rem;
    position: relative;
    z-index: 1;
    filter: drop-shadow(0 0 18px rgba(167,139,250,0.5));
    animation: emojiPop 0.6s cubic-bezier(0.34,1.56,0.64,1) both 0.1s;
  }
  @keyframes emojiPop {
    from { transform: scale(0.3) rotate(-15deg); opacity: 0; }
    to   { transform: scale(1)   rotate(0deg);   opacity: 1; }
  }

  /* ── Text ── */
  .oc-heading {
    margin: 0;
    font-size: 2.2rem;
    font-weight: 800;
    letter-spacing: -0.03em;
    background: linear-gradient(120deg, #fff 35%, #c4b5fd 65%, #fbbf24);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .oc-sub {
    margin: 0;
    font-size: 0.9rem;
    color: rgba(255,255,255,0.42);
    line-height: 1.65;
  }

  /* ── Order chip ── */
  .oc-order-chip {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.2rem;
    padding: 1rem 2.5rem;
    border-radius: 18px;
    border: 1px solid rgba(167,139,250,0.25);
    background: rgba(167,139,250,0.08);
    overflow: hidden;
    width: 100%;
  }
  .oc-order-label {
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: rgba(196,181,253,0.55);
  }
  .oc-order-num {
    font-family: 'DM Mono', monospace;
    font-size: 3rem;
    font-weight: 500;
    color: #c4b5fd;
    letter-spacing: -0.02em;
    text-shadow: 0 0 32px rgba(167,139,250,0.45);
    line-height: 1;
  }
  /* Shimmer sweep */
  .oc-order-pulse {
    position: absolute;
    inset: 0;
    background: linear-gradient(100deg, transparent 30%, rgba(167,139,250,0.1) 50%, transparent 70%);
    background-size: 200% 100%;
    animation: shimmer 2.5s linear infinite;
  }
  @keyframes shimmer {
    from { background-position: 200% 0; }
    to   { background-position: -200% 0; }
  }

  /* ── Countdown ring ── */
  .oc-countdown-wrap {
    position: relative;
    width: 96px;
    height: 96px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 0.25rem;
  }
  .oc-ring-svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
  .oc-countdown-inner {
    display: flex;
    flex-direction: column;
    align-items: center;
    z-index: 1;
  }
  .oc-count-num {
    font-family: 'DM Mono', monospace;
    font-size: 2rem;
    font-weight: 500;
    color: #fff;
    line-height: 1;
  }
  .oc-count-label {
    font-size: 0.6rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.3);
    margin-top: 2px;
  }
  .oc-reset-hint {
    margin: 0;
    font-size: 0.68rem;
    letter-spacing: 0.05em;
    color: rgba(255,255,255,0.22);
    text-transform: uppercase;
    font-weight: 600;
  }

  /* ── CTA button ── */
  .oc-cta {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.85rem 1.8rem;
    border-radius: 14px;
    border: 1px solid rgba(255,255,255,0.12);
    background: linear-gradient(135deg, rgba(167,139,250,0.25), rgba(251,191,36,0.15));
    color: #fff;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.95rem;
    font-weight: 700;
    cursor: pointer;
    overflow: hidden;
    transition: transform 0.15s, box-shadow 0.15s;
    box-shadow: 0 4px 20px rgba(167,139,250,0.2);
    margin-top: 0.25rem;
  }
  .oc-cta:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 30px rgba(167,139,250,0.35);
  }
  .oc-cta:active { transform: scale(0.97); }
  .oc-cta-bg {
    position: absolute;
    inset: 0;
    background: linear-gradient(100deg, transparent 30%, rgba(255,255,255,0.07) 50%, transparent 70%);
    background-size: 200% 100%;
    animation: shimmer 2s linear infinite;
  }
  .oc-cta-text { position: relative; z-index: 1; }
  .oc-cta-arrow {
    position: relative;
    z-index: 1;
    transition: transform 0.2s;
    opacity: 0.7;
  }
  .oc-cta:hover .oc-cta-arrow { transform: translateX(3px); opacity: 1; }
`;