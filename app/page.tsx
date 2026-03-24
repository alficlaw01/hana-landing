"use client";

import { useState, useEffect, useRef } from "react";

// ─── Animation hook ──────────────────────────────────────────────────────────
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

// ─── Reveal wrapper ───────────────────────────────────────────────────────────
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
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.8s ease-out ${delay}ms, transform 0.8s ease-out ${delay}ms`,
      }}
      className={`${className}`}
    >
      {children}
    </div>
  );
}

// ─── Gold shimmer text ─────────────────────────────────────────────────────────
function ShimmerText({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`shimmer-text ${className}`}
      style={{ backgroundSize: "200% auto" }}
    >
      {children}
    </span>
  );
}

// ─── Social proof counter ──────────────────────────────────────────────────────
function WaitlistCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/waitlist-count")
      .then((r) => r.json())
      .then((d) => setCount(d.count))
      .catch(() => setCount(2400));
  }, []);

  return (
    <span>
      {count !== null ? count.toLocaleString() : "2,400"}+ people on the waitlist
    </span>
  );
}

// ─── Waitlist form ─────────────────────────────────────────────────────────────
function WaitlistForm({
  referralCode,
}: {
  referralCode?: string;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "existing" | "error"
  >("idle");
  const [position, setPosition] = useState<number | null>(null);
  const [userCode, setUserCode] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setErrorMsg("Please enter a valid email.");
      return;
    }
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, referral_code: referralCode }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong.");
        return;
      }

      setPosition(data.position);
      setUserCode(data.referral_code);
      setStatus(data.existing ? "existing" : "success");
    } catch {
      setStatus("error");
      setErrorMsg("Could not connect. Please try again.");
    }
  }

  if (status === "success" || status === "existing") {
    const shareText = `I just joined the Hana waitlist 🪷 Your AI finds your person — join me:`;
    const shareUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/?ref=${userCode}`
        : `https://hana.dating/?ref=${userCode}`;

    return (
      <div className="text-center py-4 space-y-4">
        <div className="inline-flex items-center gap-2 bg-navy-light border border-rose/20 rounded-full px-6 py-3">
          <span className="text-rose text-lg">🌸</span>
          <div className="text-left">
            <p className="text-cream text-sm font-medium">
              You&apos;re #{position?.toLocaleString()} on the list
            </p>
            {status === "success" && (
              <p className="text-cream-muted text-xs">
                Share to move up:{" "}
                <span className="text-rose font-mono text-xs">{userCode}</span>
              </p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-cream-muted text-xs">
            Invite 3 friends, jump 500 spots
          </p>
          <div className="flex gap-2 justify-center">
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-navy-light border border-rose/20 hover:border-rose/50 text-cream text-xs px-4 py-2.5 rounded-full transition-all text-center font-medium"
            >
              Share on X
            </a>
            <button
              onClick={() => {
                navigator.clipboard.writeText(`${shareUrl}`);
              }}
              className="flex-1 bg-rose hover:bg-rose-dark text-white text-xs px-4 py-2.5 rounded-full transition-all font-medium"
            >
              Copy link
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-sm mx-auto">
      <div className="flex flex-col gap-3">
        <input
          type="email"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={status === "loading"}
          className="w-full px-5 py-3.5 rounded-full bg-navy-light border border-cream-muted/20 text-cream placeholder-cream-muted text-sm focus:border-rose transition-colors disabled:opacity-50"
          required
        />
        {errorMsg && (
          <p className="text-rose-light text-xs text-center">{errorMsg}</p>
        )}
        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full bg-rose hover:bg-rose-dark text-white font-semibold px-8 py-3.5 rounded-full text-sm transition-all duration-200 hover:shadow-xl hover:shadow-rose/20 active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {status === "loading" ? (
            <>
              <span className="animate-pulse">Joining...</span>
            </>
          ) : (
            "Join the waitlist"
          )}
        </button>
      </div>
    </form>
  );
}

// ─── Step card ────────────────────────────────────────────────────────────────
function StepCard({
  number,
  title,
  body,
  accent,
}: {
  number: string;
  title: string;
  body: string;
  accent: "rose" | "gold" | "teal";
}) {
  const borderColors = {
    rose: "border-rose/30",
    gold: "border-gold/30",
    teal: "border-teal/30",
  };
  const textColors = {
    rose: "text-rose",
    gold: "text-gold",
    teal: "text-teal",
  };
  const bgColors = {
    rose: "bg-rose/10",
    gold: "bg-gold/10",
    teal: "bg-teal/10",
  };

  return (
    <div
      className={`flex gap-5 items-start p-5 rounded-2xl border ${borderColors[accent]} ${bgColors[accent]}`}
    >
      <div
        className={`shrink-0 w-10 h-10 rounded-full ${bgColors[accent]} border ${borderColors[accent]} flex items-center justify-center`}
      >
        <span className={`font-semibold ${textColors[accent]} text-sm`}>
          {number}
        </span>
      </div>
      <div>
        <p className="text-cream font-semibold text-base mb-1.5">{title}</p>
        <p className="text-cream-muted text-sm leading-relaxed">{body}</p>
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function HanaLanding() {
  // Read referral code from URL on mount
  const [referralCode, setReferralCode] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const params = new URLSearchParams(window.location.search);
    const ref = params.get("ref");
    if (ref) setReferralCode(ref);
  }, []);

  return (
    <div className="min-h-screen bg-navy overflow-x-hidden">
      {/* ── Nav ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-navy/80 backdrop-blur-md border-b border-cream-muted/10">
        <div className="flex items-center gap-2">
          <span className="text-xl font-semibold tracking-wide text-cream">
            hana
          </span>
          <span className="text-xs text-cream-muted/60 font-normal">
            · dating
          </span>
        </div>
        <a
          href="#waitlist"
          className="text-xs font-semibold text-navy bg-rose hover:bg-rose-dark px-5 py-2 rounded-full transition-all"
        >
          Join waitlist
        </a>
      </nav>

      {/* ══════════════════════════════════════════════════════════════════════
          1. HERO
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 pb-16 overflow-hidden">
        {/* Background glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 35%, rgba(201,168,76,0.07) 0%, rgba(79,168,201,0.04) 40%, transparent 70%)",
          }}
        />

        {/* Floating orb accents */}
        <div
          className="absolute pointer-events-none rounded-full"
          style={{
            top: "15%",
            left: "8%",
            width: 200,
            height: 200,
            background:
              "radial-gradient(circle, rgba(212,139,139,0.08) 0%, transparent 70%)",
            animation: "float 10s ease-in-out infinite",
          }}
        />
        <div
          className="absolute pointer-events-none rounded-full"
          style={{
            top: "25%",
            right: "5%",
            width: 150,
            height: 150,
            background:
              "radial-gradient(circle, rgba(79,168,201,0.07) 0%, transparent 70%)",
            animation: "float 8s ease-in-out infinite reverse 2s",
          }}
        />
        <div
          className="absolute pointer-events-none rounded-full"
          style={{
            bottom: "20%",
            left: "3%",
            width: 180,
            height: 180,
            background:
              "radial-gradient(circle, rgba(201,168,76,0.05) 0%, transparent 70%)",
            animation: "float 12s ease-in-out infinite 1s",
          }}
        />

        {/* Content */}
        <div className="relative z-10 text-center max-w-lg mx-auto">
          {/* Tag label */}
          <div
            className="inline-flex items-center gap-2 border border-rose/30 rounded-full px-4 py-1.5 mb-10"
            style={{
              animation: "fadeUp 0.8s ease-out both",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-rose animate-pulse" />
            <span className="text-rose text-xs font-medium tracking-wider uppercase">
              AI-native dating
            </span>
          </div>

          {/* Headline */}
          <div style={{ animation: "fadeUp 0.8s ease-out 0.1s both" }}>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-cream leading-[1.05] mb-6 tracking-tight">
              Your AI finds
              <br />
              <ShimmerText className="text-5xl sm:text-6xl lg:text-7xl font-bold">
                your person.
              </ShimmerText>
            </h1>
          </div>

          {/* Subtext */}
          <div style={{ animation: "fadeUp 0.8s ease-out 0.2s both" }}>
            <p className="text-cream-muted text-lg sm:text-xl leading-relaxed mb-10 max-w-sm mx-auto">
              Build your{" "}
              <span className="text-gold font-medium">Shimmer</span>. Let it
              find your match.
            </p>
          </div>

          {/* CTA */}
          <div style={{ animation: "fadeUp 0.8s ease-out 0.3s both" }}>
            <WaitlistForm referralCode={referralCode || undefined} />
          </div>

          {/* Social proof */}
          <div
            className="mt-6"
            style={{ animation: "fadeUp 0.8s ease-out 0.5s both" }}
          >
            {mounted && <WaitlistCounter />}
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{ animation: "fadeUp 1s ease-out 1s both" }}
        >
          <div className="w-px h-10 bg-gradient-to-b from-cream-muted/30 to-transparent" />
        </div>
      </section>

      <div className="section-divider mx-6" />

      {/* ══════════════════════════════════════════════════════════════════════
          2. HOW IT WORKS
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="relative px-6 py-24 sm:py-32 overflow-hidden">
        {/* Teal background glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(79,168,201,0.05) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 max-w-md mx-auto">
          <Reveal>
            <p className="text-teal text-xs font-semibold tracking-[0.25em] uppercase mb-4 text-center">
              How it works
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-cream text-center leading-tight mb-12">
              Three steps to
              <br />
              <span className="text-teal">someone worth meeting.</span>
            </h2>
          </Reveal>

          <div className="space-y-5">
            <Reveal delay={100}>
              <StepCard
                number="01"
                title="Bring Your AI"
                body="Hana builds your AI twin from a real conversation. Your values, your dealbreakers, your vibe. Not a profile — a mirror."
                accent="teal"
              />
            </Reveal>
            <div className="ml-5 w-px h-6 bg-gradient-to-b from-teal/20 to-transparent" />
            <Reveal delay={220}>
              <StepCard
                number="02"
                title="Build your Shimmer"
                body="Your AI meets theirs. Together they explore compatibility deeply — months of texting, compressed into intelligent conversation."
                accent="gold"
              />
            </Reveal>
            <div className="ml-5 w-px h-6 bg-gradient-to-b from-gold/20 to-transparent" />
            <Reveal delay={340}>
              <StepCard
                number="03"
                title="Your Shimmer finds your match"
                body="When Hana is confident, it presents you with a match — and a planned date. You just say yes and show up."
                accent="rose"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <div className="section-divider mx-6" />

      {/* ══════════════════════════════════════════════════════════════════════
          3. THE DAILY DROP
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="relative px-6 py-24 sm:py-32 overflow-hidden">
        {/* Gold shimmer glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(201,168,76,0.06) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 max-w-md mx-auto text-center">
          <Reveal>
            {/* Clock icon */}
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gold/10 border border-gold/20 mb-8">
              <span className="text-2xl">🌙</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-cream leading-tight mb-4">
              The Daily Drop.
            </h2>
            <p className="text-cream-muted text-base leading-relaxed mb-8 max-w-xs mx-auto">
              Every evening at 7pm, your Shimmer shows you who it found. One
              person. Carefully chosen. Ready to meet.
            </p>

            {/* Mock drop card */}
            <div className="shimmer-card rounded-2xl p-5 text-left space-y-4 max-w-xs mx-auto">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                <span className="text-gold text-xs font-medium tracking-wider uppercase">
                  tonight&apos;s drop · 7:00 PM
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-teal/20 border border-teal/30 flex items-center justify-center shrink-0">
                  <span className="text-teal font-bold text-lg">M</span>
                </div>
                <div>
                  <p className="text-cream font-semibold">Marcus, 31</p>
                  <p className="text-cream-muted text-sm">Film director · Shoreditch</p>
                </div>
                <div className="ml-auto text-right">
                  <span className="text-gold font-bold text-lg">97</span>
                  <p className="text-gold/60 text-[10px]">match</p>
                </div>
              </div>

              <p className="text-cream-muted text-xs leading-relaxed">
                Both night owls. Both get lost in music. Both tired of apps.
              </p>

              <div className="flex gap-2">
                <button className="flex-1 py-2.5 rounded-xl border border-cream-muted/20 text-cream-muted text-xs font-medium">
                  Not yet
                </button>
                <button className="flex-1 py-2.5 rounded-xl bg-gold hover:bg-gold-light text-navy text-xs font-semibold transition-colors">
                  I&apos;m in
                </button>
              </div>
            </div>

            <p className="text-cream-muted/50 text-xs mt-6 italic">
              No notifications. No pressure. Just a quiet moment, once a day.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="section-divider mx-6" />

      {/* ══════════════════════════════════════════════════════════════════════
          4. OCEAN & COVE
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="relative px-6 py-24 sm:py-32 overflow-hidden">
        {/* Ocean teal glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 30% 60%, rgba(79,168,201,0.07) 0%, transparent 60%), radial-gradient(ellipse 40% 40% at 70% 40%, rgba(212,139,139,0.05) 0%, transparent 60%)",
          }}
        />

        <div className="relative z-10 max-w-md mx-auto">
          <Reveal>
            <p className="text-teal text-xs font-semibold tracking-[0.25em] uppercase mb-4 text-center">
              Membership
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-cream leading-tight mb-12 text-center">
              Start in the Ocean.
              <br />
              <span className="text-teal">Earn your way to the Cove.</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-5">
            <Reveal delay={100}>
              <div className="relative rounded-2xl overflow-hidden p-6 border border-teal/20 bg-navy-light">
                {/* Ocean wave decoration */}
                <div
                  className="absolute top-0 right-0 w-32 h-32 pointer-events-none opacity-10"
                  style={{
                    background:
                      "radial-gradient(circle at 80% 20%, rgba(79,168,201,0.8) 0%, transparent 60%)",
                  }}
                />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">🌊</span>
                    <h3 className="text-xl font-bold text-cream">The Ocean</h3>
                    <span className="ml-auto text-xs text-teal border border-teal/30 rounded-full px-2.5 py-0.5">
                      Free
                    </span>
                  </div>
                  <p className="text-cream-muted text-sm leading-relaxed mb-4">
                    Everyone starts here. Your Shimmer meets other Shimmers.
                    Every evening, you see who your AI found. Accept the match
                    or wait for tomorrow.
                  </p>
                  <ul className="space-y-2">
                    {[
                      "Daily Drop at 7pm",
                      "Your AI does the searching",
                      "Meet in the Ocean (group intro)",
                    ].map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2 text-cream-muted text-sm"
                      >
                        <span className="text-teal text-xs">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal delay={220}>
              <div className="relative rounded-2xl overflow-hidden p-6 border border-gold/30 bg-navy-light">
                {/* Gold shimmer decoration */}
                <div
                  className="absolute top-0 right-0 w-32 h-32 pointer-events-none opacity-10"
                  style={{
                    background:
                      "radial-gradient(circle at 80% 20%, rgba(201,168,76,0.8) 0%, transparent 60%)",
                  }}
                />
                <div className="absolute top-3 right-3">
                  <span className="text-xs text-gold border border-gold/30 rounded-full px-2.5 py-0.5">
                    Invitation only
                  </span>
                </div>
                <div className="relative">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">🏖️</span>
                    <h3 className="text-xl font-bold text-cream">The Cove</h3>
                  </div>
                  <p className="text-cream-muted text-sm leading-relaxed mb-4">
                    Hana invites members who&apos;ve built genuine connections.
                    Smaller, more intentional. Private dates your AI helped
                    plan.
                  </p>
                  <ul className="space-y-2">
                    {[
                      "Private 1-on-1 introductions",
                      "Your AI plans the date",
                      "Curated by Hana — no browsing",
                      "Invite only — earn your way in",
                    ].map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2 text-cream-muted text-sm"
                      >
                        <span className="text-gold text-xs">✦</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal delay={340}>
              <div className="bg-navy-light/50 border border-cream-muted/10 rounded-2xl p-5 text-center">
                <p className="text-cream-muted text-sm">
                  The Ocean is free. The Cove is earned.{" "}
                  <span className="text-gold">
                    Your Shimmer is your only ticket up.
                  </span>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="section-divider mx-6" />

      {/* ══════════════════════════════════════════════════════════════════════
          5. SOCIAL PROOF + REFERRAL
      ══════════════════════════════════════════════════════════════════════ */}
      <section className="relative px-6 py-24 sm:py-28 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(212,139,139,0.05) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 max-w-md mx-auto text-center">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-cream leading-tight mb-4">
              Move up the list.
            </h2>
            <p className="text-cream-muted text-base leading-relaxed mb-8 max-w-xs mx-auto">
              Share your referral link. Every 3 friends who join bumps you 500
              spots closer to the front.
            </p>
          </Reveal>

          <Reveal delay={150}>
            <div className="shimmer-card rounded-2xl p-6 mb-6">
              <div className="flex items-center justify-center gap-6 mb-5">
                <div className="text-center">
                  <p className="text-gold font-bold text-3xl">3</p>
                  <p className="text-cream-muted text-xs mt-1">friends</p>
                </div>
                <div className="text-cream-muted/30 text-2xl">→</div>
                <div className="text-center">
                  <p className="text-rose font-bold text-3xl">500</p>
                  <p className="text-cream-muted text-xs mt-1">spots up</p>
                </div>
              </div>
              <p className="text-cream-muted text-sm">
                Share after you join — your unique link is waiting on the next
                page.
              </p>
            </div>
          </Reveal>

          <Reveal delay={250}>
            {mounted && <WaitlistCounter />}
          </Reveal>
        </div>
      </section>

      <div className="section-divider mx-6" />

      {/* ══════════════════════════════════════════════════════════════════════
          6. FOOTER CTA
      ══════════════════════════════════════════════════════════════════════ */}
      <section
        id="waitlist"
        className="relative px-6 py-24 sm:py-32 overflow-hidden"
      >
        {/* Decorative glows */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,168,76,0.05) 0%, rgba(212,139,139,0.04) 40%, transparent 70%)",
          }}
        />
        <div
          className="absolute pointer-events-none rounded-full"
          style={{
            top: "10%",
            left: "10%",
            width: 200,
            height: 200,
            background:
              "radial-gradient(circle, rgba(212,139,139,0.06) 0%, transparent 70%)",
            animation: "float 9s ease-in-out infinite",
          }}
        />
        <div
          className="absolute pointer-events-none rounded-full"
          style={{
            bottom: "10%",
            right: "10%",
            width: 180,
            height: 180,
            background:
              "radial-gradient(circle, rgba(201,168,76,0.05) 0%, transparent 70%)",
            animation: "float 11s ease-in-out infinite reverse 1s",
          }}
        />

        <div className="relative z-10 max-w-sm mx-auto text-center">
          <Reveal>
            {/* Hana logo mark */}
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-navy-light border border-gold/30 mb-8 gold-glow">
              <span className="text-2xl">🪷</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-cream leading-tight mb-4">
              Ready to meet
              <br />
              <ShimmerText>your person?</ShimmerText>
            </h2>
            <p className="text-cream-muted text-sm leading-relaxed mb-10 max-w-xs mx-auto">
              Join the waitlist. The AI is already learning who you are.
            </p>
          </Reveal>

          <Reveal delay={150}>
            <WaitlistForm referralCode={referralCode || undefined} />
          </Reveal>

          <Reveal delay={300}>
            <p className="text-cream-muted/50 text-xs mt-8">
              No spam. No swiping. Just your Shimmer, working in the background.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-cream-muted/10 px-6 py-8">
        <div className="max-w-md mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-cream-muted/60 text-sm font-semibold">
            hana
          </span>
          <p className="text-cream-muted/40 text-xs">
            © 2026 Hana · London, UK
          </p>
          <p className="text-cream-muted/40 text-xs italic">
            Why settle for a good match?
          </p>
        </div>
      </footer>

      {/* ── Global styles ── */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-18px); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
