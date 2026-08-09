"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Zap,
  Trophy,
  User,
  Flame,
  Clock,
  CheckCircle2,
  Target,
  Calendar,
  TrendingUp,
  ChevronDown,
  Lock,
  ArrowRight,
  BarChart3,
  Medal,
  Award,
  LogOut,
  Settings,
  Bell,
} from "lucide-react";
import {
  currentUser,
  streakData,
  leaderboard,
  consistencyScore,
  type DayStatus,
} from "@/data/mockData";

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

/* ── Mobile Bottom Nav ── */
function MobileBottomNav({ active }: { active: string }) {
  const items = [
    { id: "dashboard", icon: <LayoutDashboard size={20} />, label: "Home", href: "/dashboard" },
    { id: "challenge", icon: <Zap size={20} />, label: "Challenge", href: "/day/18" },
    { id: "leaderboard", icon: <Trophy size={20} />, label: "Ranks", href: "/dashboard" },
    { id: "profile", icon: <User size={20} />, label: "Profile", href: "/dashboard" },
  ];
  return (
    <nav className="mobile-bottom-nav" role="navigation" aria-label="Mobile navigation">
      {items.map(item => (
        <Link key={item.id} href={item.href}
          className={`mobile-bottom-nav-item${active === item.id ? " active" : ""}`}
          aria-current={active === item.id ? "page" : undefined}>
          {item.icon}
          <span>{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}

/* ── Desktop Sidebar ── */
function Sidebar({ active }: { active: string }) {
  const navItems = [
    { id: "dashboard", icon: <LayoutDashboard size={18} />, label: "Dashboard", href: "/dashboard" },
    { id: "challenge", icon: <Zap size={18} />, label: "Today's Challenge", href: "/day/18" },
    { id: "leaderboard", icon: <Trophy size={18} />, label: "Leaderboard", href: "/dashboard" },
    { id: "profile", icon: <User size={18} />, label: "Profile", href: "/dashboard" },
  ];
  return (
    <aside className="app-sidebar" style={{
      width: "240px", flexShrink: 0,
      borderRight: "1px solid var(--border-subtle)",
      background: "var(--bg-surface)",
      flexDirection: "column",
      position: "sticky", top: 0, height: "100vh", overflowY: "auto",
    }}>
      <div style={{ padding: "24px 20px 20px", borderBottom: "1px solid var(--border-subtle)" }}>
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center" }}>
          <span style={{ fontFamily: "var(--font-heading), sans-serif", fontWeight: 800, fontSize: "22px", color: "var(--purple-400)" }}>AB</span>
          <span style={{ fontFamily: "var(--font-heading), sans-serif", fontWeight: 800, fontSize: "22px", color: "var(--text-primary)" }}>Talks</span>
        </Link>
        <div style={{ marginTop: "4px", display: "flex", alignItems: "center", gap: "6px" }}>
          <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: "var(--amber-500)", animation: "pulse-glow 2s ease-in-out infinite" }} />
          <span style={{ fontSize: "11px", color: "var(--amber-400)", fontWeight: 600 }}>60-Day Challenge</span>
        </div>
      </div>
      <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", gap: "12px" }}>
        <Image src={currentUser.avatar} alt={currentUser.name} width={40} height={40}
          style={{ borderRadius: "50%", border: "2px solid var(--purple-600)", flexShrink: 0 }} />
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: "14px", fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{currentUser.name}</div>
          <div style={{ fontSize: "11px", color: "var(--text-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{currentUser.college}</div>
        </div>
      </div>
      <nav style={{ flex: 1, padding: "12px" }}>
        <p style={{ fontSize: "10px", fontWeight: 700, color: "var(--text-muted)", letterSpacing: "0.1em", textTransform: "uppercase", padding: "4px 8px 8px" }}>Navigation</p>
        {navItems.map(item => {
          const isActive = active === item.id;
          return (
            <Link key={item.id} href={item.href} style={{
              display: "flex", alignItems: "center", gap: "10px",
              padding: "10px 12px", borderRadius: "10px", marginBottom: "2px",
              textDecoration: "none",
              background: isActive ? "rgba(124,58,237,0.12)" : "transparent",
              color: isActive ? "var(--purple-400)" : "var(--text-secondary)",
              fontSize: "14px", fontWeight: isActive ? 600 : 400,
              transition: "all 0.15s ease",
              border: isActive ? "1px solid rgba(124,58,237,0.2)" : "1px solid transparent",
            }}
              onMouseEnter={e => { if (!isActive) { (e.currentTarget as HTMLElement).style.background = "var(--bg-elevated)"; (e.currentTarget as HTMLElement).style.color = "var(--text-primary)"; } }}
              onMouseLeave={e => { if (!isActive) { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)"; } }}>
              {item.icon} {item.label}
            </Link>
          );
        })}
      </nav>
      <div style={{ padding: "12px 20px", margin: "0 12px 12px", borderRadius: "12px", background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
          <Flame size={16} color="var(--amber-400)" />
          <span style={{ fontSize: "13px", fontWeight: 700, color: "var(--amber-400)" }}>{currentUser.currentStreak}-day streak</span>
        </div>
        <p style={{ fontSize: "11px", color: "var(--text-muted)", lineHeight: 1.4 }}>Submit today to keep it going</p>
      </div>
      <div style={{ padding: "12px", borderTop: "1px solid var(--border-subtle)" }}>
        {[{ icon: <Settings size={15} />, label: "Settings" }, { icon: <LogOut size={15} />, label: "Sign out" }].map(b => (
          <button key={b.label} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "9px 12px", width: "100%", background: "none", border: "none", borderRadius: "8px", color: "var(--text-muted)", fontSize: "13px", cursor: "pointer", fontFamily: "inherit", transition: "all 0.15s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "var(--bg-elevated)"; (e.currentTarget as HTMLElement).style.color = "var(--text-primary)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "none"; (e.currentTarget as HTMLElement).style.color = "var(--text-muted)"; }}>
            {b.icon} {b.label}
          </button>
        ))}
      </div>
    </aside>
  );
}

/* ── Progress Ring ── */
function ProgressRing({ completed, total }: { completed: number; total: number }) {
  const [animated, setAnimated] = useState(false);
  const pct = Math.round((completed / total) * 100);
  const radius = 54;
  const circ = 2 * Math.PI * radius;
  const offset = animated ? circ - (pct / 100) * circ : circ;
  useEffect(() => { const t = setTimeout(() => setAnimated(true), 300); return () => clearTimeout(t); }, []);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "32px", flexWrap: "wrap" }}>
      <div style={{ position: "relative", width: 130, height: 130, flexShrink: 0 }}>
        <svg width="130" height="130" viewBox="0 0 140 140" aria-label={`Progress: ${pct}%`}>
          <circle cx="70" cy="70" r={radius} fill="none" stroke="var(--bg-elevated)" strokeWidth="10" />
          <circle cx="70" cy="70" r={radius} fill="none" stroke="url(#pg)" strokeWidth="10"
            strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset}
            transform="rotate(-90 70 70)" style={{ transition: "stroke-dashoffset 1.5s ease-out" }} />
          <defs>
            <linearGradient id="pg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--purple-600)" />
              <stop offset="100%" stopColor="var(--purple-400)" />
            </linearGradient>
          </defs>
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <span className="gradient-text-purple" style={{ fontFamily: "var(--font-heading), sans-serif", fontSize: "26px", fontWeight: 800, lineHeight: 1 }}>{pct}%</span>
          <span style={{ color: "var(--text-muted)", fontSize: "11px", marginTop: "2px" }}>{completed}/{total} days</span>
        </div>
      </div>
      <div style={{ flex: 1, minWidth: "200px" }}>
        <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginBottom: "16px", lineHeight: 1.6 }}>
          You&apos;re <strong style={{ color: "var(--text-primary)" }}>{pct}%</strong> through the 60-day challenge.
          {pct < 50 ? " Keep the momentum going." : pct < 80 ? " The finish line is in sight." : " You're almost there!"}
        </p>
        {[25, 50, 75, 100].map(m => (
          <div key={m} style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
            <div style={{ width: "8px", height: "8px", borderRadius: "50%", flexShrink: 0, background: pct >= m ? "var(--purple-500)" : "var(--bg-elevated)", border: pct >= m ? "none" : "1px solid var(--border-default)" }} />
            <div style={{ flex: 1, height: "4px", background: "var(--bg-elevated)", borderRadius: "100px", overflow: "hidden" }}>
              <div style={{ height: "100%", width: pct >= m ? "100%" : "0%", background: "var(--purple-600)", borderRadius: "100px", transition: "width 1.2s ease-out" }} />
            </div>
            <span style={{ fontSize: "11px", color: pct >= m ? "var(--purple-400)" : "var(--text-muted)", fontWeight: pct >= m ? 700 : 400, width: "32px", textAlign: "right" }}>{m}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Streak Calendar ── */
function StreakCalendar() {
  const [tooltip, setTooltip] = useState<{ day: number; status: DayStatus } | null>(null);
  const last7 = streakData.slice(11, 18);
  const cellBg = (s: DayStatus) => {
    if (s === "completed") return "var(--purple-600)";
    if (s === "today") return "var(--amber-500)";
    if (s === "missed") return "rgba(239,68,68,0.35)";
    return "var(--bg-elevated)";
  };
  return (
    <div>
      <p style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "10px", fontWeight: 500 }}>Last 7 days</p>
      <div style={{ display: "flex", gap: "8px", marginBottom: "24px" }}>
        {last7.map(d => (
          <div key={d.dayNumber} className={`streak-day ${d.status}`} title={`Day ${d.dayNumber}`} style={{ flex: 1 }}>
            {d.dayNumber}
          </div>
        ))}
      </div>
      <p style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "10px", fontWeight: 500 }}>Full 60-day heatmap</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
        {streakData.map(d => (
          <div key={d.dayNumber} className="heatmap-cell" style={{ background: cellBg(d.status) }}
            title={`Day ${d.dayNumber}: ${d.status}`} role="button" tabIndex={0}
            onClick={() => setTooltip(tooltip?.day === d.dayNumber ? null : { day: d.dayNumber, status: d.status })}
            onKeyDown={e => e.key === "Enter" && setTooltip({ day: d.dayNumber, status: d.status })} />
        ))}
      </div>
      {tooltip && (
        <div style={{ marginTop: "10px", padding: "8px 14px", background: "var(--bg-elevated)", border: "1px solid var(--border-default)", borderRadius: "8px", fontSize: "13px", display: "inline-block" }}>
          <strong style={{ color: "var(--text-primary)" }}>Day {tooltip.day}</strong>
          {" — "}
          <span style={{ color: tooltip.status === "completed" ? "var(--purple-400)" : tooltip.status === "today" ? "var(--amber-400)" : tooltip.status === "missed" ? "var(--red-400)" : "var(--text-muted)", textTransform: "capitalize" }}>{tooltip.status}</span>
        </div>
      )}
      <div style={{ display: "flex", gap: "16px", marginTop: "14px", flexWrap: "wrap" }}>
        {[{ bg: "var(--purple-600)", label: "Completed" }, { bg: "var(--amber-500)", label: "Today" }, { bg: "rgba(239,68,68,0.4)", label: "Missed" }, { bg: "var(--bg-elevated)", label: "Upcoming" }].map(l => (
          <div key={l.label} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <div style={{ width: "10px", height: "10px", borderRadius: "2px", background: l.bg }} />
            <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>{l.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Consistency Score ── */
function ConsistencyScoreCard() {
  const [open, setOpen] = useState(false);
  const { streakScore, submissionQualityScore, linkedinEngagementScore, recoveryScore, total, label } = consistencyScore;
  const labelColor = ({ "Getting Started": "var(--text-muted)", "Building Momentum": "var(--blue-400)", "On Fire": "var(--amber-400)", "Elite Coder": "var(--green-400)" } as Record<string, string>)[label];
  const breakdown = [
    { label: "Streak contribution", pts: streakScore, max: 40, icon: <Flame size={12} color="var(--amber-400)" /> },
    { label: "On-time submissions", pts: submissionQualityScore, max: 30, icon: <CheckCircle2 size={12} color="var(--green-400)" /> },
    { label: "LinkedIn engagement", pts: linkedinEngagementScore, max: 20, icon: <TrendingUp size={12} color="var(--blue-400)" /> },
    { label: "Streak recovery", pts: recoveryScore, max: 10, icon: <Target size={12} color="var(--purple-400)" /> },
  ];
  return (
    <div className="gradient-border-purple" style={{ borderRadius: "16px", padding: "24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
        <div>
          <p style={{ fontSize: "11px", color: "var(--text-muted)", marginBottom: "4px", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 600 }}>Consistency Score</p>
          <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
            <span style={{ fontFamily: "var(--font-heading), sans-serif", fontSize: "48px", fontWeight: 800, lineHeight: 1, background: "linear-gradient(135deg, var(--purple-400), #C4B5FD)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{total}</span>
            <span style={{ color: "var(--text-muted)", fontSize: "16px" }}>/100</span>
          </div>
          <span style={{ color: labelColor, fontSize: "13px", fontWeight: 600 }}>{label}</span>
        </div>
        <div style={{ color: "var(--purple-400)", background: "rgba(124,58,237,0.1)", width: "48px", height: "48px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Medal size={24} />
        </div>
      </div>
      <button onClick={() => setOpen(!open)} style={{ width: "100%", background: "var(--bg-elevated)", border: "1px solid var(--border-subtle)", borderRadius: "10px", padding: "10px 14px", color: "var(--text-secondary)", fontSize: "13px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "inherit" }} aria-expanded={open}>
        <span>Score breakdown</span>
        <ChevronDown size={15} style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s" }} />
      </button>
      {open && (
        <div style={{ marginTop: "12px", display: "flex", flexDirection: "column", gap: "10px" }}>
          {breakdown.map(b => (
            <div key={b.label}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                <span style={{ fontSize: "12px", color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: "5px" }}>{b.icon} {b.label}</span>
                <span style={{ fontSize: "12px", color: "var(--purple-400)", fontWeight: 600 }}>{b.pts}/{b.max}</span>
              </div>
              <div style={{ height: "4px", background: "var(--bg-elevated)", borderRadius: "100px" }}>
                <div style={{ height: "100%", width: `${(b.pts / b.max) * 100}%`, background: "var(--purple-600)", borderRadius: "100px", transition: "width 0.8s ease" }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Achievements ── */
function Achievements() {
  const earned = [
    { icon: <Award size={20} color="var(--amber-400)" />, label: "Week 1 Warrior", desc: "7-day streak" },
    { icon: <Flame size={20} color="var(--red-400)" />, label: "Commit Streak", desc: "14 days straight" },
    { icon: <TrendingUp size={20} color="var(--blue-400)" />, label: "LinkedIn Legend", desc: "10 posts" },
  ];
  const locked = [
    { label: "Day 30 Survivor", desc: "Complete 30 days" },
    { label: "60-Day Champion", desc: "Complete all 60 days" },
  ];
  return (
    <div>
      <h3 style={{ fontFamily: "var(--font-heading), sans-serif", fontSize: "15px", fontWeight: 700, marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
        <Trophy size={16} color="var(--amber-400)" /> Achievements
      </h3>
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {earned.map(b => (
          <div key={b.label} className="glass-card" title={b.desc} style={{ padding: "14px 16px", textAlign: "center", minWidth: "90px", border: "1px solid rgba(124,58,237,0.25)", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
            {b.icon}
            <div style={{ fontSize: "10px", color: "var(--text-secondary)", lineHeight: 1.3 }}>{b.label}</div>
          </div>
        ))}
        {locked.map(b => (
          <div key={b.label} className="glass-card" title={`Locked: ${b.desc}`} style={{ padding: "14px 16px", textAlign: "center", minWidth: "90px", opacity: 0.35, filter: "grayscale(1)", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
            <Lock size={20} color="var(--text-muted)" />
            <div style={{ fontSize: "10px", color: "var(--text-muted)", lineHeight: 1.3 }}>{b.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Quick Stats ── */
function QuickStats() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { const t = setTimeout(() => setLoaded(true), 400); return () => clearTimeout(t); }, []);
  const stats = [
    { label: "Current Streak", value: `${currentUser.currentStreak}d`, icon: <Flame size={22} />, color: "var(--amber-400)", bg: "rgba(245,158,11,0.08)", border: "rgba(245,158,11,0.2)" },
    { label: "Longest Streak", value: `${currentUser.longestStreak}d`, icon: <Trophy size={22} />, color: "var(--purple-400)", bg: "rgba(124,58,237,0.08)", border: "rgba(124,58,237,0.2)" },
    { label: "Days Remaining", value: `${currentUser.totalDays - currentUser.daysCompleted}d`, icon: <Clock size={22} />, color: "var(--blue-400)", bg: "rgba(14,165,233,0.08)", border: "rgba(14,165,233,0.2)" },
    { label: "Total Submissions", value: `${currentUser.totalSubmissions}`, icon: <CheckCircle2 size={22} />, color: "var(--green-400)", bg: "rgba(16,185,129,0.08)", border: "rgba(16,185,129,0.2)" },
  ];
  return (
    <div className="responsive-grid-4col" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
      {stats.map((s, i) => (
        <div key={s.label} className={loaded ? "animate-fadeInUp glass-card" : "glass-card"} style={{
          padding: "20px", animationDelay: `${i * 80}ms`,
          background: s.bg, border: `1px solid ${s.border}`,
        }}>
          <div style={{ color: s.color, marginBottom: "12px" }}>{s.icon}</div>
          <div style={{ fontFamily: "var(--font-heading), sans-serif", fontSize: "28px", fontWeight: 800, color: s.color, marginBottom: "4px", lineHeight: 1 }}>{s.value}</div>
          <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}

/* ── Leaderboard ── */
function LeaderboardTeaser() {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <h3 style={{ fontFamily: "var(--font-heading), sans-serif", fontSize: "15px", fontWeight: 700, display: "flex", alignItems: "center", gap: "8px" }}>
          <BarChart3 size={16} color="var(--purple-400)" /> Leaderboard
        </h3>
        <button style={{ background: "none", border: "none", color: "var(--purple-400)", fontSize: "12px", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px", fontFamily: "inherit" }}>
          View all <ArrowRight size={12} />
        </button>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        {leaderboard.map(entry => (
          <div key={entry.rank} className="glass-card" style={{
            padding: "12px 16px", display: "flex", alignItems: "center", gap: "12px",
            border: entry.isCurrentUser ? "1px solid rgba(124,58,237,0.4)" : "1px solid var(--border-subtle)",
            background: entry.isCurrentUser ? "rgba(124,58,237,0.06)" : undefined,
          }}>
            <span style={{ width: "28px", fontWeight: 800, fontSize: "13px", textAlign: "center", flexShrink: 0, color: entry.rank === 1 ? "var(--amber-400)" : entry.rank === 2 ? "#94A3B8" : entry.rank === 3 ? "#CD7C3E" : "var(--text-muted)" }}>
              #{entry.rank}
            </span>
            <Image src={entry.avatar} alt={entry.name} width={32} height={32} style={{ borderRadius: "50%", flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: "13px", fontWeight: 600, display: "flex", alignItems: "center", gap: "6px" }}>
                {entry.name}
                {entry.isCurrentUser && <span className="badge badge-purple" style={{ fontSize: "9px", padding: "2px 6px" }}>You</span>}
              </div>
              <div style={{ fontSize: "11px", color: "var(--text-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{entry.college}</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "4px", flexShrink: 0 }}>
              <Flame size={13} color="var(--amber-400)" />
              <span style={{ fontWeight: 700, fontSize: "14px" }}>{entry.streak}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Dashboard Page ── */
export default function DashboardPage() {
  const greeting = getGreeting();
  return (
    <div style={{ background: "var(--bg-base)", minHeight: "100vh", display: "flex" }}>
      <Sidebar active="dashboard" />

      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* Top bar */}
        <header className="app-topbar" style={{
          height: "60px", borderBottom: "1px solid var(--border-subtle)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 32px",
          background: "rgba(10,10,15,0.92)", backdropFilter: "blur(20px)",
          position: "sticky", top: 0, zIndex: 40,
        }}>
          <div>
            <span style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
              Day <strong style={{ color: "var(--text-primary)" }}>{currentUser.daysCompleted}</strong> of 60
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <button style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", padding: "8px", borderRadius: "8px", display: "flex" }} aria-label="Notifications">
              <Bell size={18} />
            </button>
            <Link href="/day/18" className="btn-primary" style={{ padding: "8px 18px", fontSize: "13px" }}>
              Submit Today <ArrowRight size={14} />
            </Link>
          </div>
        </header>

        <main className="app-main-padding mobile-main-content" style={{ flex: 1, padding: "32px 36px 48px", overflowY: "auto" }}>
          {/* Heading */}
          <div style={{ marginBottom: "32px" }}>
            <h1 style={{ fontFamily: "var(--font-heading), sans-serif", fontSize: "clamp(1.6rem, 2.5vw, 2rem)", fontWeight: 800, marginBottom: "6px" }}>
              {greeting}, {currentUser.firstName}
            </h1>
            <p style={{ color: "var(--text-secondary)", fontSize: "15px" }}>
              You&apos;re on a{" "}
              <strong style={{ background: "linear-gradient(135deg, var(--amber-500), var(--amber-400))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", fontFamily: "var(--font-heading), sans-serif", fontSize: "17px" }}>
                {currentUser.currentStreak}-day streak
              </strong>
              {" "}— submit today&apos;s challenge to keep it alive.
            </p>
          </div>

          {/* Today's challenge banner */}
          <div className="glass-card" style={{
            padding: "28px 32px", marginBottom: "28px",
            border: "1px solid rgba(124,58,237,0.35)",
            boxShadow: "0 0 40px rgba(124,58,237,0.1)",
            display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", flexWrap: "wrap",
          }}>
            <div style={{ flex: 1, minWidth: "240px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px", flexWrap: "wrap" }}>
                <span className="badge badge-purple" style={{ fontSize: "11px" }}>Today&apos;s Challenge · Day 18</span>
                <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--amber-500)", animation: "pulse-glow 2s ease-in-out infinite" }} />
                  <span style={{ fontSize: "11px", color: "var(--amber-400)" }}>Not submitted</span>
                </div>
              </div>
              <h2 style={{ fontFamily: "var(--font-heading), sans-serif", fontSize: "clamp(1.1rem, 2vw, 1.4rem)", fontWeight: 700, marginBottom: "10px", lineHeight: 1.3 }}>
                Build a REST API with Express + MongoDB
              </h2>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                <span className="badge badge-amber">Intermediate</span>
                <span className="badge badge-gray">2–3 hours</span>
              </div>
            </div>
            <Link href="/day/18" className="btn-primary" style={{ fontSize: "14px", whiteSpace: "nowrap", flexShrink: 0 }}>
              Start Challenge <ArrowRight size={16} />
            </Link>
          </div>

          {/* Stats */}
          <div style={{ marginBottom: "28px" }}>
            <QuickStats />
          </div>

          {/* 2-col grid */}
          <div className="responsive-grid-2col" style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "24px", alignItems: "start" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <div className="glass-card" style={{ padding: "28px" }}>
                <h3 style={{ fontFamily: "var(--font-heading), sans-serif", fontSize: "15px", fontWeight: 700, marginBottom: "24px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <TrendingUp size={16} color="var(--purple-400)" /> Challenge Progress
                </h3>
                <ProgressRing completed={currentUser.daysCompleted} total={currentUser.totalDays} />
              </div>
              <div className="glass-card" style={{ padding: "28px" }}>
                <h3 style={{ fontFamily: "var(--font-heading), sans-serif", fontSize: "15px", fontWeight: 700, marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <Calendar size={16} color="var(--purple-400)" /> Streak Calendar
                </h3>
                <StreakCalendar />
              </div>
              <div className="glass-card" style={{ padding: "28px" }}>
                <LeaderboardTeaser />
              </div>
            </div>

            <div className="sticky-right-col" style={{ display: "flex", flexDirection: "column", gap: "24px", position: "sticky", top: "80px", marginBottom: "60px" }}>
              <ConsistencyScoreCard />
              <div className="glass-card" style={{ padding: "24px" }}>
                <Achievements />
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Mobile bottom nav */}
      <MobileBottomNav active="dashboard" />
    </div>
  );
}
