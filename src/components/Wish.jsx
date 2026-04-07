import { useState, useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";
import img1 from '../images/1.jpeg'
import img2 from '../images/2.jpeg'
import img3 from '../images/3.jpeg'
import img4 from '../images/4.jpeg'
import img5 from '../images/5.jpeg'
import img6 from '../images/6.jpeg'


/* ── Google Fonts + all styles ── */
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Pacifico&family=Quicksand:wght@400;600;700&display=swap');

:root {
  --bg-primary: #1a0a2e;
  --bg-secondary: #2d1b4e;
  --accent-gold: #ffd700;
  --accent-pink: #ff6b9d;
  --accent-coral: #ff8a5b;
  --accent-teal: #4ecdc4;
  --accent-purple: #a855f7;
  --text-light: #fef9ef;
  --text-muted: #b8a9c9;
}

* { margin: 0; padding: 0; box-sizing: border-box; }

.bday-wrap {
  font-family: 'Quicksand', sans-serif;
  background: linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 50%, #3d2066 100%);
  min-height: 100vh;
  overflow-x: hidden;
  color: var(--text-light);
  -webkit-tap-highlight-color: transparent;
}

.font-pacifico { font-family: 'Pacifico', cursive; }

.gradient-text {
  background: linear-gradient(135deg, var(--accent-gold), var(--accent-pink), var(--accent-coral));
  background-size: 300% 300%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.sneha-name {
  background: linear-gradient(135deg, #ff6b9d, #a855f7, #ffd700, #ff6b9d);
  background-size: 300% 300%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: nameShimmer 3s ease-in-out infinite;
}

@keyframes nameShimmer {
  0%,100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

.card-glass {
  background: rgba(255,255,255,0.08);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255,255,255,0.12);
}

.photo-card {
  transform-style: preserve-3d;
  perspective: 1000px;
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
}

.photo-card img {
  width: 100%;
  height: 120px;
  object-fit: cover;
  display: block;
  transition: transform 0.5s ease;
}

@media (min-width: 480px) {
  .photo-card img { height: 150px; }
}

.photo-card:active img { transform: scale(1.06); }

.photo-label {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.65), transparent);
  display: flex;
  align-items: flex-end;
  padding: 10px;
  opacity: 0;
  transition: opacity 0.3s ease;
}
.photo-card:hover .photo-label { opacity: 1; }

/* Wish card */
.wish-card {
  background: rgba(255,255,255,0.07);
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 20px;
  padding: 1.25rem;
  text-align: center;
  position: relative;
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  cursor: default;
}
.wish-card:active { transform: scale(0.97); }
.wish-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(255,215,0,0.05), rgba(255,107,157,0.05));
  pointer-events: none;
}

/* Candle */
.candle-body {
  width: 14px;
  height: 52px;
  background: linear-gradient(to bottom, #f9a8d4, #f472b6);
  border-radius: 3px;
  position: relative;
  cursor: pointer;
  transition: filter 0.3s;
}
.candle-body:active { filter: brightness(1.2); }
.candle-wick {
  position: absolute;
  top: -6px;
  left: 50%;
  transform: translateX(-50%);
  width: 2px;
  height: 6px;
  background: #374151;
  border-radius: 1px;
}

/* Ripple tap effect */
.ripple {
  position: absolute;
  border-radius: 50%;
  transform: scale(0);
  animation: rippleAnim 0.6s linear;
  background: rgba(255,215,0,0.35);
  pointer-events: none;
}
@keyframes rippleAnim {
  to { transform: scale(4); opacity: 0; }
}

/* Floating hearts */
.flt-heart {
  position: fixed;
  pointer-events: none;
  z-index: 5;
  font-size: 18px;
  opacity: 0;
}

/* Twinkling stars bg */
.star-dot {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}

/* Pulse ring on name */
@keyframes pulseRing {
  0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(255,107,157,0.4); }
  70% { transform: scale(1); box-shadow: 0 0 0 18px rgba(255,107,157,0); }
  100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(255,107,157,0); }
}

/* Shimmer badge */
.badge-shine {
  position: relative;
  overflow: hidden;
}
.badge-shine::after {
  content: '';
  position: absolute;
  top: 0; left: -100%;
  width: 60%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent);
  animation: shineSweep 2.5s infinite;
}
@keyframes shineSweep {
  0% { left: -100%; }
  60%,100% { left: 150%; }
}

/* Scroll indicator */
.scroll-bounce {
  animation: scrollBounce 1.4s ease-in-out infinite;
}
@keyframes scrollBounce {
  0%,100% { transform: translateY(0); }
  50% { transform: translateY(7px); }
}

/* Touch-friendly button */
.touch-btn {
  min-height: 48px;
  min-width: 48px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
}

/* Name reveal glow */
@keyframes glowPulse {
  0%,100% { text-shadow: 0 0 20px rgba(255,107,157,0.3), 0 0 40px rgba(168,85,247,0.2); }
  50% { text-shadow: 0 0 40px rgba(255,107,157,0.7), 0 0 80px rgba(168,85,247,0.5), 0 0 120px rgba(255,215,0,0.3); }
}
.name-glow { animation: glowPulse 2.5s ease-in-out infinite; }

/* Confetti canvas */
#confetti-cv {
  position: fixed;
  top: 0; left: 0;
  width: 100%; height: 100%;
  pointer-events: none;
  z-index: 1000;
}

/* Grid */
.photo-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  max-width: 500px;
  margin: 0 auto;
}
@media (min-width: 600px) {
  .photo-grid { grid-template-columns: repeat(3, 1fr); max-width: 700px; }
}

.wish-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
@media (min-width: 600px) {
  .wish-grid { grid-template-columns: repeat(3, 1fr); }
}

/* Section spacing */
.section { padding: 2rem 1rem; max-width: 700px; margin: 0 auto; }
@media (min-width: 480px) { .section { padding: 3rem 1.5rem; } }

/* Balloon svg */
.balloon-float {
  position: absolute;
  pointer-events: none;
}
`;

/* ── Canvas Confetti ── */
const confettiParticles = [];
let confettiRaf = null;

function fireConfetti(n = 160) {
    const cv = document.getElementById("confetti-cv");
    if (!cv) return;
    cv.width = window.innerWidth;
    cv.height = window.innerHeight;
    const cols = ["#ffd700", "#ff6b9d", "#4ecdc4", "#ff8a5b", "#a855f7", "#fef9ef", "#6ddcc0"];
    for (let i = 0; i < n; i++) {
        confettiParticles.push({
            x: cv.width / 2 + (Math.random() - 0.5) * 180,
            y: cv.height * 0.45,
            w: Math.random() * 11 + 4,
            h: Math.random() * 7 + 3,
            col: cols[Math.floor(Math.random() * cols.length)],
            vx: (Math.random() - 0.5) * 14,
            vy: Math.random() * -17 - 5,
            g: 0.3,
            rot: Math.random() * 360,
            rs: (Math.random() - 0.5) * 18,
            op: 1,
            sh: Math.random() > 0.5 ? "r" : "c",
        });
    }
    if (!confettiRaf) runConfetti();
}

function runConfetti() {
    const cv = document.getElementById("confetti-cv");
    if (!cv) { confettiRaf = null; return; }
    const ctx = cv.getContext("2d");
    ctx.clearRect(0, 0, cv.width, cv.height);
    for (const p of confettiParticles) {
        p.x += p.vx; p.vy += p.g; p.y += p.vy;
        p.rot += p.rs; p.vx *= 0.99;
        if (p.y > cv.height + 40) p.op -= 0.06;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.globalAlpha = Math.max(0, p.op);
        ctx.fillStyle = p.col;
        if (p.sh === "r") ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        else { ctx.beginPath(); ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
    }
    confettiParticles.splice(0, confettiParticles.length, ...confettiParticles.filter(p => p.op > 0));
    confettiRaf = confettiParticles.length ? requestAnimationFrame(runConfetti) : null;
}

/* ── Ripple on touch ── */
function addRipple(e, el) {
    const rect = el.getBoundingClientRect();
    const x = (e.touches ? e.touches[0].clientX : e.clientX) - rect.left;
    const y = (e.touches ? e.touches[0].clientY : e.clientY) - rect.top;
    const r = document.createElement("span");
    r.className = "ripple";
    r.style.cssText = `left:${x}px;top:${y}px;width:${rect.width}px;height:${rect.width}px;margin-left:-${rect.width / 2}px;margin-top:-${rect.width / 2}px;`;
    el.appendChild(r);
    setTimeout(() => r.remove(), 700);
}

/* ── Balloon SVG ── */
function Balloon({ color, delay, left, size, top = "78vh" }) {
    const ref = useRef(null);
    useEffect(() => {
        if (!ref.current) return;
        gsap.fromTo(ref.current, { y: 120, opacity: 0 }, { y: 0, opacity: 1, duration: 1.8, delay, ease: "power2.out" });
        gsap.to(ref.current, { y: -22, duration: 2.8 + Math.random(), delay: delay + 1.8, repeat: -1, yoyo: true, ease: "sine.inOut" });
    }, [delay]);
    return (
        <div ref={ref} className="balloon-float" style={{ left, top }}>
            <svg width={size} height={size * 1.3} viewBox="0 0 60 80">
                <ellipse cx="30" cy="30" rx="28" ry="32" fill={color} />
                <ellipse cx="22" cy="20" rx="8" ry="6" fill="rgba(255,255,255,0.3)" />
                <polygon points="30,62 26,70 34,70" fill={color} />
                <path d="M30,70 Q33,92 27,115" stroke={color} strokeWidth="2" fill="none" opacity="0.5" />
            </svg>
        </div>
    );
}

/* ── Candle ── */
function Candle({ lit, onLight }) {
    const flameRef = useRef(null);
    useEffect(() => {
        if (lit && flameRef.current) {
            gsap.to(flameRef.current, { scaleY: 1.25, duration: 0.25, yoyo: true, repeat: -1, ease: "sine.inOut" });
            gsap.to(flameRef.current, { x: 2, duration: 0.18, yoyo: true, repeat: -1, ease: "sine.inOut" });
        }
    }, [lit]);

    const handleTap = (e) => {
        if (!lit) { addRipple(e, e.currentTarget); onLight(); }
    };

    return (
        <div className="relative touch-btn" onClick={handleTap} style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "4px" }}>
            {lit && (
                <div ref={flameRef} style={{ transformOrigin: "bottom center", marginBottom: -4 }}>
                    <svg width="18" height="28" viewBox="0 0 20 30">
                        <defs>
                            <radialGradient id={`fg-${Math.random()}`} cx="50%" cy="100%" r="80%">
                                <stop offset="0%" stopColor="#ffd700" />
                                <stop offset="55%" stopColor="#ff8a5b" />
                                <stop offset="100%" stopColor="#ff6b9d" />
                            </radialGradient>
                        </defs>
                        <ellipse cx="10" cy="19" rx="6" ry="10" fill="#ff8a5b" opacity="0.9" />
                        <ellipse cx="10" cy="21" rx="3.5" ry="6" fill="#ffd700" opacity="0.95" />
                    </svg>
                </div>
            )}
            <div style={{ width: 2, height: 6, background: "#374151", borderRadius: 1, marginBottom: -1, zIndex: 1 }} />
            <div className="candle-body">
                {[0.25, 0.5, 0.75].map(f => (
                    <div key={f} style={{ position: "absolute", top: `${f * 100}%`, left: 0, right: 0, height: 1, background: "rgba(255,255,255,0.2)" }} />
                ))}
            </div>
        </div>
    );
}

/* ── Photo Card ── */
function PhotoCard({ image, index }) {
    const ref = useRef(null);
    useEffect(() => {
        gsap.fromTo(ref.current,
            { scale: 0, rotation: -15, opacity: 0 },
            { scale: 1, rotation: 0, opacity: 1, duration: 0.75, delay: 0.6 + index * 0.12, ease: "back.out(1.8)" }
        );
    }, [index]);

    const onTap = (e) => {
        addRipple(e, ref.current);
        gsap.to(ref.current, {
            scale: 1.06, rotation: (Math.random() - 0.5) * 5, duration: 0.2, ease: "power2.out",
            onComplete: () => gsap.to(ref.current, { scale: 1, rotation: 0, duration: 0.35, ease: "elastic.out(1,0.5)" })
        });
    };

    return (
        <div ref={ref} className="photo-card" style={{ border: "2px solid rgba(255,215,0,0.25)", boxShadow: "0 8px 24px rgba(0,0,0,0.35)", position: "relative" }}
            onClick={onTap}>
            <img src={image.url} alt={image.alt} />
            <div className="photo-label"><span style={{ color: "#fff", fontSize: 12, fontWeight: 700 }}>{image.label}</span></div>
        </div>
    );
}

/* ── Wish Card ── */
function WishCard({ emoji, title, msg, delay }) {
    const ref = useRef(null);
    useEffect(() => {
        gsap.fromTo(ref.current, { opacity: 0, y: 40, scale: 0.88 },
            { opacity: 1, y: 0, scale: 1, duration: 0.75, delay, ease: "back.out(1.5)" });
    }, [delay]);
    const onTap = (e) => { addRipple(e, ref.current); gsap.to(ref.current, { y: -6, duration: 0.18, yoyo: true, repeat: 1, ease: "power2.out" }); };
    return (
        <div ref={ref} className="wish-card" onClick={onTap}>
            <div style={{ fontSize: "2rem", marginBottom: 8 }}>{emoji}</div>
            <div style={{ fontWeight: 800, fontSize: "0.85rem", marginBottom: 5, color: "#ffd700" }}>{title}</div>
            <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", lineHeight: 1.65 }}>{msg}</p>
        </div>
    );
}

/* ── Main App ── */
export default function Wish() {
    const [candlesLit, setCandlesLit] = useState(0);
    const [showWish, setShowWish] = useState(false);
    const [confettiKey, setConfettiKey] = useState(0);
    const totalCandles = 5;

    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    const snehaRef = useRef(null);
    const wishRef = useRef(null);
    const heartsWrapRef = useRef(null);

    const images = [
        { url: img1, alt: "Cake" },
        { url: img2, alt: "Balloons"},
        { url: img3, alt: "Party" },
        { url: img4, alt: "Gifts"},
        { url: img5, alt: "Confetti"},
        { url: img6, alt: "Treats"},
    ];

    const wishes = [
        { emoji: "🌸", title: "Bloom Always", msg: "May you grow into your most beautiful self this year!" },
        { emoji: "✨", title: "Keep Sparkling", msg: "Your light is rare — never let anyone dim it, Sneha!" },
        { emoji: "💫", title: "Dream Big", msg: "Every dream you've whispered to stars is coming true!" },
        { emoji: "🦋", title: "Fly High", msg: "Amazing adventures are waiting just for you!" },
        { emoji: "🍰", title: "Stay Sweet", msg: "As sweet as birthday cake — that's just who you are!" },
        { emoji: "💝", title: "Be Loved", msg: "You are cherished far more than you'll ever know!" },
    ];

    useEffect(() => {
        // Gradient title animation
        gsap.to(".gradient-text", { backgroundPosition: "300% center", duration: 4, repeat: -1, ease: "sine.inOut" });

        // Letter-by-letter hero title
        const letters = titleRef.current?.querySelectorAll(".letter") || [];
        gsap.fromTo(letters,
            { scale: 0, rotation: -200, opacity: 0 },
            { scale: 1, rotation: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: "back.out(1.8)", delay: 0.2 }
        );

        // Sneha name drops in with elastic bounce
        gsap.fromTo(snehaRef.current,
            { y: -60, opacity: 0, scale: 0.5 },
            { y: 0, opacity: 1, scale: 1, duration: 1.1, delay: 1.4, ease: "elastic.out(1, 0.5)" }
        );

        // Subtitle fade up
        gsap.fromTo(subtitleRef.current,
            { y: 28, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.9, delay: 2.0, ease: "power3.out" }
        );

        // Confetti burst on load
        setTimeout(() => fireConfetti(140), 2400);

        // Floating hearts
        const wrap = heartsWrapRef.current;
        if (wrap) {
            const ems = ["💖", "💗", "💕", "🩷", "🌸", "✨", "🦋", "🎀", "💐", "🤍"];
            for (let i = 0; i < 12; i++) {
                const d = document.createElement("div");
                d.className = "flt-heart";
                d.textContent = ems[i % ems.length];
                d.style.left = Math.random() * 96 + "%";
                wrap.appendChild(d);
                gsap.set(d, { bottom: -50, opacity: 0, scale: 0.5 + Math.random() * 0.7 });
                gsap.to(d, { bottom: "105%", opacity: 1, duration: 7 + Math.random() * 6, delay: Math.random() * 6, repeat: -1, repeatDelay: Math.random() * 4, ease: "power1.out" });
                gsap.to(d, { x: `+=${(Math.random() - 0.5) * 90}`, duration: 3 + Math.random(), yoyo: true, repeat: -1, ease: "sine.inOut", delay: Math.random() * 3 });
            }
        }

        // Star twinkle
        document.querySelectorAll(".star-dot").forEach(el => {
            gsap.to(el, { opacity: 0.1 + Math.random() * 0.5, scale: 0.5, duration: 1 + Math.random() * 2, yoyo: true, repeat: -1, ease: "sine.inOut", delay: Math.random() * 3 });
        });
    }, []);

    useEffect(() => {
        if (candlesLit === totalCandles && !showWish) {
            setTimeout(() => { setShowWish(true); fireConfetti(200); }, 500);
        }
    }, [candlesLit, showWish]);

    useEffect(() => {
        if (showWish && wishRef.current) {
            gsap.fromTo(wishRef.current, { scale: 0.75, opacity: 0, y: 30 },
                { scale: 1, opacity: 1, y: 0, duration: 0.9, ease: "elastic.out(1, 0.6)" });
        }
    }, [showWish]);

    const handleCelebrate = useCallback((e) => {
        if (e?.currentTarget) addRipple(e, e.currentTarget);
        fireConfetti(220);
        gsap.to(snehaRef.current, { scale: 1.12, duration: 0.2, yoyo: true, repeat: 1, ease: "power2.out" });
    }, []);

    return (
        <>
            <style>{STYLES}</style>
            <canvas id="confetti-cv" />
            <div ref={heartsWrapRef} style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 5, overflow: "hidden" }} />

            <div className="bday-wrap">
                {/* ── Star field bg ── */}
                <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
                    {Array.from({ length: 30 }).map((_, i) => (
                        <div key={i} className="star-dot" style={{
                            left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`,
                            width: `${Math.random() * 3 + 1}px`, height: `${Math.random() * 3 + 1}px`,
                            background: ["#ffd700", "#ff6b9d", "#4ecdc4", "#a855f7", "#fff"][i % 5],
                            opacity: 0.6,
                        }} />
                    ))}
                </div>

                {/* Blobs */}
                <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 0 }}>
                    <div style={{ position: "absolute", top: -60, left: -60, width: 300, height: 300, borderRadius: "50%", background: "rgba(168,85,247,0.18)", filter: "blur(80px)" }} />
                    <div style={{ position: "absolute", bottom: 100, right: -60, width: 350, height: 350, borderRadius: "50%", background: "rgba(255,107,157,0.15)", filter: "blur(90px)" }} />
                    <div style={{ position: "absolute", top: "40%", left: "30%", width: 400, height: 400, borderRadius: "50%", background: "rgba(255,215,0,0.07)", filter: "blur(100px)" }} />
                </div>

                {/* Balloons */}
                <Balloon color="#ff6b9d" delay={0.5} left="3%" size={44} top="75vh" />
                <Balloon color="#4ecdc4" delay={0.9} left="14%" size={34} top="80vh" />
                <Balloon color="#ffd700" delay={1.2} left="82%" size={50} top="72vh" />
                <Balloon color="#ff8a5b" delay={0.4} left="90%" size={32} top="82vh" />
                <Balloon color="#a855f7" delay={0.7} left="76%" size={40} top="78vh" />

                {/* ── HERO ── */}
                <section style={{ position: "relative", zIndex: 10, minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "2rem 1rem 3rem" }}>
                    {/* Tag */}
                    <div className="badge-shine" style={{
                        display: "inline-flex", alignItems: "center", gap: 6,
                        padding: "7px 18px", borderRadius: 999,
                        background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,215,0,0.4)",
                        fontSize: 11, fontWeight: 800, color: "#ffd700", letterSpacing: "0.18em",
                        textTransform: "uppercase", marginBottom: "1.25rem"
                    }}>
                        🎀 A Special Day 🎀
                    </div>

                    {/* Happy Birthday letters */}
                    <h1 ref={titleRef} className="font-pacifico gradient-text"
                        style={{ fontSize: "clamp(2.4rem, 9vw, 5rem)", lineHeight: 1.1, marginBottom: "0.5rem", display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
                        {"Happy Birthday".split("").map((c, i) => (
                            <span key={i} className="letter" style={{ display: "inline-block", marginRight: c === " " ? "0.3em" : "0.02em" }}>{c}</span>
                        ))}
                    </h1>

                    {/* SNEHA — big glowing name */}
                    <div ref={snehaRef} style={{ marginBottom: "1rem", position: "relative" }}>            
                    <h2 className="font-pacifico sneha-name name-glow"
                        style={{ fontSize: "clamp(3.5rem, 14vw, 7rem)", lineHeight: 1, letterSpacing: "0.04em" }}>
                        Happy Birthday
                    </h2>
                        <h2 className="font-pacifico sneha-name name-glow"
                            style={{ fontSize: "clamp(3.5rem, 14vw, 7rem)", lineHeight: 1, letterSpacing: "0.04em" }}>
                            Sneha!
                        </h2>
                        {/* Decorative sparkles around name */}
                        {["✦", "✧", "✦"].map((s, i) => (
                            <span key={i} style={{
                                position: "absolute", fontSize: i === 1 ? "1.4rem" : "1rem",
                                color: ["#ffd700", "#ff6b9d", "#a855f7"][i],
                                top: i === 1 ? "-10px" : "10px",
                                [i === 2 ? "right" : "left"]: i === 1 ? "50%" : "-18px",
                                animation: `glowPulse ${1.5 + i * 0.4}s ease-in-out infinite`,
                            }}>{s}</span>
                        ))}
                    </div>

                    {/* Subtitle */}
                    <p ref={subtitleRef} style={{ fontSize: "clamp(0.9rem, 3vw, 1.1rem)", color: "var(--text-muted)", maxWidth: 360, lineHeight: 1.8, marginBottom: "2rem", fontWeight: 600 }}>
                        Wishing you a day drenched in love, laughter,<br />and all things beautiful 🌸
                    </p>

                    {/* CTA */}
                    <button className="touch-btn font-pacifico" onClick={handleCelebrate}
                        style={{
                            position: "relative", overflow: "hidden", padding: "14px 32px", borderRadius: 999, border: "none",
                            background: "linear-gradient(135deg, #ff6b9d, #a855f7)", color: "#fff",
                            fontSize: "1rem", boxShadow: "0 8px 28px rgba(255,107,157,0.45)", letterSpacing: "0.04em"
                        }}>
                        🎉 Celebrate Sneha! 🎊
                    </button>


                </section>

                {/* ── CAKE & CANDLES ── */}
                <div style={{ position: "relative", zIndex: 10, textAlign: "center", padding: "1rem 1rem 2rem" }}>
                    <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "1.5rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                        🕯️ Light all candles for a wish 🕯️
                    </p>
                    <div style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 16 }}>
                        {[...Array(totalCandles)].map((_, i) => (
                            <Candle key={i} lit={i < candlesLit} onLight={() => setCandlesLit(p => Math.min(p + 1, totalCandles))} />
                        ))}
                    </div>
                    {/* SVG Cake */}
                    <div style={{ display: "inline-block" }}>
                        <svg width="200" height="110" viewBox="0 0 200 110">
                            <defs>
                                <linearGradient id="cg1" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#4ecdc4" /><stop offset="100%" stopColor="#2ab7ad" /></linearGradient>
                                <linearGradient id="cg2" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#ffd700" /><stop offset="100%" stopColor="#ffb347" /></linearGradient>
                            </defs>
                            <rect x="8" y="66" width="184" height="42" rx="6" fill="url(#cg1)" />
                            <rect x="30" y="40" width="140" height="32" rx="5" fill="#ff6b9d" />
                            <rect x="55" y="16" width="90" height="28" rx="4" fill="url(#cg1)" />
                            <ellipse cx="100" cy="16" rx="45" ry="9" fill="url(#cg2)" />
                            <path d="M55,22 Q62,38 70,22 Q77,34 85,22 Q92,30 100,22 Q108,32 116,22 Q123,30 130,22 Q138,36 145,22" fill="none" stroke="url(#cg2)" strokeWidth="7" />
                            <circle cx="44" cy="56" r="5" fill="#ffd700" /><circle cx="100" cy="56" r="5" fill="#ffd700" /><circle cx="156" cy="56" r="5" fill="#ffd700" />
                            <circle cx="65" cy="84" r="6" fill="#ff6b9d" /><circle cx="100" cy="84" r="6" fill="#ff6b9d" /><circle cx="135" cy="84" r="6" fill="#ff6b9d" />
                            <text x="100" y="92" textAnchor="middle" fontSize="8" fill="rgba(255,255,255,0.7)" fontFamily="Quicksand,sans-serif" fontWeight="700">Sneha</text>
                        </svg>
                    </div>
                    <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: 8, fontWeight: 600 }}>
                        {candlesLit}/{totalCandles} candles lit ✨
                    </p>
                </div>

                {/* ── WISH PANEL ── */}
                {showWish && (
                    <div style={{ position: "relative", zIndex: 10, padding: "0 1rem 2rem" }}>
                        <div ref={wishRef} className="card-glass" style={{ borderRadius: 24, padding: "1.75rem 1.25rem", maxWidth: 500, margin: "0 auto", textAlign: "center" }}>
                            <div style={{ fontSize: "2rem", marginBottom: 10 }}>🌟 Make a Wish, Sneha! 🌟</div>
                            <p style={{ fontSize: "1rem", lineHeight: 1.8, color: "var(--text-light)", marginBottom: "1.25rem", fontWeight: 600 }}>
                                May every dream you've ever held close come true this year.
                                You deserve all the magic, all the joy, and all the love in the world!
                                Happy Birthday, beautiful soul! 💖
                            </p>
                            <button className="touch-btn" onClick={handleCelebrate}
                                style={{
                                    padding: "13px 28px", borderRadius: 999, border: "none", fontFamily: "'Quicksand',sans-serif",
                                    background: "linear-gradient(135deg, #ffd700, #ff8a5b)", color: "#1a0a2e", fontWeight: 800, fontSize: "0.95rem",
                                    boxShadow: "0 6px 22px rgba(255,215,0,0.4)", position: "relative", overflow: "hidden"
                                }}>
                                🎊 Celebrate!
                            </button>
                        </div>
                    </div>
                )}

                {/* ── WISHES GRID ── */}
                {/* <div className="section" style={{ position: "relative", zIndex: 10 }}>
                    <p style={{ textAlign: "center", fontSize: "0.72rem", fontWeight: 800, letterSpacing: "0.2em", textTransform: "uppercase", color: "#ff6b9d", marginBottom: 8 }}>Birthday Wishes</p>
                    <h2 className="font-pacifico gradient-text" style={{ textAlign: "center", fontSize: "clamp(1.6rem, 6vw, 2.5rem)", marginBottom: "1.5rem" }}>
                        Just for Sneha 🌸
                    </h2>
                    <div className="wish-grid">
                        {wishes.map((w, i) => <WishCard key={i} {...w} delay={i * 0.1} />)}
                    </div>
                </div> */}

                {/* ── PHOTO GALLERY ── */}
                <div className="section" style={{ position: "relative", zIndex: 10 }}>
                    <p style={{ textAlign: "center", fontSize: "0.72rem", fontWeight: 800, letterSpacing: "0.2em", textTransform: "uppercase", color: "#ffd700", marginBottom: 8 }}>Memories</p>
                    <h2 className="font-pacifico gradient-text" style={{ textAlign: "center", fontSize: "clamp(1.6rem, 6vw, 2.5rem)", marginBottom: "1.5rem" }}>
                        Beautiful Moments 📸
                    </h2>
                    <div className="photo-grid">
                        {images.map((img, i) => <PhotoCard key={i} image={img} index={i} />)}
                    </div>
                </div>

                {/* ── LOVE NOTE ── */}
                <div className="section" style={{ position: "relative", zIndex: 10 }}>
                    <div className="card-glass" style={{ borderRadius: 24, padding: "2rem 1.25rem", textAlign: "center", border: "1px dashed rgba(255,215,0,0.3)", position: "relative" }}>
                        {/* Tape strips */}
                        {[{ left: "28%", rotate: "3deg", bg: "rgba(255,107,157,0.4)" }, { left: "65%", rotate: "-4deg", bg: "rgba(168,85,247,0.4)" }].map((t, i) => (
                            <div key={i} style={{ position: "absolute", top: -10, left: t.left, width: 54, height: 20, background: t.bg, borderRadius: 3, transform: `translateX(-50%) rotate(${t.rotate})`, zIndex: 3 }} />
                        ))}
                        <p className="font-pacifico" style={{ fontSize: "1.6rem", color: "#ff6b9d", marginBottom: "1rem" }}>Dear Sneha,</p>
                        <div style={{ color: "var(--text-muted)", lineHeight: 1.9, fontSize: "0.92rem", fontWeight: 600 }}>
                            <p style={{ marginBottom: "0.8rem" }}>Happy Birthday to the most radiant soul! 🎀</p>
                            <p style={{ marginBottom: "0.8rem" }}>You have this rare gift of making everyone feel loved just by being around you. The world is genuinely brighter because you're in it.</p>
                            <p style={{ marginBottom: "0.8rem" }}>May this year bring you coffee that's just right, sunsets that take your breath away, and people who love you endlessly.</p>
                            <p className="font-pacifico" style={{ color: "#ffd700", fontSize: "1.1rem", marginTop: "1rem" }}>With love & hugs 🤗</p>
                        </div>
                        <button className="touch-btn" onClick={handleCelebrate}
                            style={{
                                marginTop: "1.25rem", padding: "12px 28px", borderRadius: 999, border: "none", fontFamily: "'Quicksand',sans-serif",
                                background: "linear-gradient(135deg, #ff6b9d, #a855f7)", color: "#fff", fontWeight: 800, fontSize: "0.9rem",
                                boxShadow: "0 6px 22px rgba(255,107,157,0.4)", position: "relative", overflow: "hidden"
                            }}>
                            💌 Send Love!
                        </button>
                    </div>
                </div>

                {/* ── FOOTER ── */}
                <div style={{ position: "relative", zIndex: 10, textAlign: "center", padding: "2.5rem 1rem 3rem" }}>
                    <p className="font-pacifico" style={{ fontSize: "clamp(1.2rem, 5vw, 1.8rem)", color: "#ffd700", opacity: 0.85, marginBottom: 8 }}>
                        With love & best wishes 💛
                    </p>
                    <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 600 }}>
                        Made with 🩷 for Sneha · Happy Birthday, Beautiful!
                    </p>
                </div>
            </div>
        </>
    );
}