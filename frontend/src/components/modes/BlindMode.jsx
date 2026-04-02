import { useState, useEffect, useCallback, useRef } from "react";
import { useKiosk } from "../../context/KioskContext";
import useSpeechRecognition from "../../hooks/useSpeechRecognition";

/* ── colour tokens ─────────────────────────────────────────── */
const T = {
  bg:          "#1a1650",
  surface:     "#12103a",
  raised:      "#26215C",
  border:      "rgba(175,169,236,0.15)",
  borderMid:   "rgba(175,169,236,0.25)",
  textBright:  "#EEEDFE",
  textPrimary: "#CECBF6",
  textMuted:   "#AFA9EC",
  textFaint:   "#7F77DD",
  textDimmed:  "#534AB7",

  listening: { bg:"#26215C", border:"#534AB7", text:"#CECBF6", dot:"#7F77DD", wave:"#7F77DD" },
  thinking:  { bg:"#412402", border:"#854F0B", text:"#FAC775", dot:"#EF9F27", wave:"#EF9F27" },
  speaking:  { bg:"#085041", border:"#0F6E56", text:"#9FE1CB", dot:"#1D9E75", wave:"#1D9E75" },
  idle:      { bg:"#26215C", border:"#3C3489", text:"#7F77DD", dot:"#534AB7", wave:"#3C3489" },
};

const BASE_H = [14,18,24,32,42,52,58,62,62,58,52,42,32,24,18,14];
const BARS   = BASE_H.length;

function WaveBar({ index, mode }) {
  const ref   = useRef(null);
  const phase = useRef(index * 0.44);

  useEffect(() => {
    let raf;
    const tick = () => {
      phase.current += 0.07;
      const base = BASE_H[index] ?? 14;
      const p    = phase.current;
      let h;
      if      (mode === "listening") h = base * (0.35 + 0.72 * Math.abs(Math.sin(p)));
      else if (mode === "thinking")  h = 6 + 18 * Math.abs(Math.sin(p * 1.4));
      else if (mode === "speaking")  h = base * (0.45 + 0.60 * Math.abs(Math.sin(p * 1.1)));
      else                           h = 5;
      if (ref.current) ref.current.style.height = Math.round(h) + "px";
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mode, index]);

  return (
    <div
      ref={ref}
      style={{
        width: 4, borderRadius: 2, flexShrink: 0, height: 5,
        background: (T[mode] ?? T.idle).wave,
        transition: "background 0.3s",
      }}
    />
  );
}

function StatusPill({ mode }) {
  const c = T[mode] ?? T.idle;
  const labels = { listening:"Listening", thinking:"Thinking", speaking:"Speaking", idle:"Ready" };
  return (
    <div style={{
      display:"inline-flex", alignItems:"center", gap:7,
      padding:"5px 14px 5px 10px", borderRadius:9999,
      background:c.bg, border:`0.5px solid ${c.border}`,
      fontSize:13, color:c.text, marginBottom:24, transition:"all 0.3s",
    }}>
      <span style={{
        width:7, height:7, borderRadius:"50%", background:c.dot, flexShrink:0,
        animation: mode === "thinking"
          ? "uk-blink 0.8s ease infinite alternate"
          : "uk-pulse 2s ease infinite",
      }} />
      {labels[mode] ?? "Ready"}
    </div>
  );
}

function Navbar({ mode }) {
  const dot = (T[mode] ?? T.idle).dot;
  return (
    <nav style={{
      background:T.surface, height:56, flexShrink:0,
      borderBottom:`0.5px solid ${T.border}`,
      display:"flex", alignItems:"center",
      justifyContent:"space-between", padding:"0 20px",
    }}>
      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
        <div style={{
          width:36, height:36, borderRadius:10, background:"#3C3489",
          display:"flex", alignItems:"center", justifyContent:"center",
        }}>
          <svg width="18" height="18" viewBox="0 0 20 20" fill="#CECBF6">
            <circle cx="10" cy="10" r="7" opacity=".35"/>
            <path d="M10 4a6 6 0 1 1 0 12A6 6 0 0 1 10 4zm0 2a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/>
            <circle cx="10" cy="10" r="2"/>
          </svg>
        </div>
        <div>
          <div style={{ fontSize:15, fontWeight:500, color:T.textBright, lineHeight:1.2 }}>UniKiosk</div>
          <div style={{ fontSize:11, color:T.textFaint, marginTop:2 }}>AI-Powered Inclusive Ordering</div>
        </div>
      </div>

      <div style={{
        display:"flex", alignItems:"center", gap:6,
        padding:"5px 14px", borderRadius:9999,
        background:"#26215C", border:"0.5px solid #534AB7",
        fontSize:12, color:T.textPrimary,
      }}>
        <span style={{
          width:6, height:6, borderRadius:"50%",
          background:dot, animation:"uk-pulse 2s ease infinite",
        }} />
        Blind mode
      </div>
    </nav>
  );
}

function CartSection({ cartItems = [], cartTotal }) {
  return (
    <div style={{ width:"100%", marginTop:24 }}>
      <div style={{ height:"0.5px", background:T.border, marginBottom:18 }} />

      <div style={{
        fontSize:11, letterSpacing:"0.08em",
        color:T.textDimmed, textTransform:"uppercase", marginBottom:12,
      }}>
        Your order
      </div>

      {cartItems.length === 0 ? (
        <div style={{
          textAlign:"center", fontSize:13, color:T.textDimmed,
          padding:"14px 0", border:`0.5px dashed ${T.border}`,
          borderRadius:10, marginBottom:16,
        }}>
          No items yet — just say what you'd like
        </div>
      ) : (
        <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:16 }}>
          {cartItems.map((item, i) => (
            <div key={i} style={{
              display:"flex", alignItems:"center", justifyContent:"space-between",
              padding:"10px 14px", gap:8,
              background:T.raised, border:`0.5px solid ${T.border}`, borderRadius:10,
            }}>
              <span style={{ fontSize:14, color:T.textBright, flex:1 }}>{item.name}</span>
              <span style={{
                fontSize:12, color:T.textMuted,
                background:T.surface, border:`0.5px solid ${T.border}`,
                borderRadius:6, padding:"2px 8px",
              }}>×{item.qty ?? 1}</span>
              <span style={{ fontSize:13, color:T.textFaint, minWidth:52, textAlign:"right" }}>
                ₹{item.price * (item.qty ?? 1)}
              </span>
            </div>
          ))}
        </div>
      )}

      {cartItems.length > 0 && (
        <div style={{
          display:"flex", justifyContent:"space-between", alignItems:"center",
          paddingTop:12, borderTop:`0.5px solid ${T.border}`,
          fontSize:14, color:T.textFaint,
        }}>
          <span>Total</span>
          <span style={{ fontSize:20, fontWeight:500, color:T.textBright }}>₹{cartTotal}</span>
        </div>
      )}
    </div>
  );
}

/* ── Main ──────────────────────────────────────────────────── */
export default function BlindMode() {
  const { menuItems, addToCart, goToPayment, cartTotal, cartItems = [] } = useKiosk();

  const [announcement, setAnnouncement] = useState("");
  const [handledText,  setHandledText]  = useState(null);
  const [isThinking,   setIsThinking]   = useState(false);
  const speakingRef = useRef(false);

  const { isListening, startListening, setSpeaking, hasSupport } = useSpeechRecognition({
    onResult: (text) => { if (!speakingRef.current) setHandledText(text); },
    lang: "en-IN",
  });

  const mode =
    isThinking          ? "thinking"  :
    speakingRef.current ? "speaking"  :
    isListening         ? "listening" : "idle";

  const stateLabel = {
    listening:"Listening...", thinking:"Thinking...",
    speaking:"Speaking",      idle:"Ready",
  }[mode];

  const speakAssistant = useCallback((text) => {
    if (!text) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = "en-IN"; utt.rate = 0.9;
    let done = false;
    const onDone = () => {
      if (done) return; done = true;
      clearTimeout(fallback);
      speakingRef.current = false; setSpeaking(false);
      setTimeout(() => startListening(), 300);
    };
    utt.onstart = () => { speakingRef.current = true; setSpeaking(true); };
    const fallback = setTimeout(
      () => { if (speakingRef.current) onDone(); },
      (text.split(" ").length / 2.5) * 1000 + 1500
    );
    utt.onend = onDone; utt.onerror = onDone;
    window.speechSynthesis.speak(utt);
    setAnnouncement(text);
  }, [setSpeaking, startListening]);

  const processCommand = useCallback(async (cmd) => {
    if (!cmd) return;
    setIsThinking(true);
    try {
      const data = await fetch("http://localhost:5000/api/ai", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({ message:cmd }),
      }).then((r) => r.json());

      setIsThinking(false);
      if (data.action === "TOTAL") {
        speakAssistant(`Your total is ${cartTotal} rupees.`);
      } else {
        speakAssistant(data.reply);
      }
      if (data.action === "ADD") {
        const item = menuItems.find((i) => i.id === data.item_id);
        if (item) for (let i = 0; i < (data.qty || 1); i++) addToCart(item);
      }
      if (data.action === "PAY") setTimeout(() => goToPayment(), 1500);
    } catch {
      setIsThinking(false);
      speakAssistant("Sorry, I couldn't connect. Please try again.");
    }
  }, [menuItems, addToCart, goToPayment, speakAssistant, cartTotal]);

  useEffect(() => {
    if (handledText) { processCommand(handledText); setHandledText(null); }
  }, [handledText, processCommand]);

  useEffect(() => {
    if (!hasSupport) return;
    let mounted = true;
    navigator.mediaDevices.getUserMedia({ audio:true })
      .then(() => { if (mounted) speakAssistant("Hi, how can I help you today?"); })
      .catch((e) => console.error("Mic error:", e));
    return () => { mounted = false; window.speechSynthesis.cancel(); };
  }, [hasSupport]);

  return (
    <>
      <style>{`
        @keyframes uk-pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        @keyframes uk-blink  { from{opacity:1} to{opacity:0.3} }
      `}</style>

      <div style={{
        minHeight:"100vh", display:"flex", flexDirection:"column",
        background:T.bg, fontFamily:"system-ui,-apple-system,sans-serif",
      }}>
        <Navbar mode={mode} />

        <div style={{
          flex:1, display:"flex", flexDirection:"column",
          alignItems:"center", justifyContent:"center",
          padding:"32px 16px 40px",
        }}>
          {/* Main card */}
          <div style={{
            width:"100%", maxWidth:440,
            background:T.surface, border:`0.5px solid ${T.borderMid}`,
            borderRadius:16, padding:"28px 24px 24px",
            display:"flex", flexDirection:"column", alignItems:"center",
          }}>
            <StatusPill mode={mode} />

            {/* Waveform */}
            <div style={{
              display:"flex", alignItems:"center", justifyContent:"center",
              gap:4, height:64, marginBottom:24,
            }}>
              {Array.from({ length: BARS }).map((_, i) => (
                <WaveBar key={i} index={i} mode={mode} />
              ))}
            </div>

            <div style={{ fontSize:20, fontWeight:500, color:T.textBright,
                          marginBottom:6, textAlign:"center" }}>
              {stateLabel}
            </div>

            <div style={{ fontSize:14, color:T.textFaint, textAlign:"center",
                          lineHeight:1.6, maxWidth:300, minHeight:44 }}>
              {announcement || "Start speaking to place your order"}
            </div>

            <CartSection cartItems={cartItems} cartTotal={cartTotal} />
          </div>

          {/* SOS */}
          <button
            onClick={() => speakAssistant("Help is on the way.")}
            style={{
              marginTop:24, display:"inline-flex", alignItems:"center", gap:7,
              padding:"9px 20px", border:"none", borderRadius:9999,
              background:"#E24B4A", color:"#fff",
              fontSize:13, fontWeight:500, cursor:"pointer", fontFamily:"inherit",
            }}
          >
            <span style={{ width:6, height:6, borderRadius:"50%",
                           background:"#fff", opacity:0.8 }} />
            SOS Help
          </button>
        </div>
      </div>
    </>
  );
}