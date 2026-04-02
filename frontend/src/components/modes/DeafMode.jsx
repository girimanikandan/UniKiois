import { useState } from 'react';
import { useKiosk } from '../../context/KioskContext';
import { categories, categoryMeta } from '../../data/menuData';
import Cart from '../Cart';

const TEAL = '#0ff4c6';
const TEAL_DIM = 'rgba(15,244,198,0.15)';
const TEAL_BORDER = 'rgba(15,244,198,0.3)';

export default function DeafMode() {
    const { menuItems, addToCart, cart, cartTotal, goToPayment } = useKiosk();
    const [activeCategory, setActiveCategory] = useState('All');
    const [addedId, setAddedId] = useState(null);

    const filtered =
        activeCategory === 'All'
            ? menuItems
            : menuItems.filter((i) => i.category === activeCategory);

    const handleAdd = (item) => {
        addToCart(item);
        setAddedId(item.id);
        setTimeout(() => setAddedId(null), 900);
    };

    return (
        <div style={s.page}>

            {/* Ambient blobs */}
            <div style={s.blobTL} />
            <div style={s.blobBR} />

            <div style={s.wrap}>

                {/* ── Header Banner ── */}
                <div style={s.banner}>
                    <img
                        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=80"
                        alt=""
                        style={s.bannerImg}
                    />
                    <div style={s.bannerOverlay} />
                    <div style={s.bannerContent}>
                        <div style={s.bannerLeft}>
                            <div style={s.bannerIconWrap}>
                                <span style={s.bannerIcon}>🦻</span>
                            </div>
                            <div>
                                <h1 style={s.bannerTitle}>Visual‑Only Mode</h1>
                                <p style={s.bannerSub}>All information is visual — no audio required</p>
                            </div>
                        </div>
                        <div style={s.badgeRow}>
                            <div style={s.badge}>
                                <span style={s.badgeDotGreen} />
                                <span style={s.badgeTextGreen}>Sound Off</span>
                            </div>
                            <div style={s.badgeDivider} />
                            <div style={s.badge}>
                                <span style={{ ...s.badgeDotGreen, backgroundColor: TEAL, boxShadow: `0 0 6px ${TEAL}` }} />
                                <span style={{ ...s.badgeTextGreen, color: TEAL }}>Visual Alerts Active</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Category Tabs ── */}
                <div style={s.tabsScroll}>
                    <div style={s.tabsInner}>
                        {categories.map((cat) => {
                            const meta = categoryMeta[cat];
                            const isActive = activeCategory === cat;
                            return (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    style={{
                                        ...s.tab,
                                        ...(isActive ? s.tabActive : {}),
                                    }}
                                    onMouseEnter={e => {
                                        if (!isActive) {
                                            e.currentTarget.style.borderColor = TEAL_BORDER;
                                            e.currentTarget.style.color = TEAL;
                                        }
                                    }}
                                    onMouseLeave={e => {
                                        if (!isActive) {
                                            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                                            e.currentTarget.style.color = 'rgba(255,255,255,0.6)';
                                        }
                                    }}
                                >
                                    <span style={s.tabEmoji}>{meta?.emoji}</span>
                                    <span>{cat}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* ── Menu Grid ── */}
                <div style={s.grid}>
                    {filtered.map((item, idx) => {
                        const isAdded = addedId === item.id;
                        return (
                            <button
                                key={item.id}
                                onClick={() => handleAdd(item)}
                                style={{
                                    ...s.card,
                                    ...(isAdded ? s.cardAdded : {}),
                                    animationDelay: `${(idx % 8) * 50}ms`,
                                }}
                                onMouseEnter={e => {
                                    if (!isAdded) {
                                        e.currentTarget.style.borderColor = TEAL_BORDER;
                                        e.currentTarget.style.transform = 'translateY(-5px)';
                                        e.currentTarget.style.boxShadow = `0 16px 40px rgba(0,0,0,0.5), 0 0 0 1px ${TEAL_BORDER}`;
                                    }
                                }}
                                onMouseLeave={e => {
                                    if (!isAdded) {
                                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = s.card.boxShadow;
                                    }
                                }}
                            >
                                {/* Image */}
                                <div style={s.cardImgWrap}>
                                    <img src={item.image} alt={item.name} style={s.cardImg} />
                                    <div style={s.cardImgGradient} />

                                    {/* Price badge */}
                                    <div style={s.priceBadge}>₹{item.price}</div>

                                    {/* Added flash */}
                                    {isAdded && (
                                        <div style={s.addedOverlay}>
                                            <span style={s.addedEmoji}>✅</span>
                                            <span style={s.addedText}>Added!</span>
                                        </div>
                                    )}
                                </div>

                                {/* Info */}
                                <div style={s.cardBody}>
                                    <p style={s.cardName}>{item.name}</p>
                                    <p style={s.cardDesc}>{item.description}</p>
                                    <div style={{
                                        ...s.addBtn,
                                        ...(isAdded ? s.addBtnAdded : {}),
                                    }}>
                                        <span>{isAdded ? '✓ Added' : '+ Add to Order'}</span>
                                    </div>
                                </div>
                            </button>
                        );
                    })}
                </div>

                {/* ── Cart ── */}
                <div style={s.cartSection}>
                    <Cart />
                </div>

                {/* Bottom spacer for sticky bar */}
                <div style={{ height: cart.length > 0 ? '100px' : '24px' }} />
            </div>

            {/* ── Sticky Checkout Bar ── */}
            {cart.length > 0 && (
                <div style={s.stickyBar}>
                    <div style={s.stickyInner}>
                        <div style={s.stickyLeft}>
                            <p style={s.stickyLabel}>Order Total</p>
                            <p style={s.stickyTotal}>₹{cartTotal}</p>
                        </div>
                        <div style={s.stickyMid}>
                            <span style={s.cartCount}>{cart.length} item{cart.length !== 1 ? 's' : ''}</span>
                        </div>
                        <button
                            style={s.payBtn}
                            onClick={goToPayment}
                            onMouseEnter={e => {
                                e.currentTarget.style.transform = 'scale(1.04)';
                                e.currentTarget.style.boxShadow = `0 8px 30px rgba(15,244,198,0.45)`;
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.transform = 'scale(1)';
                                e.currentTarget.style.boxShadow = `0 4px 20px rgba(15,244,198,0.25)`;
                            }}
                        >
                            Confirm &amp; Pay →
                        </button>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes cardIn {
                    from { opacity: 0; transform: translateY(14px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                @keyframes flashPop {
                    0%   { transform: scale(0.6); opacity: 0; }
                    60%  { transform: scale(1.15); opacity: 1; }
                    100% { transform: scale(1); opacity: 1; }
                }
                @keyframes barSlideUp {
                    from { transform: translateY(100%); opacity: 0; }
                    to   { transform: translateY(0);    opacity: 1; }
                }
            `}</style>
        </div>
    );
}

const s = {
    page: {
        minHeight: '100vh',
        background: 'linear-gradient(160deg, #070d12 0%, #0a1118 60%, #06101a 100%)',
        fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
        position: 'relative',
        overflowX: 'hidden',
    },
    blobTL: {
        position: 'fixed', top: '-100px', left: '-80px',
        width: '380px', height: '380px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(15,244,198,0.1) 0%, transparent 70%)',
        pointerEvents: 'none',
    },
    blobBR: {
        position: 'fixed', bottom: '-80px', right: '-60px',
        width: '320px', height: '320px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
    },
    wrap: {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '24px 20px',
        position: 'relative',
        zIndex: 1,
    },

    // Banner
    banner: {
        position: 'relative',
        borderRadius: '24px',
        overflow: 'hidden',
        marginBottom: '24px',
        border: `1px solid ${TEAL_BORDER}`,
        boxShadow: `0 8px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)`,
        animation: 'cardIn 0.4s ease both',
    },
    bannerImg: {
        position: 'absolute', inset: 0,
        width: '100%', height: '100%',
        objectFit: 'cover', opacity: 0.2,
    },
    bannerOverlay: {
        position: 'absolute', inset: 0,
        background: 'linear-gradient(135deg, rgba(0,20,30,0.85) 0%, rgba(0,10,20,0.6) 100%)',
    },
    bannerContent: {
        position: 'relative', zIndex: 1,
        padding: '24px 28px',
        display: 'flex', flexWrap: 'wrap',
        alignItems: 'center', justifyContent: 'space-between', gap: '16px',
    },
    bannerLeft: {
        display: 'flex', alignItems: 'center', gap: '16px',
    },
    bannerIconWrap: {
        width: '60px', height: '60px', borderRadius: '16px',
        background: TEAL_DIM,
        border: `1px solid ${TEAL_BORDER}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: `0 0 20px rgba(15,244,198,0.15)`,
    },
    bannerIcon: { fontSize: '32px' },
    bannerTitle: {
        margin: 0, fontSize: '22px', fontWeight: 800,
        color: TEAL, letterSpacing: '-0.4px',
    },
    bannerSub: {
        margin: '3px 0 0', fontSize: '13px',
        color: 'rgba(255,255,255,0.45)',
    },
    badgeRow: {
        display: 'flex', alignItems: 'center', gap: '12px',
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '40px', padding: '8px 16px',
    },
    badge: { display: 'flex', alignItems: 'center', gap: '6px' },
    badgeDotGreen: {
        width: '8px', height: '8px', borderRadius: '50%',
        backgroundColor: '#4ade80',
        boxShadow: '0 0 6px #4ade80',
        display: 'inline-block',
        animation: 'none',
    },
    badgeTextGreen: { fontSize: '13px', fontWeight: 600, color: '#4ade80' },
    badgeDivider: {
        width: '1px', height: '16px',
        background: 'rgba(255,255,255,0.12)',
    },

    // Tabs
    tabsScroll: {
        overflowX: 'auto',
        marginBottom: '24px',
        paddingBottom: '4px',
        scrollbarWidth: 'none',
    },
    tabsInner: {
        display: 'flex', gap: '8px',
        width: 'max-content',
    },
    tab: {
        display: 'flex', alignItems: 'center', gap: '7px',
        padding: '9px 20px',
        borderRadius: '40px',
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.1)',
        color: 'rgba(255,255,255,0.6)',
        fontSize: '14px', fontWeight: 600,
        cursor: 'pointer', whiteSpace: 'nowrap',
        transition: 'all 0.18s ease',
    },
    tabActive: {
        background: TEAL_DIM,
        border: `1px solid ${TEAL}`,
        color: TEAL,
        boxShadow: `0 0 16px rgba(15,244,198,0.2)`,
    },
    tabEmoji: { fontSize: '16px' },

    // Grid
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '16px',
        marginBottom: '32px',
    },
    card: {
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: '20px', overflow: 'hidden',
        cursor: 'pointer', textAlign: 'left', padding: 0,
        transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
        boxShadow: '0 4px 20px rgba(0,0,0,0.35)',
        animation: 'cardIn 0.4s ease both',
        animationFillMode: 'forwards',
        opacity: 0,
    },
    cardAdded: {
        borderColor: '#4ade80',
        boxShadow: '0 8px 32px rgba(74,222,128,0.25)',
    },
    cardImgWrap: {
        position: 'relative', height: '150px', overflow: 'hidden',
    },
    cardImg: {
        width: '100%', height: '100%', objectFit: 'cover',
        transition: 'transform 0.4s ease',
    },
    cardImgGradient: {
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 55%)',
    },
    priceBadge: {
        position: 'absolute', bottom: '10px', left: '12px',
        fontSize: '18px', fontWeight: 800,
        color: '#fff',
        textShadow: '0 2px 8px rgba(0,0,0,0.8)',
    },
    addedOverlay: {
        position: 'absolute', inset: 0,
        background: 'rgba(74,222,128,0.35)',
        backdropFilter: 'blur(4px)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: '4px',
    },
    addedEmoji: {
        fontSize: '44px',
        animation: 'flashPop 0.4s ease both',
        display: 'block',
    },
    addedText: {
        color: '#fff', fontWeight: 800, fontSize: '14px',
        letterSpacing: '0.5px',
    },
    cardBody: { padding: '12px 14px 14px' },
    cardName: {
        margin: 0, fontSize: '15px', fontWeight: 700,
        color: '#fff', lineHeight: 1.3,
    },
    cardDesc: {
        margin: '4px 0 10px', fontSize: '12px',
        color: 'rgba(255,255,255,0.4)',
        overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
    },
    addBtn: {
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '7px 0',
        borderRadius: '10px',
        background: TEAL_DIM,
        border: `1px solid ${TEAL_BORDER}`,
        color: TEAL, fontSize: '13px', fontWeight: 700,
        transition: 'all 0.2s ease',
    },
    addBtnAdded: {
        background: 'rgba(74,222,128,0.12)',
        border: '1px solid rgba(74,222,128,0.4)',
        color: '#4ade80',
    },

    // Cart section
    cartSection: {
        background: 'rgba(255,255,255,0.03)',
        border: `1px solid ${TEAL_BORDER}`,
        borderRadius: '20px', padding: '4px',
    },

    // Sticky bar
    stickyBar: {
        position: 'fixed', bottom: 0, left: 0, right: 0,
        background: 'rgba(5,12,20,0.92)',
        backdropFilter: 'blur(20px)',
        borderTop: `1px solid ${TEAL_BORDER}`,
        zIndex: 40,
        animation: 'barSlideUp 0.3s ease both',
        boxShadow: `0 -4px 30px rgba(15,244,198,0.08)`,
    },
    stickyInner: {
        maxWidth: '1200px', margin: '0 auto',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', gap: '16px',
        padding: '16px 24px',
    },
    stickyLeft: {},
    stickyLabel: {
        margin: 0, fontSize: '11px', fontWeight: 600,
        color: 'rgba(255,255,255,0.35)',
        textTransform: 'uppercase', letterSpacing: '1px',
    },
    stickyTotal: {
        margin: '2px 0 0', fontSize: '26px', fontWeight: 900,
        color: TEAL,
    },
    stickyMid: {},
    cartCount: {
        fontSize: '13px', fontWeight: 600,
        color: 'rgba(255,255,255,0.4)',
        background: 'rgba(255,255,255,0.06)',
        padding: '6px 14px', borderRadius: '20px',
        border: '1px solid rgba(255,255,255,0.08)',
    },
    payBtn: {
        padding: '14px 32px',
        background: `linear-gradient(135deg, ${TEAL} 0%, #00c4a0 100%)`,
        border: 'none', borderRadius: '14px',
        color: '#060f14', fontSize: '16px', fontWeight: 800,
        cursor: 'pointer', letterSpacing: '-0.2px',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        boxShadow: `0 4px 20px rgba(15,244,198,0.25)`,
    },
};