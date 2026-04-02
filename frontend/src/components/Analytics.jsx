import { useEffect, useState } from 'react';
import { useKiosk } from '../context/KioskContext';
import { modeInfo } from '../utils/modeDetector';

function useCountUp(target, duration = 1200) {
    const [val, setVal] = useState(0);
    useEffect(() => {
        if (target === 0) { setVal(0); return; }
        let start = null;
        const step = (ts) => {
            if (!start) start = ts;
            const progress = Math.min((ts - start) / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            setVal(Math.round(ease * target));
            if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }, [target, duration]);
    return val;
}

const MODE_COLORS = {
    blind:     { accent: '#a78bfa', glow: 'rgba(167,139,250,0.2)',  bg: 'rgba(167,139,250,0.08)' },
    deaf:      { accent: '#0ff4c6', glow: 'rgba(15,244,198,0.2)',   bg: 'rgba(15,244,198,0.08)'  },
    cognitive: { accent: '#ec4899', glow: 'rgba(236,72,153,0.2)',   bg: 'rgba(236,72,153,0.08)'  },
    normal:    { accent: '#f97316', glow: 'rgba(249,115,22,0.2)',   bg: 'rgba(249,115,22,0.08)'  },
};

export default function Analytics() {
    const { analytics, showAnalytics, toggleAnalytics } = useKiosk();

    const modeKeys = ['blind', 'deaf', 'cognitive', 'normal'];
    const totalUsers = modeKeys.reduce((sum, k) => sum + analytics[k], 0);
    const accessibilityPct = totalUsers > 0
        ? Math.round(((totalUsers - analytics.normal) / totalUsers) * 100)
        : 0;

    const animTotal  = useCountUp(totalUsers);
    const animOrders = useCountUp(analytics.totalOrders);
    const animA11y   = useCountUp(accessibilityPct);

    if (!showAnalytics) return null;

    return (
        <div style={s.backdrop} onClick={(e) => e.target === e.currentTarget && toggleAnalytics()}>
            <div style={s.modal}>

                {/* Ambient glow */}
                <div style={s.glowTop} />
                <div style={s.glowBottom} />

                {/* ── Header ── */}
                <div style={s.header}>
                    <div style={s.headerLeft}>
                        <div style={s.headerIcon}>📊</div>
                        <div>
                            <h2 style={s.headerTitle}>Usage Analytics</h2>
                            <p style={s.headerSub}>Real-time kiosk insights</p>
                        </div>
                    </div>
                    <button style={s.closeBtn} onClick={toggleAnalytics}
                        onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,100,100,0.5)'}
                        onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'}
                    >✕</button>
                </div>

                {/* ── Summary Cards ── */}
                <div style={s.summaryRow}>
                    <StatCard
                        value={animTotal}
                        label="Total Users"
                        icon="👥"
                        color="#a78bfa"
                    />
                    <StatCard
                        value={animOrders}
                        label="Orders Completed"
                        icon="🧾"
                        color="#0ff4c6"
                    />
                    <StatCard
                        value={`${animA11y}%`}
                        label="Used Accessibility"
                        icon="♿"
                        color="#ec4899"
                    />
                </div>

                {/* ── Divider ── */}
                <div style={s.divider} />

                {/* ── Mode Breakdown ── */}
                <div>
                    <p style={s.sectionLabel}>Users by Mode</p>
                    <div style={s.modeList}>
                        {modeKeys.map((key, idx) => {
                            const info = modeInfo[key];
                            const count = analytics[key];
                            const pct = totalUsers > 0 ? (count / totalUsers) * 100 : 0;
                            const col = MODE_COLORS[key];

                            return (
                                <ModeRow
                                    key={key}
                                    icon={info.icon}
                                    label={info.label}
                                    count={count}
                                    pct={pct}
                                    color={col.accent}
                                    glow={col.glow}
                                    bg={col.bg}
                                    delay={idx * 100}
                                />
                            );
                        })}
                    </div>
                </div>

                {/* ── Footer Insight ── */}
                <div style={s.insight}>
                    <span style={s.insightIcon}>🏆</span>
                    <p style={s.insightText}>
                        {totalUsers > 0
                            ? <><strong style={{ color: '#fff' }}>{accessibilityPct}%</strong> of users benefited from accessibility features</>
                            : 'No sessions yet — try switching between modes!'}
                    </p>
                </div>

            </div>

            <style>{`
                @keyframes modalIn {
                    from { opacity: 0; transform: translateY(20px) scale(0.97); }
                    to   { opacity: 1; transform: translateY(0) scale(1); }
                }
                @keyframes barGrow {
                    from { width: 0 !important; }
                }
            `}</style>
        </div>
    );
}

function StatCard({ value, label, icon, color }) {
    return (
        <div style={{ ...sc.card, '--c': color }}
            onMouseEnter={e => {
                e.currentTarget.style.borderColor = color + '60';
                e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                e.currentTarget.style.transform = 'translateY(0)';
            }}
        >
            <span style={sc.cardIcon}>{icon}</span>
            <p style={{ ...sc.cardValue, color }}>{value}</p>
            <p style={sc.cardLabel}>{label}</p>
        </div>
    );
}

function ModeRow({ icon, label, count, pct, color, glow, bg, delay }) {
    const [width, setWidth] = useState('0%');
    useEffect(() => {
        const t = setTimeout(() => setWidth(`${Math.max(pct, count > 0 ? 3 : 0)}%`), delay + 100);
        return () => clearTimeout(t);
    }, [pct, count, delay]);

    return (
        <div style={sr.row}>
            <div style={{ ...sr.iconWrap, background: bg, border: `1px solid ${color}40` }}>
                <span style={sr.icon}>{icon}</span>
            </div>
            <div style={sr.info}>
                <div style={sr.topRow}>
                    <span style={sr.label}>{label}</span>
                    <span style={{ ...sr.count, color }}>{count}</span>
                </div>
                <div style={sr.track}>
                    <div style={{
                        ...sr.bar,
                        width,
                        background: `linear-gradient(90deg, ${color} 0%, ${color}99 100%)`,
                        boxShadow: `0 0 8px ${glow}`,
                    }} />
                </div>
                <span style={sr.pct}>{pct.toFixed(0)}%</span>
            </div>
        </div>
    );
}

// ── Styles ──
const s = {
    backdrop: {
        position: 'fixed', inset: 0, zIndex: 90,
        background: 'rgba(0,0,0,0.75)',
        backdropFilter: 'blur(8px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '20px',
    },
    modal: {
        position: 'relative',
        background: 'linear-gradient(160deg, #0e0b14 0%, #0a0e18 100%)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '24px',
        padding: '28px',
        width: '100%', maxWidth: '480px',
        overflow: 'hidden',
        boxShadow: '0 32px 80px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.06)',
        animation: 'modalIn 0.35s cubic-bezier(0.16,1,0.3,1) both',
        fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
        display: 'flex', flexDirection: 'column', gap: '22px',
    },
    glowTop: {
        position: 'absolute', top: '-80px', right: '-60px',
        width: '280px', height: '280px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(167,139,250,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
    },
    glowBottom: {
        position: 'absolute', bottom: '-60px', left: '-40px',
        width: '220px', height: '220px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(15,244,198,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
    },
    header: {
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', position: 'relative', zIndex: 1,
    },
    headerLeft: { display: 'flex', alignItems: 'center', gap: '14px' },
    headerIcon: {
        width: '46px', height: '46px', borderRadius: '14px',
        background: 'rgba(167,139,250,0.12)',
        border: '1px solid rgba(167,139,250,0.3)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '22px',
    },
    headerTitle: { margin: 0, fontSize: '19px', fontWeight: 800, color: '#f1f5f9' },
    headerSub: { margin: '2px 0 0', fontSize: '12px', color: 'rgba(255,255,255,0.35)' },
    closeBtn: {
        width: '34px', height: '34px',
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '10px', color: 'rgba(255,255,255,0.5)',
        cursor: 'pointer', fontSize: '15px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'border-color 0.2s',
    },
    summaryRow: {
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px',
        position: 'relative', zIndex: 1,
    },
    divider: {
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)',
    },
    sectionLabel: {
        fontSize: '11px', fontWeight: 700, letterSpacing: '1px',
        textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)',
        marginBottom: '14px',
    },
    modeList: { display: 'flex', flexDirection: 'column', gap: '12px' },
    insight: {
        display: 'flex', alignItems: 'center', gap: '10px',
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: '14px', padding: '14px 16px',
    },
    insightIcon: { fontSize: '20px', flexShrink: 0 },
    insightText: { margin: 0, fontSize: '13px', color: 'rgba(255,255,255,0.45)', lineHeight: 1.5 },
};

const sc = {
    card: {
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: '16px', padding: '16px 12px',
        textAlign: 'center',
        transition: 'border-color 0.2s, transform 0.2s',
        cursor: 'default',
    },
    cardIcon: { fontSize: '20px' },
    cardValue: { margin: '6px 0 2px', fontSize: '26px', fontWeight: 900, lineHeight: 1 },
    cardLabel: { margin: 0, fontSize: '11px', color: 'rgba(255,255,255,0.35)', fontWeight: 600 },
};

const sr = {
    row: { display: 'flex', alignItems: 'center', gap: '12px' },
    iconWrap: {
        width: '38px', height: '38px', borderRadius: '11px', flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
    },
    icon: { fontSize: '18px' },
    info: { flex: 1, display: 'flex', flexDirection: 'column', gap: '5px' },
    topRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    label: { fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.75)' },
    count: { fontSize: '14px', fontWeight: 800 },
    track: {
        height: '6px', borderRadius: '6px',
        background: 'rgba(255,255,255,0.06)',
        overflow: 'hidden',
    },
    bar: {
        height: '100%', borderRadius: '6px',
        transition: 'width 0.9s cubic-bezier(0.16,1,0.3,1)',
    },
    pct: { fontSize: '11px', color: 'rgba(255,255,255,0.25)', alignSelf: 'flex-end' },
};