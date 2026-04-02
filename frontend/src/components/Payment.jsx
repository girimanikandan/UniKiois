import { useState, useEffect } from 'react';
import { useKiosk } from '../context/KioskContext';
import { speak, triggerVibration } from '../utils/speech';

const QR_SVG = `data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNjAiIGhlaWdodD0iMTYwIiB2aWV3Qm94PSIwIDAgMTYwIDE2MCI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIGZpbGw9IndoaXRlIi8+PHJlY3QgeD0iMTAiIHk9IjEwIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIGZpbGw9ImJsYWNrIi8+PHJlY3QgeD0iMTUiIHk9IjE1IiB3aWR0aD0iMzAiIGhlaWdodD0iMzAiIGZpbGw9IndoaXRlIi8+PHJlY3QgeD0iMjAiIHk9IjIwIiB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIGZpbGw9ImJsYWNrIi8+PHJlY3QgeD0iMTEwIiB5PSIxMCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBmaWxsPSJibGFjayIvPjxyZWN0IHg9IjExNSIgeT0iMTUiIHdpZHRoPSIzMCIgaGVpZ2h0PSIzMCIgZmlsbD0id2hpdGUiLz48cmVjdCB4PSIxMjAiIHk9IjIwIiB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIGZpbGw9ImJsYWNrIi8+PHJlY3QgeD0iMTAiIHk9IjExMCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBmaWxsPSJibGFjayIvPjxyZWN0IHg9IjE1IiB5PSIxMTUiIHdpZHRoPSIzMCIgaGVpZ2h0PSIzMCIgZmlsbD0id2hpdGUiLz48cmVjdCB4PSIyMCIgeT0iMTIwIiB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIGZpbGw9ImJsYWNrIi8+PHJlY3QgeD0iNjAiIHk9IjEwIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIGZpbGw9ImJsYWNrIi8+PHJlY3QgeD0iODAiIHk9IjEwIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIGZpbGw9ImJsYWNrIi8+PHJlY3QgeD0iNjAiIHk9IjMwIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIGZpbGw9ImJsYWNrIi8+PHJlY3QgeD0iOTAiIHk9IjMwIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIGZpbGw9ImJsYWNrIi8+PHJlY3QgeD0iNzAiIHk9IjUwIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIGZpbGw9ImJsYWNrIi8+PHJlY3QgeD0iNjAiIHk9IjcwIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIGZpbGw9ImJsYWNrIi8+PHJlY3QgeD0iODAiIHk9IjYwIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIGZpbGw9ImJsYWNrIi8+PHJlY3QgeD0iNjAiIHk9IjkwIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIGZpbGw9ImJsYWNrIi8+PHJlY3QgeD0iOTAiIHk9Ijg1IiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIGZpbGw9ImJsYWNrIi8+PHJlY3QgeD0iMTEwIiB5PSI2MCIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBmaWxsPSJibGFjayIvPjxyZWN0IHg9IjEzMCIgeT0iNzAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSIxMTAiIHk9Ijg1IiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIGZpbGw9ImJsYWNrIi8+PHJlY3QgeD0iMTMwIiB5PSIxMDAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iYmxhY2siLz48cmVjdCB4PSI3MCIgeT0iMTEwIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIGZpbGw9ImJsYWNrIi8+PHJlY3QgeD0iOTAiIHk9IjEyMCIgd2lkdGg9IjEyIiBoZWlnaHQ9IjEyIiBmaWxsPSJibGFjayIvPjxyZWN0IHg9IjEyMCIgeT0iMTIwIiB3aWR0aD0iMTIiIGhlaWdodD0iMTAiIGZpbGw9ImJsYWNrIi8+PC9zdmc+`;

const PAY_METHODS = [
    {
        id: 'UPI',
        icon: '📱',
        title: 'UPI Payment',
        sub: 'GPay · PhonePe · Paytm',
        color: '#7c3aed',
        showQR: true,
    },
    {
        id: 'Card',
        icon: '💳',
        title: 'Card Payment',
        sub: 'Debit · Credit · Contactless',
        color: '#0ea5e9',
    },
    {
        id: 'Aadhaar',
        icon: '🪪',
        title: 'Aadhaar Pay',
        sub: 'Biometric verification',
        color: '#f59e0b',
    },
];

export default function Payment() {
    const { cart, cartTotal, mode, completeOrder } = useKiosk();
    const [payMethod, setPayMethod] = useState(null);
    const [processing, setProcessing] = useState(false);
    const [success, setSuccess] = useState(false);
    const [orderId] = useState(() => Math.floor(1000 + Math.random() * 9000));

    const isBlind  = mode === 'blind';
    const isSimple = mode === 'cognitive';

    useEffect(() => {
        if (isBlind) speak(`Payment screen. Total is ${cartTotal} rupees. Choose UPI, Card, or Aadhaar.`);
    }, [isBlind, cartTotal]);

    const handlePay = async (method) => {
        setPayMethod(method);
        setProcessing(true);
        if (isBlind) speak(`Processing ${method} payment...`);

        try {
            await fetch('http://localhost:5000/api/pay', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ amount: cartTotal, method }),
            });
        } catch (e) {
            console.error('Payment API error', e);
        }

        setProcessing(false);
        setSuccess(true);
        triggerVibration([200, 100, 200, 100, 200]);
        if (isBlind) speak('Payment successful! Thank you. Have a great day!');
        setTimeout(() => completeOrder(), 2800);
    };

    /* ── Success screen ── */
    if (success) {
        return (
            <div className="pay-root">
                <style>{styles}</style>
                <div className="pay-blob pay-blob-green" />
                <div className="pay-success-wrap">
                    <div className="pay-success-icon-wrap">
                        <span className="pay-success-ring pay-success-ring-1" />
                        <span className="pay-success-ring pay-success-ring-2" />
                        <span className="pay-success-emoji">✅</span>
                    </div>

                    <h2 className={`pay-success-heading ${isSimple ? 'pay-success-heading--lg' : ''}`}>
                        Payment Successful
                    </h2>
                    <p className="pay-order-id">Order #{orderId}</p>

                    {/* Receipt */}
                    <div className="pay-receipt">
                        <div className="pay-receipt-header">Receipt</div>
                        {cart.map((item) => (
                            <div key={item.id} className="pay-receipt-row">
                                <span className="pay-receipt-name">
                                    {item.emoji} {item.name}
                                    <span className="pay-receipt-qty"> × {item.quantity}</span>
                                </span>
                                <span className="pay-receipt-price">₹{item.price * item.quantity}</span>
                            </div>
                        ))}
                        <div className="pay-receipt-total">
                            <span>Total Paid</span>
                            <span className="pay-receipt-total-amt">₹{cartTotal}</span>
                        </div>
                    </div>

                    <p className="pay-preparing">
                        <span className="pay-preparing-dot" />
                        Preparing your order…
                    </p>
                </div>
            </div>
        );
    }

    /* ── Payment screen ── */
    return (
        <div className="pay-root">
            <style>{styles}</style>
            <div className="pay-blob pay-blob-purple" />
            <div className="pay-blob pay-blob-amber" />

            <div className="pay-wrap">

                {/* ── Amount header ── */}
                <div className="pay-header">
                    <div className="pay-amount-chip">
                        <span className="pay-amount-label">Amount Due</span>
                        <span className={`pay-amount ${isSimple ? 'pay-amount--lg' : ''}`}>₹{cartTotal}</span>
                    </div>
                </div>

                {/* ── Order summary ── */}
                <div className="pay-summary">
                    <p className="pay-summary-title">Order Summary</p>
                    {cart.map((item) => (
                        <div key={item.id} className="pay-summary-row">
                            <span className="pay-summary-name">
                                {item.emoji} {item.name}
                                <span className="pay-summary-qty"> × {item.quantity}</span>
                            </span>
                            <span className="pay-summary-price">₹{item.price * item.quantity}</span>
                        </div>
                    ))}
                </div>

                {/* ── Processing state ── */}
                {processing ? (
                    <div className="pay-processing">
                        <div className="pay-processing-spinner" />
                        <p className="pay-processing-label">Processing {payMethod} payment…</p>
                        <div className="pay-progress-track">
                            <div className="pay-progress-bar" />
                        </div>
                    </div>
                ) : (
                    <>
                        <p className="pay-methods-title">Select Payment Method</p>

                        <div className="pay-methods">
                            {PAY_METHODS.map((m) => (
                                <div key={m.id}>
                                    <button
                                        onClick={() => handlePay(m.id)}
                                        className={`pay-method-btn ${isSimple ? 'pay-method-btn--lg' : ''}`}
                                        style={{ '--m-color': m.color }}
                                    >
                                        <span className="pay-method-glow" />
                                        <span className="pay-method-icon-wrap">
                                            <span className="pay-method-icon">{m.icon}</span>
                                        </span>
                                        <span className="pay-method-text">
                                            <span className="pay-method-title">{m.title}</span>
                                            <span className="pay-method-sub">{m.sub}</span>
                                        </span>
                                        <span className="pay-method-arrow">→</span>
                                    </button>

                                    {/* Inline QR for UPI */}
                                    {m.showQR && (
                                        <div className="pay-qr-wrap">
                                            <div className="pay-qr-box">
                                                <img src={QR_SVG} alt="UPI QR" className="pay-qr-img" />
                                            </div>
                                            <p className="pay-qr-hint">Or scan to pay via any UPI app</p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={() => window.history.back()}
                            className="pay-back-btn"
                        >
                            ← Back to Menu
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=DM+Mono:wght@500&display=swap');

  /* ── Root ── */
  .pay-root {
    position: relative;
    min-height: calc(100vh - 72px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem 1rem;
    overflow: hidden;
    font-family: 'DM Sans', sans-serif;
  }

  /* Blobs */
  .pay-blob {
    position: absolute;
    border-radius: 50%;
    filter: blur(90px);
    pointer-events: none;
    z-index: 0;
  }
  .pay-blob-purple {
    width: 380px; height: 380px;
    top: -80px; right: -80px;
    background: radial-gradient(circle, rgba(124,58,237,0.2), transparent 70%);
    animation: blobDrift 14s ease-in-out infinite;
  }
  .pay-blob-amber {
    width: 300px; height: 300px;
    bottom: -60px; left: -60px;
    background: radial-gradient(circle, rgba(245,158,11,0.15), transparent 70%);
    animation: blobDrift 10s ease-in-out infinite reverse 2s;
  }
  .pay-blob-green {
    width: 420px; height: 420px;
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    background: radial-gradient(circle, rgba(34,197,94,0.15), transparent 70%);
  }
  @keyframes blobDrift {
    0%, 100% { transform: translate(0,0); }
    50%       { transform: translate(25px, -20px); }
  }

  /* ── Content wrap ── */
  .pay-wrap {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 480px;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    animation: wrapIn 0.4s ease both;
  }
  @keyframes wrapIn {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── Amount header ── */
  .pay-header { display: flex; justify-content: center; }
  .pay-amount-chip {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.2rem;
    padding: 1.1rem 2.5rem;
    border-radius: 20px;
    background: linear-gradient(135deg, rgba(124,58,237,0.2), rgba(245,158,11,0.12));
    border: 1px solid rgba(255,255,255,0.1);
    box-shadow: 0 8px 32px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.07);
  }
  .pay-amount-label {
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.35);
  }
  .pay-amount {
    font-family: 'DM Mono', monospace;
    font-size: 2.4rem;
    font-weight: 500;
    color: #fff;
    letter-spacing: -0.02em;
    text-shadow: 0 0 32px rgba(167,139,250,0.4);
  }
  .pay-amount--lg { font-size: 3rem; }

  /* ── Summary ── */
  .pay-summary {
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 16px;
    padding: 1rem 1.1rem;
  }
  .pay-summary-title {
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.28);
    margin: 0 0 0.65rem;
  }
  .pay-summary-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.35rem 0;
    border-bottom: 1px solid rgba(255,255,255,0.05);
  }
  .pay-summary-row:last-child { border-bottom: none; }
  .pay-summary-name {
    font-size: 0.83rem;
    color: rgba(255,255,255,0.72);
  }
  .pay-summary-qty { color: rgba(255,255,255,0.3); font-size: 0.78rem; }
  .pay-summary-price {
    font-family: 'DM Mono', monospace;
    font-size: 0.83rem;
    color: rgba(255,255,255,0.6);
  }

  /* ── Methods title ── */
  .pay-methods-title {
    margin: 0.25rem 0 0;
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.28);
    text-align: center;
  }

  /* ── Method buttons ── */
  .pay-methods { display: flex; flex-direction: column; gap: 0.6rem; }

  .pay-method-btn {
    position: relative;
    width: 100%;
    display: flex;
    align-items: center;
    gap: 0.9rem;
    padding: 0.9rem 1rem;
    border-radius: 14px;
    border: 1px solid rgba(255,255,255,0.08);
    background: rgba(255,255,255,0.04);
    cursor: pointer;
    transition: transform 0.15s, border-color 0.2s, box-shadow 0.2s;
    overflow: hidden;
    text-align: left;
  }
  .pay-method-btn:hover {
    transform: translateY(-2px);
    border-color: color-mix(in srgb, var(--m-color) 45%, transparent);
    box-shadow: 0 6px 24px rgba(0,0,0,0.2),
                0 0 0 1px color-mix(in srgb, var(--m-color) 18%, transparent);
  }
  .pay-method-btn:active { transform: scale(0.98); }
  .pay-method-btn--lg { padding: 1.2rem 1rem; min-height: 88px; }

  .pay-method-glow {
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at 20% 50%, color-mix(in srgb, var(--m-color) 12%, transparent), transparent 65%);
    opacity: 0;
    transition: opacity 0.2s;
    pointer-events: none;
  }
  .pay-method-btn:hover .pay-method-glow { opacity: 1; }

  .pay-method-icon-wrap {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--m-color) 18%, transparent);
    border: 1px solid color-mix(in srgb, var(--m-color) 28%, transparent);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    font-size: 1.35rem;
    transition: transform 0.2s;
  }
  .pay-method-btn:hover .pay-method-icon-wrap { transform: scale(1.1) rotate(-4deg); }

  .pay-method-text {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
  }
  .pay-method-title {
    font-size: 0.93rem;
    font-weight: 700;
    color: rgba(255,255,255,0.9);
    font-family: 'DM Sans', sans-serif;
  }
  .pay-method-sub {
    font-size: 0.72rem;
    color: rgba(255,255,255,0.35);
    font-family: 'DM Sans', sans-serif;
  }
  .pay-method-arrow {
    font-size: 1rem;
    color: rgba(255,255,255,0.15);
    transition: color 0.2s, transform 0.2s;
    flex-shrink: 0;
  }
  .pay-method-btn:hover .pay-method-arrow {
    color: var(--m-color);
    transform: translateX(3px);
  }

  /* QR strip */
  .pay-qr-wrap {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    padding: 0.65rem 1rem;
    margin-top: 0.35rem;
    border-radius: 12px;
    border: 1px dashed rgba(124,58,237,0.25);
    background: rgba(124,58,237,0.05);
  }
  .pay-qr-box {
    width: 60px;
    height: 60px;
    border-radius: 8px;
    overflow: hidden;
    background: #fff;
    padding: 4px;
    flex-shrink: 0;
  }
  .pay-qr-img { width: 100%; height: 100%; object-fit: contain; display: block; }
  .pay-qr-hint {
    font-size: 0.72rem;
    color: rgba(167,139,250,0.7);
    line-height: 1.45;
    margin: 0;
  }

  /* ── Processing ── */
  .pay-processing {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    padding: 2rem 1.5rem;
    border-radius: 18px;
    border: 1px solid rgba(255,255,255,0.07);
    background: rgba(255,255,255,0.03);
    animation: fadeUp 0.3s ease both;
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .pay-processing-spinner {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 3px solid rgba(255,255,255,0.1);
    border-top-color: #a78bfa;
    animation: spin 0.75s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  .pay-processing-label {
    font-size: 0.9rem;
    font-weight: 600;
    color: rgba(255,255,255,0.6);
    margin: 0;
  }
  .pay-progress-track {
    width: 100%;
    height: 3px;
    border-radius: 999px;
    background: rgba(255,255,255,0.07);
    overflow: hidden;
  }
  .pay-progress-bar {
    height: 100%;
    border-radius: 999px;
    background: linear-gradient(90deg, #7c3aed, #f59e0b);
    animation: progressFill 2.2s ease-in-out forwards;
  }
  @keyframes progressFill {
    from { width: 0%; }
    to   { width: 100%; }
  }

  /* ── Back button ── */
  .pay-back-btn {
    width: 100%;
    padding: 0.75rem;
    border-radius: 12px;
    border: 1px solid rgba(255,255,255,0.07);
    background: transparent;
    color: rgba(255,255,255,0.35);
    font-family: 'DM Sans', sans-serif;
    font-size: 0.83rem;
    font-weight: 600;
    cursor: pointer;
    transition: border-color 0.2s, color 0.2s, background 0.2s;
  }
  .pay-back-btn:hover {
    border-color: rgba(255,255,255,0.15);
    color: rgba(255,255,255,0.65);
    background: rgba(255,255,255,0.04);
  }

  /* ══ Success screen ══ */
  .pay-success-wrap {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 420px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.6rem;
    text-align: center;
    animation: wrapIn 0.4s ease both;
  }

  .pay-success-icon-wrap {
    position: relative;
    width: 96px;
    height: 96px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 0.5rem;
  }
  .pay-success-ring {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 2px solid rgba(34,197,94,0.3);
    animation: successRing 2.5s ease-out infinite;
  }
  .pay-success-ring-2 {
    inset: -14px;
    border-color: rgba(34,197,94,0.15);
    animation-delay: 0.9s;
  }
  @keyframes successRing {
    0%   { transform: scale(1);    opacity: 0.8; }
    100% { transform: scale(1.45); opacity: 0; }
  }
  .pay-success-emoji {
    font-size: 3.5rem;
    filter: drop-shadow(0 0 18px rgba(34,197,94,0.5));
    animation: successPop 0.5s cubic-bezier(0.34,1.56,0.64,1) both;
  }
  @keyframes successPop {
    from { transform: scale(0.4); opacity: 0; }
    to   { transform: scale(1);   opacity: 1; }
  }

  .pay-success-heading {
    margin: 0.25rem 0 0;
    font-size: 1.75rem;
    font-weight: 800;
    letter-spacing: -0.03em;
    background: linear-gradient(120deg, #fff, #86efac);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .pay-success-heading--lg { font-size: 2.2rem; }

  .pay-order-id {
    margin: 0;
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.28);
  }

  /* Receipt */
  .pay-receipt {
    width: 100%;
    margin-top: 0.5rem;
    border-radius: 16px;
    border: 1px solid rgba(255,255,255,0.08);
    background: rgba(255,255,255,0.04);
    overflow: hidden;
  }
  .pay-receipt-header {
    padding: 0.55rem 1rem;
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.25);
    border-bottom: 1px solid rgba(255,255,255,0.06);
    text-align: left;
  }
  .pay-receipt-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.5rem 1rem;
    border-bottom: 1px solid rgba(255,255,255,0.05);
  }
  .pay-receipt-name {
    font-size: 0.82rem;
    color: rgba(255,255,255,0.65);
    text-align: left;
  }
  .pay-receipt-qty { color: rgba(255,255,255,0.28); }
  .pay-receipt-price {
    font-family: 'DM Mono', monospace;
    font-size: 0.82rem;
    color: rgba(255,255,255,0.5);
  }
  .pay-receipt-total {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.75rem 1rem;
    background: rgba(34,197,94,0.07);
    border-top: 1px solid rgba(34,197,94,0.15);
  }
  .pay-receipt-total span:first-child {
    font-size: 0.85rem;
    font-weight: 700;
    color: rgba(255,255,255,0.7);
  }
  .pay-receipt-total-amt {
    font-family: 'DM Mono', monospace;
    font-size: 1.25rem;
    font-weight: 500;
    color: #4ade80;
    text-shadow: 0 0 16px rgba(74,222,128,0.4);
  }

  /* Preparing indicator */
  .pay-preparing {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.78rem;
    color: rgba(255,255,255,0.3);
    margin-top: 0.25rem;
    animation: pulse 1.5s ease infinite;
  }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
  .pay-preparing-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: #4ade80;
    box-shadow: 0 0 6px #4ade80;
    flex-shrink: 0;
  }
`;