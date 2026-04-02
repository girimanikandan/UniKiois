import { useKiosk } from '../context/KioskContext';

export default function Cart() {
    const { cart, cartTotal, cartCount, updateQuantity, removeFromCart, mode } =
        useKiosk();

    const isSimple = mode === 'cognitive';

    if (cart.length === 0) {
        return (
            <div className="cart-empty">
                <style>{cartStyles}</style>
                <div className="empty-icon-wrap">
                    <span className="empty-icon">🛒</span>
                    <div className="empty-ring" />
                </div>
                <p className="empty-title">Your cart is empty</p>
                <p className="empty-sub">Add items from the menu to get started</p>
            </div>
        );
    }

    return (
        <div className={`cart-card ${isSimple ? 'cart-simple' : ''}`}>
            <style>{cartStyles}</style>

            {/* Header */}
            <div className="cart-header">
                <div className="cart-header-left">
                    <span className="cart-icon">🛒</span>
                    <h3 className="cart-title">Your Order</h3>
                </div>
                <div className="cart-badge">{cartCount} {cartCount === 1 ? 'item' : 'items'}</div>
            </div>

            {/* Items */}
            <div className="cart-items">
                {cart.map((item, index) => (
                    <div
                        key={item.id}
                        className="cart-item"
                        style={{ animationDelay: `${index * 60}ms` }}
                    >
                        {/* Thumbnail */}
                        <div className="cart-item-thumb">
                            {item.image ? (
                                <img src={item.image} alt={item.name} className="cart-item-img" />
                            ) : (
                                <span className="cart-item-emoji">{item.emoji}</span>
                            )}
                        </div>

                        {/* Name + price */}
                        <div className="cart-item-info">
                            <p className="cart-item-name">{item.name}</p>
                            <p className="cart-item-unit">₹{item.price} each</p>
                        </div>

                        {/* Qty controls */}
                        <div className="qty-control">
                            <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="qty-btn qty-btn-minus"
                                aria-label="Decrease quantity"
                            >
                                −
                            </button>
                            <span className="qty-num">{item.quantity}</span>
                            <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="qty-btn qty-btn-plus"
                                aria-label="Increase quantity"
                            >
                                +
                            </button>
                        </div>

                        {/* Line total */}
                        <span className="cart-item-total">₹{item.price * item.quantity}</span>

                        {/* Remove */}
                        <button
                            onClick={() => removeFromCart(item.id)}
                            className="cart-remove"
                            aria-label={`Remove ${item.name}`}
                        >
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                            </svg>
                        </button>
                    </div>
                ))}
            </div>

            {/* Total footer */}
            <div className="cart-footer">
                <div className="cart-footer-inner">
                    <div className="cart-total-label">
                        <span className="total-dot" />
                        Order Total
                    </div>
                    <span className="cart-total-amount">₹{cartTotal}</span>
                </div>
                <div className="cart-footer-hint">Taxes & charges included</div>
            </div>
        </div>
    );
}

const cartStyles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Mono:wght@500&display=swap');

  .cart-card, .cart-empty {
    font-family: 'DM Sans', sans-serif;
    border-radius: 20px;
    overflow: hidden;
    background: linear-gradient(145deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02));
    border: 1px solid rgba(255,255,255,0.10);
    box-shadow: 0 8px 32px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.08);
    backdrop-filter: blur(16px);
  }

  /* ── Empty state ── */
  .cart-empty {
    padding: 2.5rem 1.5rem;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
  }
  .empty-icon-wrap {
    position: relative;
    width: 72px;
    height: 72px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 0.5rem;
  }
  .empty-icon { font-size: 2.4rem; position: relative; z-index: 1; }
  .empty-ring {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 2px dashed rgba(255,255,255,0.15);
    animation: spin 12s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  .empty-title {
    margin: 0.25rem 0 0;
    font-size: 1rem;
    font-weight: 600;
    color: rgba(255,255,255,0.75);
  }
  .empty-sub {
    margin: 0;
    font-size: 0.8rem;
    color: rgba(255,255,255,0.38);
  }

  /* ── Header ── */
  .cart-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1rem 1.25rem;
    border-bottom: 1px solid rgba(255,255,255,0.07);
    background: linear-gradient(90deg, rgba(255,200,80,0.08), transparent);
  }
  .cart-header-left {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .cart-icon { font-size: 1.2rem; }
  .cart-title {
    margin: 0;
    font-size: 1rem;
    font-weight: 700;
    letter-spacing: -0.01em;
    color: rgba(255,255,255,0.92);
  }
  .cart-badge {
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    padding: 0.25rem 0.65rem;
    border-radius: 999px;
    background: rgba(255,200,80,0.18);
    color: #ffc850;
    border: 1px solid rgba(255,200,80,0.25);
  }

  /* ── Items list ── */
  .cart-items {
    max-height: 280px;
    overflow-y: auto;
    scrollbar-width: thin;
    scrollbar-color: rgba(255,255,255,0.1) transparent;
  }
  .cart-items::-webkit-scrollbar { width: 4px; }
  .cart-items::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 4px; }

  .cart-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem 1.25rem;
    border-bottom: 1px solid rgba(255,255,255,0.05);
    transition: background 0.15s;
    animation: slideIn 0.3s ease both;
  }
  @keyframes slideIn {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .cart-item:hover { background: rgba(255,255,255,0.04); }
  .cart-item:last-child { border-bottom: none; }

  .cart-item-thumb {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    overflow: hidden;
    background: rgba(255,255,255,0.06);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    border: 1px solid rgba(255,255,255,0.08);
  }
  .cart-item-img { width: 100%; height: 100%; object-fit: cover; }
  .cart-item-emoji { font-size: 1.5rem; }

  .cart-item-info { flex: 1; min-width: 0; }
  .cart-item-name {
    margin: 0;
    font-size: 0.875rem;
    font-weight: 600;
    color: rgba(255,255,255,0.88);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .cart-item-unit {
    margin: 0.1rem 0 0;
    font-size: 0.72rem;
    color: rgba(255,255,255,0.35);
  }

  /* ── Quantity control ── */
  .qty-control {
    display: flex;
    align-items: center;
    gap: 0;
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 10px;
    overflow: hidden;
    flex-shrink: 0;
  }
  .qty-btn {
    width: 28px;
    height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1rem;
    font-weight: 700;
    border: none;
    background: transparent;
    color: rgba(255,255,255,0.5);
    cursor: pointer;
    transition: background 0.15s, color 0.15s;
    line-height: 1;
  }
  .qty-btn:hover { color: #fff; }
  .qty-btn-minus:hover { background: rgba(239,68,68,0.25); }
  .qty-btn-plus:hover  { background: rgba(255,200,80,0.25); color: #ffc850; }
  .qty-num {
    min-width: 28px;
    text-align: center;
    font-family: 'DM Mono', monospace;
    font-size: 0.8rem;
    font-weight: 500;
    color: rgba(255,255,255,0.9);
    border-left: 1px solid rgba(255,255,255,0.08);
    border-right: 1px solid rgba(255,255,255,0.08);
    padding: 0 2px;
  }

  .cart-item-total {
    font-family: 'DM Mono', monospace;
    font-size: 0.85rem;
    font-weight: 500;
    color: #ffc850;
    min-width: 52px;
    text-align: right;
    flex-shrink: 0;
  }

  .cart-remove {
    width: 26px;
    height: 26px;
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    background: transparent;
    color: rgba(255,255,255,0.22);
    border-radius: 6px;
    cursor: pointer;
    transition: background 0.15s, color 0.15s;
    flex-shrink: 0;
  }
  .cart-remove:hover {
    background: rgba(239,68,68,0.18);
    color: #ef4444;
  }

  /* ── Footer ── */
  .cart-footer {
    padding: 1rem 1.25rem;
    border-top: 1px solid rgba(255,255,255,0.07);
    background: linear-gradient(180deg, rgba(255,200,80,0.04), rgba(255,200,80,0.08));
  }
  .cart-footer-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .cart-total-label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.875rem;
    font-weight: 600;
    color: rgba(255,255,255,0.6);
    letter-spacing: 0.01em;
  }
  .total-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #ffc850;
    box-shadow: 0 0 6px #ffc850;
  }
  .cart-total-amount {
    font-family: 'DM Mono', monospace;
    font-size: 1.6rem;
    font-weight: 500;
    color: #ffc850;
    letter-spacing: -0.02em;
    text-shadow: 0 0 24px rgba(255,200,80,0.3);
  }
  .cart-footer-hint {
    margin-top: 0.3rem;
    font-size: 0.68rem;
    color: rgba(255,255,255,0.25);
    letter-spacing: 0.02em;
  }

  /* ── Cognitive / simple mode overrides ── */
  .cart-simple .cart-item-thumb { width: 56px; height: 56px; border-radius: 14px; }
  .cart-simple .cart-item-emoji { font-size: 2rem; }
  .cart-simple .cart-item-name { font-size: 1.05rem; }
  .cart-simple .cart-item-unit { font-size: 0.8rem; }
  .cart-simple .qty-btn { width: 36px; height: 36px; font-size: 1.2rem; }
  .cart-simple .qty-num { min-width: 36px; font-size: 1rem; }
  .cart-simple .cart-item-total { font-size: 1.1rem; min-width: 64px; }
  .cart-simple .cart-total-amount { font-size: 2rem; }
  .cart-simple .cart-total-label { font-size: 1rem; }
`;