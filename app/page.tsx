"use client";

import { useState, useEffect, useRef } from "react";

// ─── Scroll reveal hook ───────────────────────────────────────────────────────
function useReveal(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return { ref, visible };
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, visible } = useReveal(delay);
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.9s ease ${delay}ms, transform 0.9s ease ${delay}ms`,
      }}
      className={className}
    >
      {children}
    </div>
  );
}

// ─── Shimmer text ─────────────────────────────────────────────────────────────
function ShimmerText({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        background:
          "linear-gradient(90deg, #C9A84C 0%, #E8D48A 40%, #C9A84C 60%, #C9A84C 100%)",
        backgroundSize: "200% auto",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        animation: "shimmerMove 3s linear infinite",
      }}
    >
      {children}
    </span>
  );
}

// ─── Waitlist form ─────────────────────────────────────────────────────────────
function WaitlistForm({ dark = false }: { dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [position, setPosition] = useState<number | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    setStatus("loading");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        setPosition(data.position);
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="text-center py-2">
        <p className="text-cream/70 text-sm">
          You&apos;re on the list.{" "}
          <span className="text-gold font-medium">
            #{position?.toLocaleString()}
          </span>
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row gap-2 w-full max-w-sm mx-auto"
    >
      <input
        type="email"
        placeholder="your@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={status === "loading"}
        className={`flex-1 px-5 py-3.5 rounded-full border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-gold/40 ${
          dark
            ? "bg-navy-light border-cream-muted/20 text-cream placeholder-cream-muted/50"
            : "bg-navy-light border-cream-muted/20 text-cream placeholder-cream-muted/50"
        } disabled:opacity-50`}
        required
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="shrink-0 bg-gold hover:bg-gold-light text-navy font-semibold px-7 py-3.5 rounded-full text-sm transition-all hover:shadow-lg hover:shadow-gold/20 active:scale-[0.98] disabled:opacity-50"
      >
        {status === "loading" ? "..." : "Join the waitlist"}
      </button>
    </form>
  );
}

// ─── Section label ────────────────────────────────────────────────────────────
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="text-xs tracking-[0.2em] uppercase text-cream-muted/50 mb-8 text-center"
      style={{ letterSpacing: "0.2em" }}
    >
      {children}
    </p>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function HanaLanding() {
  const [mounted, setMounted] = useState(false);
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    setMounted(true);
    fetch("/api/waitlist-count")
      .then((r) => r.json())
      .then((d) => setCount(d.count))
      .catch(() => setCount(2400));
  }, []);

  return (
    <div className="min-h-screen bg-navy overflow-x-hidden">

      {/* ════════════════════════════════════════════════════════════════
          1. HERO — Full screen, Raya-level minimal
      ════════════════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">

        {/* Ambient glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(201,168,76,0.06) 0%, rgba(79,168,201,0.03) 40%, transparent 70%)",
          }}
        />

        {/* Gold shimmer pulse */}
        <div
          className="absolute pointer-events-none rounded-full animate-pulse-soft"
          style={{
            top: "30%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 500,
            height: 500,
            background:
              "radial-gradient(circle, rgba(201,168,76,0.05) 0%, transparent 65%)",
            animation: "pulseSoft 6s ease-in-out infinite",
          }}
        />

        {/* Content — centred, breathing */}
        <div className="relative z-10 text-center max-w-lg mx-auto w-full">

          {/* Logo */}
          <div
            style={{ animation: "fadeUp 0.8s ease-out both" }}
          >
            <span
              className="text-5xl sm:text-6xl text-cream"
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontStyle: "italic",
                letterSpacing: "0.02em",
              }}
            >
              hana
            </span>
          </div>

          {/* Tagline */}
          <div
            style={{ animation: "fadeUp 0.8s ease-out 0.15s both" }}
          >
            <h1 className="mt-5 mb-10 text-4xl sm:text-5xl lg:text-6xl font-bold text-cream leading-[1.08] tracking-tight">
              Your AI finds{" "}
              <ShimmerText>your person.</ShimmerText>
            </h1>
          </div>

          {/* CTA */}
          <div
            style={{ animation: "fadeUp 0.8s ease-out 0.3s both" }}
          >
            {mounted && <WaitlistForm />}
          </div>

          {/* Social proof */}
          {mounted && count !== null && (
            <p
              className="mt-5 text-cream-muted/50 text-xs"
              style={{ animation: "fadeUp 0.8s ease-out 0.5s both" }}
            >
              {count.toLocaleString()}+ people waiting
            </p>
          )}
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
          style={{ animation: "fadeUp 1s ease-out 1.2s both" }}
        >
          <div className="w-px h-8 bg-gradient-to-b from-cream-muted/30 to-transparent" />
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════════
          2. THE CONCEPT — 3 steps, one line each
      ════════════════════════════════════════════════════════════════ */}
      <section className="relative px-6 py-32 sm:py-40 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(79,168,201,0.04) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 max-w-md mx-auto">

          <Reveal>
            <p className="text-xs tracking-[0.2em] uppercase text-cream-muted/40 mb-16 text-center">
              how it works
            </p>
          </Reveal>

          {/* Step 1 */}
          <Reveal delay={0}>
            <div className="flex items-start gap-6 mb-12 last:mb-0">
              <div className="shrink-0 w-12 h-12 rounded-2xl bg-teal/10 border border-teal/20 flex items-center justify-center mt-0.5">
                <span className="text-teal text-xl">✦</span>
              </div>
              <div className="pt-2">
                <p className="text-cream text-xl font-medium leading-snug">
                  Bring Your AI
                </p>
              </div>
            </div>
          </Reveal>

          {/* Connector */}
          <Reveal delay={80}>
            <div className="ml-6 w-px h-8 bg-gradient-to-b from-teal/20 to-transparent" />
          </Reveal>

          {/* Step 2 */}
          <Reveal delay={160}>
            <div className="flex items-start gap-6 mb-12 last:mb-0">
              <div className="shrink-0 w-12 h-12 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center mt-0.5">
                <span className="text-gold text-xl">✦</span>
              </div>
              <div className="pt-2">
                <p className="text-cream text-xl font-medium leading-snug">
                  Build your{" "}
                  <span
                    style={{
                      background: "linear-gradient(90deg, #C9A84C 0%, #E8D48A 50%, #C9A84C 100%)",
                      backgroundSize: "200% auto",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                      animation: "shimmerMove 3s linear infinite",
                    }}
                  >
                    Shimmer
                  </span>
                </p>
              </div>
            </div>
          </Reveal>

          {/* Connector */}
          <Reveal delay={240}>
            <div className="ml-6 w-px h-8 bg-gradient-to-b from-gold/20 to-transparent" />
          </Reveal>

          {/* Step 3 */}
          <Reveal delay={320}>
            <div className="flex items-start gap-6">
              <div className="shrink-0 w-12 h-12 rounded-2xl bg-rose/10 border border-rose/20 flex items-center justify-center mt-0.5">
                <span className="text-rose text-xl">✦</span>
              </div>
              <div className="pt-2">
                <p className="text-cream text-xl font-medium leading-snug">
                  Meet your match
                </p>
              </div>
            </div>
          </Reveal>

        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════════
          3. THE DAILY DROP — 12:30pm, beautiful match card
      ════════════════════════════════════════════════════════════════ */}
      <section className="relative px-6 py-32 sm:py-40 overflow-hidden">

        {/* Background glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(212,139,139,0.05) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 max-w-xs mx-auto text-center">

          <Reveal>
            <SectionLabel>the daily drop</SectionLabel>
          </Reveal>

          <Reveal delay={100}>
            <p className="text-cream text-2xl sm:text-3xl font-medium mb-1">
              Every day at 12:30pm
            </p>
            <p className="text-cream-muted/50 text-sm mb-10">
              One person. Carefully chosen.
            </p>
          </Reveal>

          {/* Match card */}
          <Reveal delay={200}>
            <div
              className="rounded-2xl p-5 text-left"
              style={{
                background: "linear-gradient(135deg, #1a2540 0%, #0f1c35 100%)",
                border: "1px solid rgba(201,168,76,0.2)",
                boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
              }}
            >
              {/* Header */}
              <div className="flex items-center gap-2 mb-5">
                <div
                  className="w-1.5 h-1.5 rounded-full bg-gold"
                  style={{ animation: "pulseSoft 2s ease-in-out infinite" }}
                />
                <span className="text-gold text-[10px] font-medium tracking-widest uppercase">
                  today&apos;s drop · 12:30 PM
                </span>
              </div>

              {/* Person */}
              <div className="flex items-center gap-4 mb-4">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                  style={{
                    background: "linear-gradient(135deg, rgba(79,168,201,0.15) 0%, rgba(79,168,201,0.05) 100%)",
                    border: "1px solid rgba(79,168,201,0.2)",
                  }}
                >
                  <span className="text-teal font-semibold text-lg">S</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-cream font-semibold text-base">Sophie, 29</p>
                  <p className="text-cream-muted/60 text-sm truncate">UX writer · Hackney</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-gold font-bold text-xl">94</span>
                  <p className="text-gold/50 text-[10px]">match</p>
                </div>
              </div>

              {/* Compatibility note */}
              <p className="text-cream-muted/60 text-xs leading-relaxed mb-5">
                Both collectors of odd things. Both prefer cats to dogs.
              </p>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  className="flex-1 py-2.5 rounded-xl border border-cream-muted/10 text-cream-muted/60 text-xs font-medium transition-colors hover:border-cream-muted/20"
                >
                  Not yet
                </button>
                <button
                  className="flex-1 py-2.5 rounded-xl text-xs font-semibold text-navy transition-all hover:brightness-110"
                  style={{
                    background: "linear-gradient(135deg, #C9A84C 0%, #E8D48A 100%)",
                  }}
                >
                  I&apos;m in
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={340}>
            <p className="text-cream-muted/30 text-xs mt-8 italic">
              No notifications. No pressure. Just 12:30.
            </p>
          </Reveal>

        </div>
      </section>


      {/* ════════════════════════════════════════════════════════════════
          4. OCEAN & COVE — Two subtle cards
      ════════════════════════════════════════════════════════════════ */}
      <section className="relative px-6 py-32 sm:py-40 overflow-hidden">

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 50% 50% at 30% 60%, rgba(79,168,201,0.05) 0%, transparent 60%), radial-gradient(ellipse 40% 40% at 70% 40%, rgba(201,168,76,0.04) 0%, transparent 60%)",
          }}
        />

        <div className="relative z-10 max-w-md mx-auto">

          <Reveal>
            <SectionLabel>membership</SectionLabel>
          </Reveal>

          <div className="space-y-3">

            {/* Ocean card */}
            <Reveal delay={80}>
              <div
                className="rounded-2xl p-5"
                style={{
                  background: "rgba(17,29,56,0.6)",
                  border: "1px solid rgba(79,168,201,0.15)",
                }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🌊</span>
                  <div className="flex-1">
                    <p className="text-cream font-semibold text-base">The Ocean</p>
                    <p className="text-cream-muted/50 text-xs">Free to start</p>
                  </div>
                  <span
                    className="text-xs px-3 py-1 rounded-full"
                    style={{
                      background: "rgba(79,168,201,0.1)",
                      color: "#4FA8C9",
                      border: "1px solid rgba(79,168,201,0.2)",
                    }}
                  >
                    Free
                  </span>
                </div>
              </div>
            </Reveal>

            {/* Cove card */}
            <Reveal delay={200}>
              <div
                className="rounded-2xl p-5"
                style={{
                  background: "rgba(17,29,56,0.6)",
                  border: "1px solid rgba(201,168,76,0.15)",
                }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🏖️</span>
                  <div className="flex-1">
                    <p className="text-cream font-semibold text-base">The Cove</p>
                    <p className="text-cream-muted/50 text-xs">Earn your way in</p>
                  </div>
                  <span
                    className="text-xs px-3 py-1 rounded-full"
                    style={{
                      background: "rgba(201,168,76,0.1)",
                      color: "#C9A84C",
                      border: "1px solid rgba(201,168,76,0.2)",
                    }}
                  >
                    Invitation
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <p className="text-cream-muted/30 text-xs text-center mt-4 italic">
                Your Shimmer is your only ticket up.
              </p>
            </Reveal>

          </div>
        </div>
      </section>


      {/* ══════════════════════════════════════════════════════════════════
          5. FOOTER CTA — Second email capture
      ════════════════════════════════════════════════════════════════ */}
      <section className="relative px-6 py-32 sm:py-40 overflow-hidden">

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,168,76,0.05) 0%, rgba(212,139,139,0.03) 40%, transparent 70%)",
          }}
        />

        <div className="relative z-10 max-w-sm mx-auto text-center">

          <Reveal>
            <span
              className="text-4xl text-cream block mb-5"
              style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontStyle: "italic" }}
            >
              hana
            </span>
          </Reveal>

          <Reveal delay={100}>
            <p className="text-cream-muted/60 text-sm mb-8">
              Join the waitlist.
            </p>
          </Reveal>

          <Reveal delay={200}>
            {mounted && <WaitlistForm dark />}
          </Reveal>

          <Reveal delay={320}>
            <p className="text-cream-muted/30 text-xs mt-8">
              London, coming soon
            </p>
          </Reveal>

        </div>
      </section>

      {/* ── Footer bar ── */}
      <footer className="border-t border-cream-muted/5 px-6 py-6">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <span className="text-cream-muted/40 text-xs">© 2026 hana</span>
          <span className="text-cream-muted/30 text-xs italic">Why settle for a good match?</span>
        </div>
      </footer>

      {/* ── Global animations ── */}
      <style jsx global>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmerMove {
          0% { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
        @keyframes pulseSoft {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.05); }
        }
      `}</style>
    </div>
  );
}
