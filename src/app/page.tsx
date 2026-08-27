"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import confetti from "canvas-confetti";

// ─── Constants ────────────────────────────────────────────────────────────────
const CORRECT_PASSWORD = "28062026ระบายกระจก"; // Anniversary date + first event

// ─── Animated Counter ─────────────────────────────────────────────────────────
interface AnimatedCounterProps {
  target: number;
  duration?: number; // ms
}

function AnimatedCounter({ target, duration = 1500 }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    let startTime: number | null = null;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOut cubic for a natural deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration]);

  return <span>{count}</span>;
}

// ─── Starfield Component ───────────────────────────────────────────────────────
function Starfield() {
  const stars = Array.from({ length: 80 }).map((_, i) => ({
    id: i,
    size: (((i * 13) % 25) + 5) / 10,
    top: (i * 37 + 5) % 100,
    left: (i * 53 + 7) % 100,
    opacity: ((i * 7) % 7 + 3) / 10,
    delay: (i * 0.17) % 4,
    duration: ((i * 11) % 30) / 10 + 1.5,
  }));

  return (
    <div className="starfield" aria-hidden="true">
      {stars.map((s) => (
        <div
          key={s.id}
          className="star animate-twinkle"
          style={{
            width: `${s.size}px`,
            height: `${s.size}px`,
            top: `${s.top}%`,
            left: `${s.left}%`,
            opacity: s.opacity,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

// ─── Floating Petals ──────────────────────────────────────────────────────────
function FloatingPetals() {
  const petals = ["🌸", "🌹", "💕", "✨", "🌷", "💗"];
  const items = Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    petal: petals[i % petals.length],
    left: (i * 17 + 5) % 100,
    top: (i * 23 + 10) % 90,
    delay: (i * 0.7) % 5,
    duration: 4 + (i % 3),
    fontSize: 1 + (i % 3) * 0.4,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {items.map((item) => (
        <span
          key={item.id}
          className="absolute animate-float select-none"
          style={{
            left: `${item.left}%`,
            top: `${item.top}%`,
            animationDelay: `${item.delay}s`,
            animationDuration: `${item.duration}s`,
            opacity: 0.25,
            fontSize: `${item.fontSize}rem`,
          }}
        >
          {item.petal}
        </span>
      ))}
    </div>
  );
}

// ─── Unlock Screen ─────────────────────────────────────────────────────────────
interface UnlockScreenProps {
  onUnlock: () => void;
}

function UnlockScreen({ onUnlock }: UnlockScreenProps) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (value.trim() === CORRECT_PASSWORD) {
        onUnlock();
      } else {
        setError(true);
        setShaking(true);
        setAttempts((a) => a + 1);
        setTimeout(() => setShaking(false), 600);
        setTimeout(() => setError(false), 2000);
        setValue("");
        inputRef.current?.focus();
      }
    },
    [value, onUnlock]
  );

  const errorMessages = [
    "ยังไม่ถูกก ลองนึกดูดีๆ ซิ 🥺",
    "ไม่ใช่อ่ะ คิดใหม่นะ 😅",
    "หึ หึ ยังไม่ถูกเลย! 🙈",
    "โอ้โห คิดไม่ออกเหรอ 😂 ลองอีกที!",
    "ระบายสีกระจก อะป่าวน้า😜",
  ];
  const currentError = errorMessages[Math.min(attempts - 1, errorMessages.length - 1)];

  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-[100dvh] px-6 py-12">
      {/* Lock icon header */}
      <div className="mb-8 flex flex-col items-center gap-4">
        <div
          className="w-24 h-24 rounded-full glass-card flex items-center justify-center animate-pulse-glow"
          aria-hidden="true"
        >
          <span className="text-5xl select-none">🔐</span>
        </div>
        <div className="text-center">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-purple-300 to-pink-300 text-shadow-glow">
            Something Special
          </h1>
          <p className="mt-1 text-pink-200/60 text-sm tracking-widest uppercase">
            for REVIEW 💕
          </p>
        </div>
      </div>

      {/* Glass card */}
      <div className="glass-card rounded-3xl p-8 w-full max-w-sm">
        <div className="flex justify-center gap-2 mb-6" aria-hidden="true">
          {["bg-pink-400", "bg-purple-400", "bg-pink-300"].map((c, i) => (
            <div key={i} className={`w-2 h-2 rounded-full ${c} opacity-70`} />
          ))}
        </div>

        <p className="text-center text-pink-200/80 text-sm mb-6 leading-relaxed">
          กรอกรหัสผ่านเพื่อเปิดของขวัญสุดพิเศษ 🎁
        </p>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          <div className="relative">
            <input
              ref={inputRef}
              id="password-input"
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="พิมพ์รหัสของคุณที่นี่..."
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              className={[
                "w-full py-4 px-5 rounded-2xl text-base text-white placeholder-pink-300/40",
                "bg-white/5 border focus:outline-none transition-all duration-200",
                "focus:ring-2 focus:ring-pink-400/60 focus:border-pink-400/60",
                shaking ? "animate-shake" : "",
                error
                  ? "border-red-400/80 bg-red-500/10"
                  : "border-white/10 hover:border-pink-400/40",
              ]
                .filter(Boolean)
                .join(" ")}
            />
            <span
              className="absolute right-4 top-1/2 -translate-y-1/2 text-pink-300/50 text-lg select-none pointer-events-none"
              aria-hidden="true"
            >
              💌
            </span>
          </div>

          <p className="text-center text-pink-300/50 text-xs leading-relaxed px-2">
            💡 Hint: วันครบรอบ + กิจกรรมที่ทำเดทเเรก
          </p>

          <div
            className={[
              "text-center text-sm text-red-300 font-medium transition-all duration-300 overflow-hidden",
              error ? "max-h-10 opacity-100" : "max-h-0 opacity-0",
            ].join(" ")}
            role="alert"
            aria-live="polite"
          >
            {currentError}
          </div>

          <button
            type="submit"
            id="unlock-btn"
            className="shimmer-btn w-full py-4 rounded-2xl text-white font-bold text-base tracking-wide transition-all duration-200 hover:scale-[1.02] hover:shadow-lg hover:shadow-pink-500/30 active:scale-[0.98] mt-1"
          >
            ✨ เปิดของขวัญ ✨
          </button>
        </form>
      </div>

      <p className="mt-8 text-pink-200/30 text-xs text-center animate-pulse">
        made with 💗 just for you
      </p>
    </div>
  );
}

// ─── Flip Card ────────────────────────────────────────────────────────────────
function FlipCard() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [hasFlipped, setHasFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped((f) => !f);
    setHasFlipped(true);
  };

  return (
    <div
      className="relative w-full aspect-[4/3] cursor-pointer select-none"
      style={{ perspective: "1000px" }}
      onClick={handleFlip}
      role="button"
      aria-label={isFlipped ? "Click to see couple photo" : "Click to flip"}
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && handleFlip()}
    >
      {/* Tap hint — fades out after first flip */}
      <div
        className={[
          "absolute inset-0 z-10 flex items-end justify-center pb-3 pointer-events-none",
          "transition-opacity duration-500",
          hasFlipped ? "opacity-0" : "opacity-100",
        ].join(" ")}
      >
        <span className="bg-black/40 text-white/80 text-xs px-3 py-1 rounded-full backdrop-blur-sm animate-pulse">
          👆 แตะเพื่อพลิก
        </span>
      </div>

      {/* Card inner — rotates as one unit */}
      <div
        className="relative w-full h-full transition-transform duration-700"
        style={{
          transformStyle: "preserve-3d",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front face: couple photo */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ backfaceVisibility: "hidden" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/couple.jpg"
            alt="Us together 💕"
            className="w-full h-full object-cover"
            draggable={false}
          />
        </div>

        {/* Back face: funny / coupon photo */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/funny-couple.jpg"
            alt="Surprise! 😄"
            className="w-full h-full object-cover"
            draggable={false}
            onError={(e) => {
              // Fallback if funny-couple.jpg isn't added yet
              const el = e.currentTarget;
              el.style.display = "none";
              const parent = el.parentElement;
              if (parent && !parent.querySelector(".flip-fallback")) {
                const fb = document.createElement("div");
                fb.className =
                  "flip-fallback w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-purple-900/60 to-pink-900/60";
                fb.innerHTML =
                  '<span style="font-size:3rem">🎁</span><p style="color:rgba(249,168,212,0.8);font-size:0.875rem;text-align:center;padding:0 1rem">ใส่รูปที่ /public/funny-couple.jpg<br/>เพื่อแสดงด้านหลัง</p>';
                parent.appendChild(fb);
              }
            }}
          />
        </div>
      </div>
    </div>
  );
}

// ─── Surprise Screen ───────────────────────────────────────────────────────────
function SurpriseScreen() {
  const hasConfettiRun = useRef(false);

  useEffect(() => {
    if (hasConfettiRun.current) return;
    hasConfettiRun.current = true;

    confetti({
      particleCount: 140,
      spread: 80,
      origin: { y: 0.5 },
      colors: ["#f472b6", "#c084fc", "#f9a8d4", "#fbbf24", "#ffffff", "#86efac"],
      zIndex: 9999,
    });

    setTimeout(() => {
      confetti({ particleCount: 60, angle: 60, spread: 55, origin: { x: 0 }, zIndex: 9999 });
      confetti({ particleCount: 60, angle: 120, spread: 55, origin: { x: 1 }, zIndex: 9999 });
    }, 300);

    setTimeout(() => {
      confetti({
        particleCount: 80,
        spread: 100,
        origin: { y: 0.3 },
        shapes: ["star"],
        colors: ["#f472b6", "#c084fc", "#fbbf24"],
        zIndex: 9999,
      });
    }, 700);
  }, []);

  return (
    <div className="relative z-10 flex flex-col items-center justify-start min-h-[100dvh] px-5 py-10 overflow-y-auto">
      {/* Header */}
      <div className="animate-fade-in-up flex flex-col items-center gap-3 mb-8 text-center">
        <div className="text-6xl animate-float select-none" aria-hidden="true">🎉</div>
        <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-purple-200 to-pink-300 leading-tight">
          Happy 2nd Month Anniversary,
          <br />
          <span className="text-3xl sm:text-4xl md:text-5xl text-shadow-glow">REVIEW! 🌹</span>
        </h1>
      </div>

      {/* Main card */}
      <div
        className="glass-card rounded-3xl w-full max-w-md overflow-hidden animate-fade-in-up"
        style={{ animationDelay: "0.2s" }}
      >
        {/* ── 3D Flip Card ── */}
        <FlipCard />

        <div className="p-7">
          {/* Stats row */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="flex flex-col items-center gap-1 bg-white/5 rounded-2xl py-3 px-2 border border-white/[0.08]">
              <span className="text-xl" aria-hidden="true">📅</span>
              <span className="font-display text-xl font-bold text-pink-300">2</span>
              <span className="text-pink-200/50 text-xs">เดือน</span>
            </div>
            <div className="flex flex-col items-center gap-1 bg-white/5 rounded-2xl py-3 px-2 border border-white/[0.08]">
              <span className="text-xl" aria-hidden="true">☀️</span>
              <span className="font-display text-xl font-bold text-pink-300">
                <AnimatedCounter target={61} duration={1500} />
              </span>
              <span className="text-pink-200/50 text-xs">วัน</span>
            </div>
            <div className="flex flex-col items-center gap-1 bg-white/5 rounded-2xl py-3 px-2 border border-white/[0.08]">
              <span className="text-xl" aria-hidden="true">💗</span>
              <span className="font-display text-xl font-bold text-pink-300">∞</span>
              <span className="text-pink-200/50 text-xs">หัวใจ</span>
            </div>
          </div>

          {/* Romantic message */}
          <div className="mb-5">
            <h2 className="font-display text-lg text-pink-300 mb-3 flex items-center gap-2">
              <span aria-hidden="true">💌</span> ถึง REVIEW ที่รัก
            </h2>
            {/*
              ✏️ CUSTOMIZE YOUR MESSAGE BELOW
            */}
            <div className="text-pink-100/80 text-sm leading-relaxed space-y-3">
              <p>
                ผ่านมาสองเดือนแล้วนะ... มันอาจจะดูสั้น
                แต่ทุกวันที่มีหนูมันดีมากๆเลย 🌟
              </p>
              <p>
                ขอบคุณที่ทำให้วันธรรมดาของเค้ากลายเป็นวันที่พิเศษ
                อยู่เเบ่งปันความสดใส่ให้เค้าไปนานๆนะคับอ้วน
                บังเอิญเจอแต่ตั้งใจรักนะคับ
                ขอบคุณนะคับ 💕

              </p>
              <p className="font-medium text-pink-300">รักรีวิวมากมากก 🌹✨</p>
            </div>
          </div>

          {/* Special moments */}
          <div className="border-t border-white/[0.08] pt-5">
            <h2 className="font-display text-base text-pink-300/80 mb-3 flex items-center gap-2">
              <span aria-hidden="true">⭐</span> Moments ที่จำได้เสมอ
            </h2>
            {/*
              ✏️ CUSTOMIZE YOUR MEMORIES BELOW
            */}
            <div className="space-y-3">
              {[
                { emoji: "🍱", text: "มื้อแรกที่กินด้วยกัน — ข้าวไข่เจียววันสงกรานต์ 555" },
                { emoji: "🐘", text: "ให้อาหารช้างง" },
                { emoji: "🌅", text: "ภูเก็ตกับครอบครัวหนูสนุกมากมากก" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/[0.06]"
                >
                  <span className="text-lg mt-0.5 shrink-0" aria-hidden="true">{item.emoji}</span>
                  <p className="text-pink-100/70 text-sm leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Sign-off */}
          <div className="mt-6 text-center">
            <p className="font-display text-2xl text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
              ❤️ รักนะ ❤️
            </p>
            <p className="text-pink-200/40 text-xs mt-1">— 28 สิงหาคม 2026 —</p>
          </div>
        </div>
      </div>

      {/* Bottom sparkles */}
      <div
        className="mt-8 flex gap-4 animate-fade-in-up"
        style={{ animationDelay: "0.6s" }}
        aria-hidden="true"
      >
        {["✨", "💕", "🌹", "💕", "✨"].map((emoji, i) => (
          <span
            key={i}
            className="text-xl animate-float select-none"
            style={{ animationDelay: `${i * 0.3}s` }}
          >
            {emoji}
          </span>
        ))}
      </div>

      <p className="mt-6 mb-4 text-pink-200/25 text-xs text-center">
        made with 💗 just for you, REVIEW
      </p>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function HomePage() {
  const [unlocked, setUnlocked] = useState(false);

  return (
    <main className="relative bg-gradient-to-br from-[#0f0618] via-[#1a0a2e] to-[#0f0618]">
      <Starfield />
      <FloatingPetals />
      {unlocked ? (
        <SurpriseScreen />
      ) : (
        <UnlockScreen onUnlock={() => setUnlocked(true)} />
      )}
    </main>
  );
}
