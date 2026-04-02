import { useState } from 'react';
import { useKiosk } from '../../context/KioskContext';
import { categoryMeta } from '../../data/menuData';
import Cart from '../Cart';

const PINK = '#ec4899';
const PINK_LIGHT = '#fce7f3';
const PINK_DARK = '#be185d';

export default function CognitiveMode() {
    const { menuItems, addToCart, cart, cartTotal, goToPayment } = useKiosk();
    const [step, setStep] = useState(0);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [addedFeedback, setAddedFeedback] = useState('');
    const [lastAdded, setLastAdded] = useState(null);

    const categoryList = [...new Set(menuItems.map((i) => i.category))];

    const filteredItems = selectedCategory
        ? menuItems.filter((i) => i.category === selectedCategory)
        : [];

    const displayItems = filteredItems.slice(0, 3);

    const handleSelectCategory = (cat) => {
        setSelectedCategory(cat);
        setStep(1);
    };

    const handleAddItem = (item) => {
        addToCart(item);
        setLastAdded(item);
        setAddedFeedback(item.name);
        setTimeout(() => setAddedFeedback(''), 2500);
    };

    const steps = ['Choose Type', 'Choose Item', 'Review'];

    return (
        <div style={styles.page}>

            {/* ── Background blobs ── */}
            <div style={styles.blob1} />
            <div style={styles.blob2} />

            <div style={styles.container}>

                {/* ── Header ── */}
                <div style={styles.header}>
                    <div style={styles.headerIcon}>🧠</div>
                    <div>
                        <h1 style={styles.headerTitle}>Simple Mode</h1>
                        <p style={styles.headerSub}>One step at a time • No rush!</p>
                    </div>
                </div>

                {/* ── Step Indicator ── */}
                <div style={styles.stepRow}>
                    {steps.map((label, i) => (
                        <div key={label} style={styles.stepItem}>
                            <div style={{
                                ...styles.stepDot,
                                ...(step === i ? styles.stepDotActive : {}),
                                ...(step > i ? styles.stepDotDone : {}),
                            }}>
                                {step > i ? '✓' : i + 1}
                            </div>
                            <span style={{
                                ...styles.stepLabel,
                                ...(step === i ? styles.stepLabelActive : {}),
                            }}>{label}</span>
                            {i < steps.length - 1 && (
                                <div style={{
                                    ...styles.stepLine,
                                    ...(step > i ? styles.stepLineDone : {}),
                                }} />
                            )}
                        </div>
                    ))}
                </div>

                {/* ── Toast Feedback ── */}
                {addedFeedback && (
                    <div style={styles.toast}>
                        <span style={styles.toastIcon}>✅</span>
                        <span style={styles.toastText}>
                            <strong>{addedFeedback}</strong> added to cart!
                        </span>
                    </div>
                )}

                {/* ── STEP 0: Categories ── */}
                {step === 0 && (
                    <div style={styles.section}>
                        <p style={styles.sectionPrompt}>What are you in the mood for?</p>
                        <div style={styles.categoryGrid}>
                            {categoryList.map((cat) => {
                                const meta = categoryMeta[cat];
                                return (
                                    <button
                                        key={cat}
                                        onClick={() => handleSelectCategory(cat)}
                                        style={styles.categoryCard}
                                        onMouseEnter={e => {
                                            e.currentTarget.style.transform = 'translateY(-4px) scale(1.02)';
                                            e.currentTarget.style.boxShadow = `0 16px 40px rgba(236,72,153,0.25)`;
                                            e.currentTarget.style.borderColor = PINK;
                                        }}
                                        onMouseLeave={e => {
                                            e.currentTarget.style.transform = 'translateY(0) scale(1)';
                                            e.currentTarget.style.boxShadow = styles.categoryCard.boxShadow;
                                            e.currentTarget.style.borderColor = 'rgba(236,72,153,0.15)';
                                        }}
                                    >
                                        <div style={styles.categoryImgWrap}>
                                            <img src={meta?.image} alt={cat} style={styles.categoryImg} />
                                            <div style={styles.categoryImgOverlay} />
                                        </div>
                                        <div style={styles.categoryBody}>
                                            <span style={styles.categoryEmoji}>{meta?.emoji}</span>
                                            <span style={styles.categoryName}>{cat}</span>
                                            <span style={styles.categoryArrow}>→</span>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* ── STEP 1: Items ── */}
                {step === 1 && (
                    <div style={styles.section}>
                        <div style={styles.stepHeader}>
                            <div>
                                <p style={styles.stepHeaderSub}>You picked</p>
                                <p style={styles.stepHeaderTitle}>{selectedCategory}</p>
                            </div>
                            <button
                                style={styles.backBtn}
                                onClick={() => setStep(0)}
                                onMouseEnter={e => e.currentTarget.style.borderColor = PINK}
                                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'}
                            >
                                ← Back
                            </button>
                        </div>

                        <div style={styles.itemList}>
                            {displayItems.map((item, idx) => (
                                <button
                                    key={item.id}
                                    onClick={() => handleAddItem(item)}
                                    style={{
                                        ...styles.itemCard,
                                        animationDelay: `${idx * 80}ms`,
                                    }}
                                    onMouseEnter={e => {
                                        e.currentTarget.style.transform = 'scale(1.015)';
                                        e.currentTarget.style.borderColor = PINK;
                                        e.currentTarget.style.boxShadow = `0 8px 32px rgba(236,72,153,0.2)`;
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.transform = 'scale(1)';
                                        e.currentTarget.style.borderColor = 'rgba(236,72,153,0.12)';
                                        e.currentTarget.style.boxShadow = styles.itemCard.boxShadow;
                                    }}
                                >
                                    <div style={styles.itemImgWrap}>
                                        <img src={item.image} alt={item.name} style={styles.itemImg} />
                                    </div>
                                    <div style={styles.itemInfo}>
                                        <p style={styles.itemName}>{item.name}</p>
                                        <p style={styles.itemDesc}>{item.description}</p>
                                    </div>
                                    <div style={styles.itemRight}>
                                        <span style={styles.itemPrice}>₹{item.price}</span>
                                        <span style={styles.itemAddBtn}>+ Add</span>
                                    </div>
                                </button>
                            ))}
                        </div>

                        <div style={styles.actionRow}>
                            <button
                                style={styles.secondaryBtn}
                                onClick={() => setStep(0)}
                                onMouseEnter={e => e.currentTarget.style.borderColor = PINK}
                                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'}
                            >
                                ← More Types
                            </button>
                            {cart.length > 0 && (
                                <button
                                    style={styles.primaryBtn}
                                    onClick={() => setStep(2)}
                                    onMouseEnter={e => e.currentTarget.style.opacity = '0.9'}
                                    onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                                >
                                    Review Order →
                                </button>
                            )}
                        </div>
                    </div>
                )}

                {/* ── STEP 2: Review ── */}
                {step === 2 && (
                    <div style={styles.section}>
                        <p style={styles.sectionPrompt}>Here's your order 🛒</p>
                        <div style={styles.cartWrap}>
                            <Cart />
                        </div>
                        <div style={styles.actionRow}>
                            <button
                                style={styles.secondaryBtn}
                                onClick={() => setStep(1)}
                                onMouseEnter={e => e.currentTarget.style.borderColor = PINK}
                                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'}
                            >
                                ← Add More
                            </button>
                            {cart.length > 0 && (
                                <button
                                    style={styles.payBtn}
                                    onClick={goToPayment}
                                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
                                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                                >
                                    Pay ₹{cartTotal} →
                                </button>
                            )}
                        </div>
                    </div>
                )}

            </div>

            <style>{`
                @keyframes fadeSlideUp {
                    from { opacity: 0; transform: translateY(18px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                @keyframes toastIn {
                    from { opacity: 0; transform: translateX(40px); }
                    to   { opacity: 1; transform: translateX(0); }
                }
            `}</style>
        </div>
    );
}

const styles = {
    page: {
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f0a14 0%, #1a0a1f 50%, #0d0d1a 100%)',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: "'Segoe UI', sans-serif",
    },
    blob1: {
        position: 'fixed', top: '-120px', right: '-80px',
        width: '420px', height: '420px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(236,72,153,0.18) 0%, transparent 70%)',
        pointerEvents: 'none',
    },
    blob2: {
        position: 'fixed', bottom: '-100px', left: '-60px',
        width: '360px', height: '360px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
    },
    container: {
        maxWidth: '560px',
        margin: '0 auto',
        padding: '24px 16px 48px',
        position: 'relative',
        zIndex: 1,
    },

    // Header
    header: {
        display: 'flex', alignItems: 'center', gap: '16px',
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(236,72,153,0.25)',
        borderRadius: '20px',
        padding: '18px 22px',
        marginBottom: '24px',
        backdropFilter: 'blur(12px)',
        animation: 'fadeSlideUp 0.4s ease both',
    },
    headerIcon: {
        fontSize: '42px',
        background: 'rgba(236,72,153,0.15)',
        borderRadius: '14px',
        width: '58px', height: '58px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        border: '1px solid rgba(236,72,153,0.3)',
    },
    headerTitle: {
        margin: 0, fontSize: '22px', fontWeight: 800,
        color: PINK, letterSpacing: '-0.3px',
    },
    headerSub: {
        margin: '2px 0 0', fontSize: '13px',
        color: 'rgba(255,255,255,0.45)',
    },

    // Steps
    stepRow: {
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        gap: '0', marginBottom: '24px',
        animation: 'fadeSlideUp 0.4s 0.05s ease both', opacity: 0,
        animationFillMode: 'forwards',
    },
    stepItem: {
        display: 'flex', alignItems: 'center', gap: '8px',
    },
    stepDot: {
        width: '36px', height: '36px', borderRadius: '50%',
        background: 'rgba(255,255,255,0.06)',
        border: '2px solid rgba(255,255,255,0.1)',
        color: 'rgba(255,255,255,0.4)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontWeight: 700, fontSize: '14px',
        transition: 'all 0.25s ease',
    },
    stepDotActive: {
        background: PINK,
        border: `2px solid ${PINK}`,
        color: '#fff',
        boxShadow: `0 0 16px rgba(236,72,153,0.5)`,
        transform: 'scale(1.1)',
    },
    stepDotDone: {
        background: '#10b981',
        border: '2px solid #10b981',
        color: '#fff',
    },
    stepLabel: {
        fontSize: '12px', fontWeight: 600,
        color: 'rgba(255,255,255,0.3)',
        whiteSpace: 'nowrap',
    },
    stepLabelActive: { color: PINK },
    stepLine: {
        width: '28px', height: '2px',
        background: 'rgba(255,255,255,0.1)',
        borderRadius: '2px', marginLeft: '8px',
        transition: 'background 0.3s ease',
    },
    stepLineDone: { background: '#10b981' },

    // Toast
    toast: {
        display: 'flex', alignItems: 'center', gap: '10px',
        background: 'rgba(16,185,129,0.12)',
        border: '1px solid rgba(16,185,129,0.35)',
        borderRadius: '14px', padding: '14px 18px',
        marginBottom: '16px',
        animation: 'toastIn 0.3s ease both',
        backdropFilter: 'blur(8px)',
    },
    toastIcon: { fontSize: '20px' },
    toastText: { fontSize: '15px', color: '#6ee7b7' },

    // Section
    section: {
        animation: 'fadeSlideUp 0.35s ease both',
    },
    sectionPrompt: {
        textAlign: 'center', fontSize: '18px', fontWeight: 700,
        color: 'rgba(255,255,255,0.7)', marginBottom: '18px',
    },

    // Category grid
    categoryGrid: {
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px',
    },
    categoryCard: {
        background: 'rgba(255,255,255,0.04)',
        border: '2px solid rgba(236,72,153,0.15)',
        borderRadius: '20px', overflow: 'hidden',
        cursor: 'pointer', textAlign: 'left', padding: 0,
        transition: 'all 0.22s ease',
        boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
    },
    categoryImgWrap: { position: 'relative', height: '110px', overflow: 'hidden' },
    categoryImg: { width: '100%', height: '100%', objectFit: 'cover' },
    categoryImgOverlay: {
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.6))',
    },
    categoryBody: {
        display: 'flex', alignItems: 'center', gap: '10px',
        padding: '12px 14px',
    },
    categoryEmoji: { fontSize: '22px' },
    categoryName: { fontSize: '16px', fontWeight: 700, color: '#fff', flex: 1 },
    categoryArrow: { fontSize: '16px', color: PINK, fontWeight: 700 },

    // Step 1 header
    stepHeader: {
        display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
        marginBottom: '16px',
    },
    stepHeaderSub: {
        margin: 0, fontSize: '13px', color: 'rgba(255,255,255,0.4)', fontWeight: 500,
    },
    stepHeaderTitle: {
        margin: '2px 0 0', fontSize: '22px', fontWeight: 800, color: '#fff',
    },
    backBtn: {
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(255,255,255,0.15)',
        borderRadius: '10px', padding: '8px 16px',
        color: 'rgba(255,255,255,0.7)', fontSize: '14px',
        cursor: 'pointer', transition: 'border-color 0.2s',
    },

    // Item list
    itemList: { display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '18px' },
    itemCard: {
        display: 'flex', alignItems: 'center', gap: '0',
        background: 'rgba(255,255,255,0.04)',
        border: '2px solid rgba(236,72,153,0.12)',
        borderRadius: '18px', overflow: 'hidden',
        cursor: 'pointer', textAlign: 'left', padding: 0,
        transition: 'all 0.2s ease',
        boxShadow: '0 2px 12px rgba(0,0,0,0.25)',
        animation: 'fadeSlideUp 0.35s ease both',
        animationFillMode: 'forwards',
        opacity: 0,
    },
    itemImgWrap: { width: '88px', height: '80px', flexShrink: 0, overflow: 'hidden' },
    itemImg: { width: '100%', height: '100%', objectFit: 'cover' },
    itemInfo: { flex: 1, padding: '12px 14px' },
    itemName: { margin: 0, fontSize: '16px', fontWeight: 700, color: '#fff' },
    itemDesc: { margin: '3px 0 0', fontSize: '12px', color: 'rgba(255,255,255,0.4)', lineHeight: 1.4 },
    itemRight: {
        paddingRight: '16px', display: 'flex', flexDirection: 'column',
        alignItems: 'flex-end', gap: '6px',
    },
    itemPrice: { fontSize: '18px', fontWeight: 800, color: PINK },
    itemAddBtn: {
        fontSize: '12px', fontWeight: 700,
        background: 'rgba(236,72,153,0.15)',
        border: '1px solid rgba(236,72,153,0.3)',
        color: PINK, borderRadius: '8px',
        padding: '3px 10px',
    },

    // Action row
    actionRow: { display: 'flex', gap: '12px', marginTop: '4px' },
    secondaryBtn: {
        flex: 1, padding: '16px',
        background: 'rgba(255,255,255,0.04)',
        border: '1.5px solid rgba(255,255,255,0.15)',
        borderRadius: '14px', color: 'rgba(255,255,255,0.7)',
        fontSize: '15px', fontWeight: 600, cursor: 'pointer',
        transition: 'border-color 0.2s',
    },
    primaryBtn: {
        flex: 1, padding: '16px',
        background: `linear-gradient(135deg, ${PINK} 0%, ${PINK_DARK} 100%)`,
        border: 'none', borderRadius: '14px',
        color: '#fff', fontSize: '15px', fontWeight: 700,
        cursor: 'pointer', transition: 'opacity 0.2s',
        boxShadow: `0 6px 20px rgba(236,72,153,0.35)`,
    },
    payBtn: {
        flex: 1, padding: '16px',
        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        border: 'none', borderRadius: '14px',
        color: '#fff', fontSize: '16px', fontWeight: 800,
        cursor: 'pointer', transition: 'transform 0.2s',
        boxShadow: '0 6px 20px rgba(16,185,129,0.35)',
    },

    // Cart wrap
    cartWrap: {
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(236,72,153,0.15)',
        borderRadius: '18px', padding: '4px',
        marginBottom: '16px',
    },
};