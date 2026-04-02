import { useState } from 'react';
import { useKiosk } from '../context/KioskContext';
import { speak, triggerVibration } from '../utils/speech';

export default function EmergencyHelp() {
    const { mode, emergencyActive, setEmergency } = useKiosk();
    const [countdown, setCountdown] = useState(null);

    const handleEmergency = () => {
        setEmergency(true);
        triggerVibration([500, 200, 500, 200, 500]);

        if (mode === 'blind') {
            speak('Emergency help requested! An assistant is on their way. Please wait.');
        }

        let count = 10;
        setCountdown(count);
        const timer = setInterval(() => {
            count--;
            setCountdown(count);
            if (count <= 0) {
                clearInterval(timer);
                setCountdown(null);
                setEmergency(false);
                if (mode === 'blind') {
                    speak('An assistant has arrived to help you.');
                }
            }
        }, 1000);
    };

    const progress = countdown !== null ? ((10 - countdown) / 10) * 100 : 0;
    const circumference = 2 * Math.PI * 54;
    const dashOffset = circumference - (progress / 100) * circumference;

    return (
        <>
            <style>{styles}</style>

            {/* Fixed emergency button */}
            <button
                onClick={handleEmergency}
                className="em-fab"
                aria-label="Call for help"
            >
                <span className="em-fab-ring" />
                <span className="em-fab-icon">🆘</span>
                <span className="em-fab-label">Help</span>
            </button>

            {/* Emergency overlay */}
            {emergencyActive && (
                <div className="em-overlay">
                    <div className="em-backdrop" />

                    <div className="em-modal">
                        {/* Pulsing halo behind icon */}
                        <div className="em-halo-wrap">
                            <span className="em-halo em-halo-1" />
                            <span className="em-halo em-halo-2" />
                            <span className="em-halo em-halo-3" />
                            <span className="em-sos-icon">🆘</span>
                        </div>

                        <h2 className="em-heading">Help is on the way</h2>
                        <p className="em-sub">
                            An assistant has been notified and is coming to you.
                        </p>

                        {countdown !== null && (
                            <div className="em-timer-wrap">
                                {/* SVG ring timer */}
                                <svg className="em-ring-svg" viewBox="0 0 120 120">
                                    <circle
                                        cx="60" cy="60" r="54"
                                        fill="none"
                                        stroke="rgba(239,68,68,0.12)"
                                        strokeWidth="8"
                                    />
                                    <circle
                                        cx="60" cy="60" r="54"
                                        fill="none"
                                        stroke="#ef4444"
                                        strokeWidth="8"
                                        strokeLinecap="round"
                                        strokeDasharray={circumference}
                                        strokeDashoffset={dashOffset}
                                        transform="rotate(-90 60 60)"
                                        style={{ transition: 'stroke-dashoffset 1s linear' }}
                                    />
                                </svg>
                                <div className="em-countdown-inner">
                                    <span className="em-count-num">{countdown}</span>
                                    <span className="em-count-unit">sec</span>
                                </div>
                            </div>
                        )}

                        <p className="em-eta-label">Estimated arrival</p>

                        <div className="em-actions">
                            <button
                                onClick={() => setEmergency(false)}
                                className="em-cancel-btn"
                            >
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                    <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                                </svg>
                                Cancel Request
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=DM+Mono:wght@500&display=swap');

  /* ── FAB button ── */
  .em-fab {
    position: fixed;
    bottom: 1.5rem;
    left: 1.5rem;
    z-index: 50;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.25rem;
    border-radius: 999px;
    border: none;
    background: linear-gradient(135deg, #dc2626, #ef4444);
    color: #fff;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.875rem;
    font-weight: 700;
    letter-spacing: 0.01em;
    cursor: pointer;
    box-shadow: 0 4px 20px rgba(239,68,68,0.45), 0 2px 8px rgba(0,0,0,0.3);
    transition: transform 0.15s, box-shadow 0.15s;
    position: fixed;
    bottom: 1.5rem;
    left: 1.5rem;
    z-index: 50;
  }
  .em-fab:hover {
    transform: scale(1.06);
    box-shadow: 0 6px 28px rgba(239,68,68,0.6), 0 2px 10px rgba(0,0,0,0.3);
  }
  .em-fab:active { transform: scale(0.96); }

  /* Animated outer ring on FAB */
  .em-fab-ring {
    position: absolute;
    inset: -4px;
    border-radius: 999px;
    border: 2px solid rgba(239,68,68,0.4);
    animation: fabPulse 2.2s ease-out infinite;
    pointer-events: none;
  }
  @keyframes fabPulse {
    0%   { transform: scale(1);   opacity: 0.7; }
    70%  { transform: scale(1.22); opacity: 0; }
    100% { transform: scale(1.22); opacity: 0; }
  }
  .em-fab-icon { font-size: 1.1rem; }
  .em-fab-label { display: none; }
  @media (min-width: 640px) { .em-fab-label { display: inline; } }

  /* ── Overlay ── */
  .em-overlay {
    position: fixed;
    inset: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem;
    animation: overlayIn 0.25s ease both;
  }
  @keyframes overlayIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }

  .em-backdrop {
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at center, rgba(127,0,0,0.35) 0%, rgba(0,0,0,0.88) 100%);
    backdrop-filter: blur(6px);
  }

  /* ── Modal card ── */
  .em-modal {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 400px;
    background: linear-gradient(160deg, rgba(30,10,10,0.95), rgba(15,5,5,0.98));
    border: 1px solid rgba(239,68,68,0.3);
    border-radius: 28px;
    padding: 2.5rem 2rem 2rem;
    text-align: center;
    box-shadow:
      0 0 0 1px rgba(239,68,68,0.08),
      0 24px 64px rgba(0,0,0,0.6),
      0 0 80px rgba(239,68,68,0.12);
    font-family: 'DM Sans', sans-serif;
    animation: modalIn 0.3s cubic-bezier(0.34,1.56,0.64,1) both;
  }
  @keyframes modalIn {
    from { opacity: 0; transform: scale(0.88) translateY(16px); }
    to   { opacity: 1; transform: scale(1) translateY(0); }
  }

  /* ── Halo / icon ── */
  .em-halo-wrap {
    position: relative;
    width: 100px;
    height: 100px;
    margin: 0 auto 1.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .em-halo {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: rgba(239,68,68,0.15);
    animation: haloPulse 2.4s ease-out infinite;
  }
  .em-halo-2 { animation-delay: 0.8s;  background: rgba(239,68,68,0.1); }
  .em-halo-3 { animation-delay: 1.6s;  background: rgba(239,68,68,0.06); }
  @keyframes haloPulse {
    0%   { transform: scale(0.8);  opacity: 1; }
    100% { transform: scale(1.9);  opacity: 0; }
  }
  .em-sos-icon {
    font-size: 3rem;
    position: relative;
    z-index: 1;
    filter: drop-shadow(0 0 12px rgba(239,68,68,0.6));
  }

  /* ── Text ── */
  .em-heading {
    margin: 0 0 0.5rem;
    font-size: 1.6rem;
    font-weight: 800;
    color: #fff;
    letter-spacing: -0.02em;
  }
  .em-sub {
    margin: 0 0 1.75rem;
    font-size: 0.9rem;
    color: rgba(255,255,255,0.45);
    line-height: 1.5;
  }

  /* ── Ring timer ── */
  .em-timer-wrap {
    position: relative;
    width: 120px;
    height: 120px;
    margin: 0 auto 0.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .em-ring-svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
  .em-countdown-inner {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0;
    z-index: 1;
  }
  .em-count-num {
    font-family: 'DM Mono', monospace;
    font-size: 2.4rem;
    font-weight: 500;
    color: #ef4444;
    line-height: 1;
    text-shadow: 0 0 20px rgba(239,68,68,0.5);
  }
  .em-count-unit {
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: rgba(239,68,68,0.5);
    margin-top: 2px;
  }
  .em-eta-label {
    margin: 0.5rem 0 1.75rem;
    font-size: 0.72rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.25);
  }

  /* ── Cancel button ── */
  .em-actions { display: flex; justify-content: center; }
  .em-cancel-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.65rem 1.4rem;
    border-radius: 12px;
    border: 1px solid rgba(255,255,255,0.1);
    background: rgba(255,255,255,0.05);
    color: rgba(255,255,255,0.5);
    font-family: 'DM Sans', sans-serif;
    font-size: 0.82rem;
    font-weight: 600;
    cursor: pointer;
    transition: border-color 0.2s, background 0.2s, color 0.2s;
  }
  .em-cancel-btn:hover {
    border-color: rgba(239,68,68,0.4);
    background: rgba(239,68,68,0.08);
    color: #ef4444;
  }
`;