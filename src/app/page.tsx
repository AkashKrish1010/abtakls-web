"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Link2,
  Zap,
  BookOpen,
  TrendingUp,
  Users,
  Package,
  Briefcase,
  ChevronRight,
  Star,
  CheckCircle2,
  Code2,
  GitBranch,
} from "lucide-react";
import { challengeTracks, testimonials } from "@/data/mockData";
import dynamic from "next/dynamic";

const Aurora = dynamic(() => import("@/components/Aurora"), { ssr: false });

/* ---------- helpers ---------- */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const { ref, visible } = useReveal();
  useEffect(() => {
    if (!visible) return;
    let v = 0;
    const inc = target / (2000 / 16);
    const t = setInterval(() => {
      v += inc;
      if (v >= target) { setCount(target); clearInterval(t); }
      else setCount(Math.floor(v));
    }, 16);
    return () => clearInterval(t);
  }, [visible, target]);
  return <span ref={ref as React.RefObject<HTMLSpanElement>}>{count.toLocaleString()}{suffix}</span>;
}

/* ---------- Animated word switcher ---------- */
function WordSwitcher() {
  const words = ["Code", "Build", "Ship", "Get Hired"];
  const [idx, setIdx] = useState(0);
  const [fade, setFade] = useState(true);
  useEffect(() => {
    const t = setInterval(() => {
      setFade(false);
      setTimeout(() => { setIdx(p => (p + 1) % words.length); setFade(true); }, 280);
    }, 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <span style={{
      display: "inline-block",
      color: "var(--purple-400)",
      transition: "opacity 0.28s ease, transform 0.28s ease",
      opacity: fade ? 1 : 0,
      transform: fade ? "translateY(0)" : "translateY(-10px)",
    }}>
      {words[idx]}
    </span>
  );
}

/* ---------- Navbar ---------- */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "0 max(24px, calc((100vw - 1200px) / 2))",
      height: "64px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      background: scrolled ? "rgba(10,10,15,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid var(--border-subtle)" : "none",
      transition: "all 0.3s ease",
    }}>
      <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "2px" }}>
        <span style={{ fontFamily: "var(--font-heading), sans-serif", fontWeight: 800, fontSize: "22px", color: "var(--purple-400)" }}>AB</span>
        <span style={{ fontFamily: "var(--font-heading), sans-serif", fontWeight: 800, fontSize: "22px", color: "var(--text-primary)" }}>Talks</span>
      </Link>

      <div className="desktop-nav-links" style={{ display: "flex", alignItems: "center", gap: "24px" }}>
        <a href="#how-it-works" className="nav-link-hide-mobile" style={{ color: "var(--text-secondary)", textDecoration: "none", fontSize: "14px", transition: "color 0.2s" }}
          onMouseEnter={e => (e.currentTarget.style.color = "var(--text-primary)")}
          onMouseLeave={e => (e.currentTarget.style.color = "var(--text-secondary)")}>
          How it works
        </a>
        <a href="#tracks" className="nav-link-hide-mobile" style={{ color: "var(--text-secondary)", textDecoration: "none", fontSize: "14px", transition: "color 0.2s" }}
          onMouseEnter={e => (e.currentTarget.style.color = "var(--text-primary)")}
          onMouseLeave={e => (e.currentTarget.style.color = "var(--text-secondary)")}>
          Tracks
        </a>
        <a href="#testimonials" className="nav-link-hide-mobile" style={{ color: "var(--text-secondary)", textDecoration: "none", fontSize: "14px", transition: "color 0.2s" }}
          onMouseEnter={e => (e.currentTarget.style.color = "var(--text-primary)")}
          onMouseLeave={e => (e.currentTarget.style.color = "var(--text-secondary)")}>
          Stories
        </a>
        <Link href="/dashboard" className="btn-ghost nav-link-hide-mobile" style={{ padding: "8px 16px", fontSize: "13px" }} aria-label="Sign in">
          Sign In
        </Link>
        <Link href="/dashboard" className="btn-primary" style={{ padding: "8px 18px", fontSize: "13px", whiteSpace: "nowrap" }} aria-label="Start the challenge">
          Start Free
        </Link>
      </div>
    </nav>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section id="hero" style={{
      position: "relative",
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
      padding: "80px 24px 60px",
    }}>
      {/* Aurora background */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <Aurora
          colorStops={["#3B0764", "#7C3AED", "#1E3A8A"]}
          amplitude={1.2}
          blend={0.6}
          speed={0.8}
        />
      </div>

      {/* Dark gradient overlay so text is readable */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 1,
        background: "linear-gradient(to bottom, rgba(10,10,15,0.3) 0%, rgba(10,10,15,0.0) 40%, rgba(10,10,15,0.5) 70%, rgba(10,10,15,1) 100%)",
      }} />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 2, maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>

        {/* Pill badge */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "8px",
          background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.4)",
          borderRadius: "100px", padding: "6px 16px", marginBottom: "32px",
          fontSize: "13px", color: "var(--purple-400)", fontWeight: 600,
        }}>
          <Zap size={13} />
          <span>Join 10,000+ students building in public</span>
        </div>

        {/* Headline */}
        <h1 style={{
          fontFamily: "var(--font-heading), sans-serif",
          fontSize: "clamp(3rem, 7vw, 5.5rem)",
          fontWeight: 800, lineHeight: 1.05,
          letterSpacing: "-0.03em", marginBottom: "24px",
        }}>
          <WordSwitcher />
          <br />
          <span style={{ color: "var(--text-primary)" }}>Every Single Day.</span>
        </h1>

        <p style={{
          fontSize: "clamp(1rem, 2vw, 1.25rem)",
          color: "var(--text-secondary)", lineHeight: 1.7,
          maxWidth: "580px", margin: "0 auto 48px",
        }}>
          60 days. One commit. One post. That&apos;s all it takes to go from nobody
          to somebody that companies fight to hire.
        </p>

        {/* CTA row */}
        <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/dashboard" className="btn-primary" style={{ fontSize: "16px", padding: "14px 32px", boxShadow: "0 0 40px rgba(124,58,237,0.4)" }}>
            Start the Challenge
            <ArrowRight size={18} />
          </Link>
          <a href="#how-it-works" className="btn-ghost" style={{ fontSize: "16px", padding: "14px 32px" }}>
            See How It Works
          </a>
        </div>

        {/* Social proof avatars */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", marginTop: "48px" }}>
          <div style={{ display: "flex" }}>
            {["#7C3AED", "#F59E0B", "#10B981", "#0EA5E9", "#EC4899"].map((c, i) => (
              <div key={i} style={{
                width: "32px", height: "32px", borderRadius: "50%",
                background: c, border: "2px solid var(--bg-base)",
                marginLeft: i > 0 ? "-10px" : 0,
              }} />
            ))}
          </div>
          <span style={{ color: "var(--text-secondary)", fontSize: "14px" }}>
            <strong style={{ color: "var(--text-primary)" }}>10,000+</strong> students already building
          </span>
        </div>
      </div>
    </section>
  );
}

/* ---------- Stats ---------- */
function Stats() {
  const { ref, visible } = useReveal();
  const items = [
    { icon: <Users size={24} />, value: 10000, suffix: "+", label: "Students Enrolled" },
    { icon: <Package size={24} />, value: 500, suffix: "+", label: "Projects Shipped" },
    { icon: <Briefcase size={24} />, value: 100, suffix: "+", label: "Hiring Partners" },
  ];
  return (
    <section style={{ background: "var(--bg-surface)", borderTop: "1px solid var(--border-subtle)", borderBottom: "1px solid var(--border-subtle)", padding: "64px 24px" }}>
      <div ref={ref} className="responsive-grid-3col" style={{
        maxWidth: "900px", margin: "0 auto",
        display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px",
      }}>
        {items.map((s, i) => (
          <div key={s.label} className={visible ? "animate-fadeInUp" : ""} style={{
            textAlign: "center", opacity: visible ? undefined : 0,
            animationDelay: `${i * 150}ms`,
          }}>
            <div style={{ color: "var(--purple-400)", display: "flex", justifyContent: "center", marginBottom: "12px" }}>
              {s.icon}
            </div>
            <div className="gradient-text-purple" style={{
              fontFamily: "var(--font-heading), sans-serif",
              fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, marginBottom: "6px",
            }}>
              {visible ? <CountUp target={s.value} suffix={s.suffix} /> : "0"}
            </div>
            <div style={{ color: "var(--text-secondary)", fontSize: "15px" }}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- How It Works ---------- */
function HowItWorks() {
  const { ref, visible } = useReveal();
  const steps = [
    {
      icon: <BookOpen size={28} />,
      title: "Learn",
      description: "Pick your track. Follow a structured daily curriculum built by engineers who&apos;ve been through the hiring grind.",
      step: "01",
    },
    {
      icon: <GitBranch size={28} />,
      title: "Build",
      description: "Commit to GitHub. Ship something real every day — even if it's small. Daily reps compound into a portfolio.",
      step: "02",
    },
    {
      icon: <Link2 size={28} />,
      title: "Post",
      description: "Share on LinkedIn. Build your personal brand. Recruiters find you — you don&apos;t chase them.",
      step: "03",
    },
  ];

  return (
    <section id="how-it-works" style={{ padding: "100px 24px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div ref={ref} style={{ textAlign: "center", marginBottom: "64px" }}>
          <p style={{ color: "var(--purple-400)", fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
            The Framework
          </p>
          <h2 style={{
            fontFamily: "var(--font-heading), sans-serif",
            fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, marginBottom: "16px",
          }}>
            Three things. Every day.
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "17px", maxWidth: "520px", margin: "0 auto" }}>
            Simple enough to do on a weeknight. Consistent enough to transform your career.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
          {steps.map((s, i) => (
            <div key={s.title} className={`glass-card ${visible ? "animate-fadeInUp" : ""}`} style={{
              padding: "36px 32px", opacity: visible ? undefined : 0,
              animationDelay: `${i * 150}ms`, position: "relative", overflow: "hidden",
            }}>
              <div style={{
                position: "absolute", top: "20px", right: "24px",
                fontFamily: "var(--font-heading), sans-serif",
                fontSize: "60px", fontWeight: 800,
                color: "rgba(124,58,237,0.06)", lineHeight: 1,
              }}>
                {s.step}
              </div>
              <div style={{
                width: "52px", height: "52px", borderRadius: "14px",
                background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.3)",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "var(--purple-400)", marginBottom: "20px",
              }}>
                {s.icon}
              </div>
              <h3 style={{ fontFamily: "var(--font-heading), sans-serif", fontSize: "22px", fontWeight: 700, marginBottom: "10px" }}>
                {s.title}
              </h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "15px", lineHeight: 1.7 }}>
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Tracks ---------- */
function Tracks() {
  const { ref, visible } = useReveal();

  const diffIcon = (d: string) => {
    if (d === "Beginner") return { cls: "badge-green", label: "Beginner" };
    if (d === "Intermediate") return { cls: "badge-amber", label: "Intermediate" };
    return { cls: "badge-red", label: "Advanced" };
  };

  const trackIcons = [<Code2 key="c" size={24} />, <Zap key="z" size={24} />, <TrendingUp key="t" size={24} />, <GitBranch key="g" size={24} />];

  return (
    <section id="tracks" style={{ padding: "100px 24px", background: "var(--bg-surface)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div ref={ref} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "56px", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <p style={{ color: "var(--purple-400)", fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
              Challenges
            </p>
            <h2 style={{ fontFamily: "var(--font-heading), sans-serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800 }}>
              Pick Your Track
            </h2>
          </div>
          <p style={{ color: "var(--text-secondary)", fontSize: "16px", maxWidth: "360px" }}>
            Every track is built around one principle: show up, ship, repeat.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px" }}>
          {challengeTracks.map((track, i) => {
            const diff = diffIcon(track.difficulty);
            return (
              <div key={track.id} className={`glass-card ${visible ? "animate-fadeInUp" : ""}`} style={{
                padding: "28px", opacity: visible ? undefined : 0,
                animationDelay: `${i * 100}ms`, position: "relative",
                border: track.isPopular ? "1px solid rgba(124,58,237,0.4)" : undefined,
              }}>
                {track.isPopular && (
                  <div style={{
                    position: "absolute", top: "-1px", right: "20px",
                    background: "var(--amber-500)", color: "#000",
                    fontSize: "10px", fontWeight: 700, padding: "4px 12px",
                    borderRadius: "0 0 8px 8px", letterSpacing: "0.06em",
                    display: "flex", alignItems: "center", gap: "4px",
                  }}>
                    <Star size={10} fill="currentColor" /> MOST POPULAR
                  </div>
                )}

                <div style={{
                  width: "48px", height: "48px", borderRadius: "12px",
                  background: `${track.color}20`, border: `1px solid ${track.color}40`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: track.color, marginBottom: "16px",
                }}>
                  {trackIcons[i]}
                </div>

                <h3 style={{ fontFamily: "var(--font-heading), sans-serif", fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>
                  {track.name}
                </h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "14px", lineHeight: 1.65, marginBottom: "20px" }}>
                  {track.description}
                </p>

                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "20px" }}>
                  <span className={`badge ${diff.cls}`}>{diff.label}</span>
                  <span className="badge badge-gray">{track.duration}</span>
                  <span className="badge badge-gray">
                    <Users size={10} style={{ marginRight: "4px" }} />
                    {track.enrolledCount.toLocaleString()}
                  </span>
                </div>

                <Link href="/dashboard" className="btn-primary" style={{
                  width: "100%", justifyContent: "center", fontSize: "14px", padding: "12px",
                  background: track.isPopular ? "var(--purple-600)" : "var(--bg-elevated)",
                  border: track.isPopular ? "none" : "1px solid var(--border-default)",
                  color: "var(--text-primary)",
                }} aria-label={`Enroll in ${track.name}`}>
                  Enroll Now
                  <ChevronRight size={16} />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Streak Showcase ---------- */
function StreakShowcase() {
  const { ref, visible } = useReveal();
  const dreamStreak = Array.from({ length: 60 }, (_, i) => i + 1);

  return (
    <section style={{ padding: "100px 24px" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <div ref={ref} className="responsive-grid-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "center" }}>
          <div>
            <p style={{ color: "var(--amber-400)", fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
              Your Journey Visualized
            </p>
            <h2 style={{
              fontFamily: "var(--font-heading), sans-serif",
              fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 800, lineHeight: 1.2, marginBottom: "20px",
            }}>
              Your 60 days will look like this.
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "16px", lineHeight: 1.7, marginBottom: "32px" }}>
              Every purple square is a day you showed up. Every gap is a lesson.
              The goal isn&apos;t perfection — it&apos;s consistency.
            </p>
            <Link href="/dashboard" className="btn-primary" style={{ fontSize: "15px" }}>
              Start Building
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className={`glass-card ${visible ? "animate-fadeInUp" : ""}`} style={{ padding: "28px", opacity: visible ? undefined : 0 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {dreamStreak.map((d) => (
                <div key={d} className="heatmap-cell completed"
                  title={`Day ${d}`}
                  style={{ opacity: 0.5 + (d / 60) * 0.5 }}
                />
              ))}
            </div>
            <div style={{ marginTop: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: "var(--text-muted)", fontSize: "12px" }}>Day 1</span>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <CheckCircle2 size={14} color="var(--green-400)" />
                <span style={{ color: "var(--green-400)", fontSize: "12px", fontWeight: 600 }}>60 / 60 complete</span>
              </div>
              <span style={{ color: "var(--text-muted)", fontSize: "12px" }}>Day 60</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */
function Testimonials() {
  const { ref, visible } = useReveal();

  return (
    <section id="testimonials" style={{ padding: "100px 24px", background: "var(--bg-surface)", overflow: "hidden" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div ref={ref} style={{ textAlign: "center", marginBottom: "64px" }}>
          <p style={{ color: "var(--purple-400)", fontSize: "13px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
            Proof
          </p>
          <h2 style={{ fontFamily: "var(--font-heading), sans-serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 800, marginBottom: "16px" }}>
            Students who shipped.
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "17px" }}>
            These aren&apos;t testimonials. These are transformations.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "20px" }}>
          {testimonials.map((t, i) => (
            <div key={t.id} className={`glass-card ${visible ? "animate-fadeInUp" : ""}`} style={{
              padding: "28px", opacity: visible ? undefined : 0,
              animationDelay: `${i * 80}ms`,
            }}>
              {/* Before / After */}
              <div style={{ display: "flex", gap: "6px", marginBottom: "16px", flexWrap: "wrap" }}>
                <span style={{
                  background: "rgba(239,68,68,0.1)", color: "var(--red-400)",
                  padding: "3px 10px", borderRadius: "6px", fontSize: "11px", fontWeight: 600,
                }}>
                  Before: {t.before}
                </span>
                <span style={{
                  background: "rgba(16,185,129,0.1)", color: "var(--green-400)",
                  padding: "3px 10px", borderRadius: "6px", fontSize: "11px", fontWeight: 600,
                }}>
                  After: {t.after}
                </span>
              </div>

              <p style={{ color: "var(--text-secondary)", fontSize: "14px", lineHeight: 1.75, marginBottom: "24px", fontStyle: "italic" }}>
                &ldquo;{t.quote}&rdquo;
              </p>

              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <Image src={t.avatar} alt={t.name} width={40} height={40} style={{ borderRadius: "50%" }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: "14px" }}>{t.name}</div>
                  <div style={{ color: "var(--text-muted)", fontSize: "12px" }}>{t.college}</div>
                </div>
                {t.company && (
                  <span className="badge badge-purple" style={{ fontSize: "11px" }}>{t.company}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Final CTA ---------- */
function FinalCTA() {
  const { ref, visible } = useReveal();
  return (
    <section ref={ref} style={{ padding: "120px 24px", textAlign: "center", position: "relative", overflow: "hidden" }}>
      <div style={{
        position: "absolute", inset: 0,
        background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(124,58,237,0.12) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{ position: "relative", zIndex: 1, maxWidth: "680px", margin: "0 auto" }}>
        <h2 className={visible ? "animate-fadeInUp" : ""} style={{
          fontFamily: "var(--font-heading), sans-serif",
          fontSize: "clamp(2.2rem, 5vw, 3.8rem)", fontWeight: 800, lineHeight: 1.1,
          marginBottom: "20px", opacity: visible ? undefined : 0,
        }}>
          60 days from now,{" "}
          <span className="gradient-text-purple">you could be different.</span>
        </h2>
        <p className={visible ? "animate-fadeInUp delay-200" : ""} style={{
          color: "var(--text-secondary)", fontSize: "18px", lineHeight: 1.7,
          marginBottom: "48px", opacity: visible ? undefined : 0,
        }}>
          No fluff. No theory without practice. Just daily reps — building
          the habit of shipping.
        </p>
        <Link href="/dashboard" className={`btn-primary ${visible ? "animate-fadeInUp delay-400" : ""}`} style={{
          fontSize: "17px", padding: "16px 40px",
          opacity: visible ? undefined : 0,
          boxShadow: "0 0 60px rgba(124,58,237,0.5)",
        }} aria-label="Start the challenge">
          I&apos;m Ready. Start the Challenge.
          <ArrowRight size={20} />
        </Link>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer style={{
      padding: "48px 24px", borderTop: "1px solid var(--border-subtle)",
      background: "var(--bg-surface)",
    }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "24px" }}>
        <div>
          <div style={{ marginBottom: "6px" }}>
            <span style={{ fontFamily: "var(--font-heading), sans-serif", fontWeight: 800, fontSize: "20px", color: "var(--purple-400)" }}>AB</span>
            <span style={{ fontFamily: "var(--font-heading), sans-serif", fontWeight: 800, fontSize: "20px" }}>Talks</span>
          </div>
          <p style={{ color: "var(--text-muted)", fontSize: "13px" }}>Build in public. Ship daily. Get hired.</p>
        </div>
        <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
          <a href="https://github.com/abtalks" target="_blank" rel="noopener noreferrer"
            style={{ color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "6px", textDecoration: "none", fontSize: "13px", transition: "color 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--text-primary)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}>
            <Code2 size={16} /> GitHub
          </a>
          <a href="https://linkedin.com/company/abtalks" target="_blank" rel="noopener noreferrer"
            style={{ color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "6px", textDecoration: "none", fontSize: "13px", transition: "color 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--text-primary)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}>
            <Link2 size={16} /> LinkedIn
          </a>
          <a href="mailto:hello@abtalks.in"
            style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "13px", transition: "color 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--text-primary)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}>
            hello@abtalks.in
          </a>
        </div>
        <p style={{ color: "var(--text-muted)", fontSize: "12px" }}>
          © 2025 ABTalks. Made for Indian college students.
        </p>
      </div>
    </footer>
  );
}

/* ---------- Page ---------- */
export default function LandingPage() {
  return (
    <main style={{ background: "var(--bg-base)" }}>
      <Navbar />
      <Hero />
      <Stats />
      <HowItWorks />
      <Tracks />
      <StreakShowcase />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </main>
  );
}
