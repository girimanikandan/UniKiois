import { useState } from 'react';
import { useKiosk } from '../../context/KioskContext';
import { categories, categoryMeta } from '../../data/menuData';
import Cart from '../Cart';

const C = {
    orange: '#f97316',
    orangeGlow: 'rgba(249,115,22,0.2)',
    orangeBorder: 'rgba(249,115,22,0.35)',
    orangeDim: 'rgba(249,115,22,0.1)',
    surface: 'rgba(255,255,255,0.04)',
    border: 'rgba(255,255,255,0.08)',
    borderHover: 'rgba(249,115,22,0.4)',
    text: '#f1f5f9',
    textMuted: 'rgba(255,255,255,0.4)',
    textSub: 'rgba(255,255,255,0.6)',
    bg: 'linear-gradient(160deg, #0d0a07 0%, #130e08 55%, #0a0d10 100%)',
};

export default function NormalMode() {
    const { menuItems, addToCart, cart, cartTotal, goToPayment } = useKiosk();
    const [activeCategory, setActiveCategory] = useState('All');
    const [search, setSearch] = useState('');
    const [addedId, setAddedId] = useState(null);
    const [showCart, setShowCart] = useState(false);

    const filtered = menuItems.filter((item) => {
        const matchCat = activeCategory === 'All' || item.category === activeCategory;
        const matchSearch = !search || item.name.toLowerCase().includes(search.toLowerCase());
        return matchCat && matchSearch;
    });

    const handleAdd = (item) => {
        addToCart(item);
        setAddedId(item.id);
        setTimeout(() => setAddedId(null), 700);
    };

    return (
        <div style={s.page}>
            <div style={s.blobTR} />
            <div style={s.blobBL} />

            <div style={s.layout}>

                {/* ══ MAIN COLUMN ══ */}
                <div style={s.main}>

                    {/* Hero */}
                    <div style={s.hero}>
                        <img
                            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=80"
                            alt=""
                            style={s.heroImg}
                        />
                        <div style={s.heroOverlay} />
                        <div style={s.heroContent}>
                            <div>
                                <h2 style={s.heroTitle}>Order Your Favourites</h2>
                                <p style={s.heroSub}>Browse our full menu and customize your order</p>
                            </div>
                            <div style={s.heroBadges}>
                                {[['🌶️', 'Spicy'], ['⭐', 'Popular'], ['🔥', 'Hot Deals']].map(([e, l]) => (
                                    <div key={l} style={s.heroBadge}>
                                        <span>{e}</span>
                                        <span style={s.heroBadgeLabel}>{l}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Search */}
                    <div style={s.searchWrap}>
                        <span style={s.searchIcon}>🔍</span>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search menu items..."
                            style={s.searchInput}
                            onFocus={e => {
                                e.target.style.borderColor = C.orange;
                                e.target.style.boxShadow = `0 0 0 3px ${C.orangeDim}`;
                            }}
                            onBlur={e => {
                                e.target.style.borderColor = C.border;
                                e.target.style.boxShadow = 'none';
                            }}
                        />
                    </div>

                    {/* Category pills */}
                    <div style={s.tabsScroll}>
                        <div style={s.tabsRow}>
                            {categories.map((cat) => {
                                const meta = categoryMeta[cat];
                                const isActive = activeCategory === cat;
                                return (
                                    <button
                                        key={cat}
                                        onClick={() => setActiveCategory(cat)}
                                        style={{ ...s.tab, ...(isActive ? s.tabActive : {}) }}
                                        onMouseEnter={e => {
                                            if (!isActive) {
                                                e.currentTarget.style.borderColor = C.orangeBorder;
                                                e.currentTarget.style.color = C.orange;
                                            }
                                        }}
                                        onMouseLeave={e => {
                                            if (!isActive) {
                                                e.currentTarget.style.borderColor = C.border;
                                                e.currentTarget.style.color = C.textSub;
                                            }
                                        }}
                                    >
                                        <span>{meta?.emoji}</span>
                                        <span>{cat}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Results count */}
                    <div style={s.resultsRow}>
                        <span style={s.resultsCount}>
                            {filtered.length} item{filtered.length !== 1 ? 's' : ''}
                            {activeCategory !== 'All' && <span style={s.resultsIn}> in <strong style={{ color: C.orange }}>{activeCategory}</strong></span>}
                        </span>
                        {search && (
                            <button style={s.clearSearch} onClick={() => setSearch('')}>
                                Clear search ✕
                            </button>
                        )}
                    </div>

                    {/* Menu grid */}
                    <div style={s.grid}>
                        {filtered.map((item, idx) => {
                            const isAdded = addedId === item.id;
                            return (
                                <div
                                    key={item.id}
                                    style={{
                                        ...s.card,
                                        ...(isAdded ? s.cardAdded : {}),
                                        animationDelay: `${(idx % 8) * 45}ms`,
                                    }}
                                    onMouseEnter={e => {
                                        if (!isAdded) {
                                            e.currentTarget.style.borderColor = C.orangeBorder;
                                            e.currentTarget.style.transform = 'translateY(-4px)';
                                            e.currentTarget.style.boxShadow = `0 16px 40px rgba(0,0,0,0.5), 0 0 0 1px ${C.orangeBorder}`;
                                        }
                                    }}
                                    onMouseLeave={e => {
                                        if (!isAdded) {
                                            e.currentTarget.style.borderColor = C.border;
                                            e.currentTarget.style.transform = 'translateY(0)';
                                            e.currentTarget.style.boxShadow = s.card.boxShadow;
                                        }
                                    }}
                                >
                                    {/* Image */}
                                    <div style={s.cardImgWrap}>
                                        <img src={item.image} alt={item.name} style={s.cardImg} />
                                        <div style={s.cardImgGrad} />
                                        <div style={s.pricePill}>₹{item.price}</div>
                                        {isAdded && (
                                            <div style={s.addedOverlay}>
                                                <span style={s.addedEmoji}>✅</span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Info */}
                                    <div style={s.cardBody}>
                                        <p style={s.cardName}>{item.name}</p>
                                        <p style={s.cardDesc}>{item.description}</p>
                                        <button
                                            onClick={() => handleAdd(item)}
                                            style={{ ...s.addBtn, ...(isAdded ? s.addBtnAdded : {}) }}
                                            onMouseEnter={e => {
                                                if (!isAdded) e.currentTarget.style.background = C.orange;
                                            }}
                                            onMouseLeave={e => {
                                                if (!isAdded) e.currentTarget.style.background = C.orangeDim;
                                            }}
                                        >
                                            {isAdded ? '✓ Added!' : '+ Add to Cart'}
                                        </button>
                                    </div>
                                </div>
                            );
                        })}

                        {filtered.length === 0 && (
                            <div style={s.empty}>
                                <span style={{ fontSize: '40px' }}>🔍</span>
                                <p style={{ margin: '8px 0 0', color: C.textMuted }}>No items found</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* ══ SIDEBAR CART (desktop) ══ */}
                <div style={s.sidebar}>
                    <div style={s.sidebarSticky}>
                        <div style={s.sidebarHeader}>
                            <span style={s.sidebarTitle}>🛒 Your Cart</span>
                            {cart.length > 0 && (
                                <span style={s.cartBadge}>{cart.reduce((s, i) => s + i.quantity, 0)}</span>
                            )}
                        </div>
                        <Cart />
                        {cart.length > 0 && (
                            <button
                                style={s.payBtn}
                                onClick={goToPayment}
                                onMouseEnter={e => {
                                    e.currentTarget.style.transform = 'scale(1.03)';
                                    e.currentTarget.style.boxShadow = `0 10px 30px rgba(249,115,22,0.45)`;
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.transform = 'scale(1)';
                                    e.currentTarget.style.boxShadow = `0 4px 20px rgba(249,115,22,0.25)`;
                                }}
                            >
                                <span>Proceed to Pay</span>
                                <span style={s.payBtnTotal}>₹{cartTotal}</span>
                            </button>
                        )}
                        {cart.length === 0 && (
                            <div style={s.emptyCart}>
                                <span style={{ fontSize: '32px' }}>🛍️</span>
                                <p style={{ margin: '8px 0 0', fontSize: '13px', color: C.textMuted }}>Your cart is empty</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* ══ MOBILE CART ══ */}
            <div style={s.mobileCart}>
                {cart.length > 0 && !showCart && (
                    <button
                        style={s.mobileCartBtn}
                        onClick={() => setShowCart(true)}
                    >
                        <span>🛒 View Cart ({cart.reduce((s, i) => s + i.quantity, 0)})</span>
                        <span style={s.mobileCartTotal}>₹{cartTotal} →</span>
                    </button>
                )}
                {showCart && (
                    <div style={s.mobileCartPanel}>
                        <div style={s.mobileCartTop}>
                            <span style={{ fontWeight: 700, fontSize: '16px' }}>Your Cart</span>
                            <button style={s.closeBtn} onClick={() => setShowCart(false)}>✕</button>
                        </div>
                        <div style={{ overflowY: 'auto', maxHeight: '50vh' }}>
                            <Cart />
                        </div>
                        <button style={s.payBtn} onClick={goToPayment}>
                            <span>Pay Now</span>
                            <span style={s.payBtnTotal}>₹{cartTotal}</span>
                        </button>
                    </div>
                )}
            </div>

            <style>{`
                @keyframes cardIn {
                    from { opacity: 0; transform: translateY(12px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                @keyframes addedPop {
                    0%   { transform: scale(0.5); opacity: 0; }
                    60%  { transform: scale(1.2); }
                    100% { transform: scale(1); opacity: 1; }
                }
                @media (max-width: 1023px) {
                    .sidebar-desktop { display: none !important; }
                }
                @media (min-width: 1024px) {
                    .mobile-cart { display: none !important; }
                }
            `}</style>
        </div>
    );
}

const s = {
    page: {
        minHeight: '100vh',
        background: C.bg,
        fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
        position: 'relative',
        overflowX: 'hidden',
    },
    blobTR: {
        position: 'fixed', top: '-80px', right: '-60px',
        width: '340px', height: '340px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(249,115,22,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
    },
    blobBL: {
        position: 'fixed', bottom: '-60px', left: '-40px',
        width: '280px', height: '280px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(251,191,36,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
    },
    layout: {
        maxWidth: '1280px', margin: '0 auto',
        padding: '24px 20px 80px',
        display: 'flex', gap: '24px',
        alignItems: 'flex-start',
    },
    main: { flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: '20px' },

    // Hero
    hero: {
        position: 'relative', borderRadius: '22px',
        overflow: 'hidden', height: '150px',
        border: `1px solid ${C.orangeBorder}`,
        boxShadow: `0 8px 40px rgba(0,0,0,0.5)`,
        animation: 'cardIn 0.4s ease both',
    },
    heroImg: {
        position: 'absolute', inset: 0,
        width: '100%', height: '100%', objectFit: 'cover', opacity: 0.35,
    },
    heroOverlay: {
        position: 'absolute', inset: 0,
        background: 'linear-gradient(135deg, rgba(10,6,2,0.88) 0%, rgba(20,10,4,0.5) 100%)',
    },
    heroContent: {
        position: 'relative', zIndex: 1, height: '100%',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', padding: '0 28px',
        flexWrap: 'wrap', gap: '12px',
    },
    heroTitle: {
        margin: 0, fontSize: '22px', fontWeight: 900,
        background: `linear-gradient(135deg, #fff 0%, ${C.orange} 100%)`,
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        letterSpacing: '-0.5px',
    },
    heroSub: { margin: '4px 0 0', fontSize: '13px', color: C.textSub },
    heroBadges: { display: 'flex', gap: '8px' },
    heroBadge: {
        display: 'flex', alignItems: 'center', gap: '5px',
        background: 'rgba(255,255,255,0.06)',
        border: `1px solid ${C.border}`,
        borderRadius: '10px', padding: '6px 12px',
        fontSize: '13px', color: C.textSub,
    },
    heroBadgeLabel: { fontSize: '12px', fontWeight: 600 },

    // Search
    searchWrap: { position: 'relative' },
    searchIcon: {
        position: 'absolute', left: '14px', top: '50%',
        transform: 'translateY(-50%)', fontSize: '16px', pointerEvents: 'none',
    },
    searchInput: {
        width: '100%', boxSizing: 'border-box',
        background: C.surface,
        border: `1.5px solid ${C.border}`,
        borderRadius: '14px', padding: '12px 16px 12px 44px',
        color: C.text, fontSize: '15px',
        outline: 'none',
        transition: 'border-color 0.2s, box-shadow 0.2s',
    },

    // Tabs
    tabsScroll: { overflowX: 'auto', scrollbarWidth: 'none' },
    tabsRow: { display: 'flex', gap: '8px', width: 'max-content' },
    tab: {
        display: 'flex', alignItems: 'center', gap: '6px',
        padding: '8px 18px', borderRadius: '40px',
        background: C.surface,
        border: `1px solid ${C.border}`,
        color: C.textSub, fontSize: '14px', fontWeight: 600,
        cursor: 'pointer', whiteSpace: 'nowrap',
        transition: 'all 0.18s ease',
    },
    tabActive: {
        background: C.orangeDim,
        border: `1px solid ${C.orange}`,
        color: C.orange,
        boxShadow: `0 0 16px ${C.orangeGlow}`,
    },

    // Results row
    resultsRow: {
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '-8px',
    },
    resultsCount: { fontSize: '13px', color: C.textMuted },
    resultsIn: { color: C.textMuted },
    clearSearch: {
        fontSize: '12px', color: C.orange,
        background: 'none', border: 'none',
        cursor: 'pointer', padding: '4px 8px',
    },

    // Grid
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(185px, 1fr))',
        gap: '14px',
    },
    card: {
        background: C.surface,
        border: `1px solid ${C.border}`,
        borderRadius: '18px', overflow: 'hidden',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
        boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
        animation: 'cardIn 0.4s ease both',
        animationFillMode: 'forwards',
        opacity: 0,
    },
    cardAdded: {
        borderColor: '#4ade80',
        boxShadow: '0 6px 24px rgba(74,222,128,0.2)',
    },
    cardImgWrap: { position: 'relative', height: '140px', overflow: 'hidden' },
    cardImg: { width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' },
    cardImgGrad: {
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 55%)',
    },
    pricePill: {
        position: 'absolute', top: '10px', right: '10px',
        background: 'rgba(0,0,0,0.65)',
        backdropFilter: 'blur(6px)',
        border: `1px solid ${C.border}`,
        borderRadius: '8px', padding: '3px 9px',
        fontSize: '13px', fontWeight: 800, color: C.orange,
    },
    addedOverlay: {
        position: 'absolute', inset: 0,
        background: 'rgba(74,222,128,0.3)',
        backdropFilter: 'blur(3px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
    },
    addedEmoji: { fontSize: '44px', animation: 'addedPop 0.4s ease both', display: 'block' },
    cardBody: { padding: '11px 13px 13px' },
    cardName: { margin: 0, fontSize: '14px', fontWeight: 700, color: C.text, lineHeight: 1.3 },
    cardDesc: {
        margin: '3px 0 10px', fontSize: '11px',
        color: C.textMuted, overflow: 'hidden',
        textOverflow: 'ellipsis', whiteSpace: 'nowrap',
    },
    addBtn: {
        width: '100%', padding: '8px 0',
        background: C.orangeDim,
        border: `1px solid ${C.orangeBorder}`,
        borderRadius: '10px',
        color: C.orange, fontSize: '13px', fontWeight: 700,
        cursor: 'pointer', transition: 'background 0.2s, color 0.2s',
    },
    addBtnAdded: {
        background: 'rgba(74,222,128,0.1)',
        border: '1px solid rgba(74,222,128,0.3)',
        color: '#4ade80', cursor: 'default',
    },
    empty: {
        gridColumn: '1 / -1',
        background: C.surface, border: `1px solid ${C.border}`,
        borderRadius: '16px', padding: '48px',
        textAlign: 'center',
    },

    // Sidebar
    sidebar: {
        width: '300px', flexShrink: 0,
        display: 'none',
    },
    sidebarSticky: { position: 'sticky', top: '24px' },
    sidebarHeader: {
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '14px',
    },
    sidebarTitle: { fontSize: '16px', fontWeight: 800, color: C.text },
    cartBadge: {
        background: C.orange, color: '#fff',
        fontSize: '12px', fontWeight: 800,
        width: '22px', height: '22px', borderRadius: '50%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
    },
    payBtn: {
        width: '100%', marginTop: '14px',
        padding: '14px 20px',
        background: `linear-gradient(135deg, ${C.orange} 0%, #ea580c 100%)`,
        border: 'none', borderRadius: '14px',
        color: '#fff', fontSize: '15px', fontWeight: 800,
        cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        transition: 'transform 0.2s, box-shadow 0.2s',
        boxShadow: `0 4px 20px rgba(249,115,22,0.25)`,
    },
    payBtnTotal: {
        background: 'rgba(255,255,255,0.2)',
        borderRadius: '8px', padding: '3px 10px',
        fontSize: '14px',
    },
    emptyCart: {
        textAlign: 'center', padding: '32px 16px',
        background: C.surface,
        border: `1px solid ${C.border}`,
        borderRadius: '16px', marginTop: '12px',
    },

    // Mobile cart
    mobileCart: {
        position: 'fixed', bottom: '12px', left: '12px', right: '12px',
        zIndex: 40,
    },
    mobileCartBtn: {
        width: '100%', padding: '16px 20px',
        background: `linear-gradient(135deg, ${C.orange} 0%, #ea580c 100%)`,
        border: 'none', borderRadius: '16px',
        color: '#fff', fontSize: '15px', fontWeight: 800,
        cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        boxShadow: '0 6px 30px rgba(249,115,22,0.4)',
    },
    mobileCartTotal: {
        background: 'rgba(255,255,255,0.2)',
        borderRadius: '8px', padding: '3px 10px',
    },
    mobileCartPanel: {
        background: '#0f0a06',
        border: `1px solid ${C.orangeBorder}`,
        borderRadius: '20px', padding: '16px',
        display: 'flex', flexDirection: 'column', gap: '12px',
        boxShadow: '0 -8px 40px rgba(0,0,0,0.6)',
    },
    mobileCartTop: {
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    },
    closeBtn: {
        background: 'rgba(255,255,255,0.06)',
        border: `1px solid ${C.border}`,
        borderRadius: '8px', padding: '4px 10px',
        color: C.textMuted, cursor: 'pointer', fontSize: '16px',
    },
};