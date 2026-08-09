"use client";

import Link from "next/link";
import Image from "next/image";
import { use, useState, useEffect, useRef } from "react";
import {
  LayoutDashboard,
  Zap,
  Trophy,
  User,
  Flame,
  Settings,
  LogOut,
  Clock,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Code2,
  Link2,
  Lock,
  ChevronLeft,
  ChevronRight,
  Copy,
  Check,
  AlertCircle,
  Loader2,
  BookOpen,
  Target,
  ArrowRight,
  Play,
  Pause,
  RotateCcw,
  CheckSquare,
  Square,
  Sparkles,
  FileText,
  Terminal,
} from "lucide-react";
import { dayChallenge, currentUser } from "@/data/mockData";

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

/* ── Sidebar ── */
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
      {/* Logo */}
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

      {/* User card */}
      <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", gap: "12px" }}>
        <Image src={currentUser.avatar} alt={currentUser.name} width={40} height={40}
          style={{ borderRadius: "50%", border: "2px solid var(--purple-600)", flexShrink: 0 }} />
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: "14px", fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{currentUser.name}</div>
          <div style={{ fontSize: "11px", color: "var(--text-muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{currentUser.college}</div>
        </div>
      </div>

      {/* Nav */}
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

      {/* Streak badge */}
      <div style={{ padding: "12px 20px", margin: "0 12px 12px", borderRadius: "12px", background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
          <Flame size={16} color="var(--amber-400)" />
          <span style={{ fontSize: "13px", fontWeight: 700, color: "var(--amber-400)" }}>{currentUser.currentStreak}-day streak</span>
        </div>
        <p style={{ fontSize: "11px", color: "var(--text-muted)", lineHeight: 1.4 }}>Submit today to keep it going</p>
      </div>

      {/* Bottom */}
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

/* ── Confetti ── */
function Confetti() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#7C3AED", "#F59E0B", "#10B981", "#0EA5E9", "#EC4899"];
    const particles = Array.from({ length: 140 }, () => ({
      x: Math.random() * canvas.width, y: -20,
      vx: (Math.random() - 0.5) * 4, vy: Math.random() * 4 + 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 8 + 4, rotation: Math.random() * 360, rotSpeed: (Math.random() - 0.5) * 10,
    }));
    let frame: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.y += p.vy; p.x += p.vx; p.vy += 0.05; p.rotation += p.rotSpeed;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, 1 - p.y / canvas.height);
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.5);
        ctx.restore();
      });
      if (particles.some(p => p.y < canvas.height)) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);
  return <canvas ref={canvasRef} style={{ position: "fixed", inset: 0, zIndex: 200, pointerEvents: "none" }} aria-hidden="true" />;
}

/* ── Celebration Screen ── */
function CelebrationScreen({ dayNumber, onClose }: { dayNumber: number; onClose: () => void }) {
  const [copied, setCopied] = useState(false);
  const text = `Just shipped Day ${dayNumber} of my #60DayChallenge!\n\nBuilt: ${dayChallenge.title}\n\nBuilding in public every single day.\n\n#ABTalks #BuildInPublic #100DaysOfCode`;
  const handleCopy = async () => {
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 3000); } catch {}
  };
  return (
    <>
      <Confetti />
      <div style={{
        position: "fixed", inset: 0, zIndex: 150,
        background: "rgba(10,10,15,0.97)", backdropFilter: "blur(24px)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        padding: "40px 24px", textAlign: "center",
      }} role="dialog" aria-modal="true" aria-label="Day completed">
        <CheckCircle2 size={80} color="var(--green-400)" style={{ marginBottom: "28px" }} />
        <h2 style={{
          fontFamily: "var(--font-heading), sans-serif",
          fontSize: "clamp(2.4rem, 5vw, 4rem)", fontWeight: 800, marginBottom: "12px",
          background: "linear-gradient(135deg, var(--purple-400), var(--amber-400))",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
        }}>
          Day {dayNumber} Complete!
        </h2>
        <p style={{ fontSize: "18px", color: "var(--text-secondary)", marginBottom: "8px" }}>
          Your streak is now{" "}
          <strong style={{ fontFamily: "var(--font-heading), sans-serif", fontSize: "22px", background: "linear-gradient(135deg, var(--amber-500), var(--amber-400))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            {dayNumber + 1} days
          </strong>
        </p>
        <p style={{ color: "var(--text-muted)", fontSize: "15px", marginBottom: "48px" }}>
          You built something real today. One commit closer.
        </p>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
          <button onClick={handleCopy} className="btn-primary" style={{
            justifyContent: "center", minWidth: "220px",
            background: copied ? "var(--green-500)" : undefined,
          }}>
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Copied!" : "Copy LinkedIn caption"}
          </button>
          <Link href="/dashboard" className="btn-ghost" style={{ justifyContent: "center", minWidth: "160px" }} onClick={onClose}>
            Back to Dashboard
          </Link>
        </div>
      </div>
    </>
  );
}

/* ── Interactive Focus Timer Component ── */
function FocusTimer() {
  const [seconds, setSeconds] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState<"focus" | "break">("focus");
  const [isResetting, setIsResetting] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning && seconds > 0) {
      interval = setInterval(() => setSeconds(s => s - 1), 1000);
    } else if (seconds === 0) {
      setIsRunning(false);
    }
    return () => clearInterval(interval);
  }, [isRunning, seconds]);

  const toggleTimer = () => setIsRunning(!isRunning);

  const resetTimer = (newMode = mode) => {
    setIsRunning(false);
    setMode(newMode);
    setSeconds(newMode === "focus" ? 25 * 60 : 5 * 60);
    setIsResetting(true);
    setTimeout(() => setIsResetting(false), 500);
  };

  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const timeStr = `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;

  return (
    <div className="glass-card pomodoro-timer-card" style={{ padding: "20px 24px", background: "rgba(124,58,237,0.04)", border: "1px solid rgba(124,58,237,0.2)" }}>
      <div className="pomodoro-timer-wrapper">
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            width: "40px", height: "40px", borderRadius: "10px", background: "rgba(124,58,237,0.15)",
            display: "flex", alignItems: "center", justifyContent: "center", color: "var(--purple-400)", flexShrink: 0
          }}>
            <Clock size={20} />
          </div>
          <div>
            <div style={{ fontSize: "14px", fontWeight: 700, color: "var(--text-primary)" }}>Focus Pomodoro Timer</div>
            <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>Sprint through today&apos;s challenge in 25-minute focus blocks</div>
          </div>
        </div>

        <div className="pomodoro-timer-controls">
          <div style={{ display: "flex", gap: "6px" }}>
            <button onClick={() => resetTimer("focus")} style={{
              padding: "6px 12px", borderRadius: "6px", fontSize: "12px", fontWeight: 600, border: "none", cursor: "pointer",
              background: mode === "focus" ? "var(--purple-600)" : "var(--bg-elevated)", color: mode === "focus" ? "#fff" : "var(--text-muted)",
              transition: "all 0.2s ease"
            }}>Focus 25m</button>
            <button onClick={() => resetTimer("break")} style={{
              padding: "6px 12px", borderRadius: "6px", fontSize: "12px", fontWeight: 600, border: "none", cursor: "pointer",
              background: mode === "break" ? "var(--amber-500)" : "var(--bg-elevated)", color: mode === "break" ? "#000" : "var(--text-muted)",
              transition: "all 0.2s ease"
            }}>Break 5m</button>
          </div>

          <div style={{ fontFamily: "var(--font-heading), monospace", fontSize: "28px", fontWeight: 800, color: isRunning ? "var(--purple-400)" : "var(--text-primary)", minWidth: "80px", textAlign: "center" }}>
            {timeStr}
          </div>

          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <button onClick={toggleTimer} className="btn-primary" style={{ padding: "8px 16px", minHeight: "38px", fontSize: "13px" }}>
              {isRunning ? <><Pause size={14} /> Pause</> : <><Play size={14} /> Start</>}
            </button>
            <button
              onClick={() => resetTimer()}
              className="btn-ghost pomodoro-reset-btn"
              style={{
                padding: "8px 12px",
                minHeight: "38px",
                minWidth: "38px",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer"
              }}
              title="Reset timer"
              aria-label="Reset timer"
            >
              <RotateCcw
                size={14}
                style={{
                  transition: "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                  transform: isResetting ? "rotate(-360deg)" : "rotate(0deg)"
                }}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Interactive Sub-task Checklist ── */
function SubTaskChecklist() {
  const initialTasks = [
    { id: 1, text: "Set up project repository & Express dependencies" },
    { id: 2, text: "Create Mongoose connection & Profile README Schema" },
    { id: 3, text: "Build CRUD routes for user profile & badge generation" },
    { id: 4, text: "Test API response with Postman / Bruno" },
    { id: 5, text: "Commit code to GitHub & post update on LinkedIn" },
  ];

  const [completed, setCompleted] = useState<Record<number, boolean>>({});

  const toggleTask = (id: number) => {
    setCompleted(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = Object.values(completed).filter(Boolean).length;
  const progressPct = Math.round((completedCount / initialTasks.length) * 100);

  return (
    <div className="glass-card" style={{ padding: "28px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
        <h2 style={{ fontFamily: "var(--font-heading), sans-serif", fontSize: "16px", fontWeight: 700, display: "flex", alignItems: "center", gap: "8px" }}>
          <CheckSquare size={17} color="var(--green-400)" /> Interactive Sub-Task Checklist
        </h2>
        <span style={{ fontSize: "13px", fontWeight: 700, color: progressPct === 100 ? "var(--green-400)" : "var(--purple-400)" }}>
          {completedCount} / {initialTasks.length} Done ({progressPct}%)
        </span>
      </div>

      {/* Progress Bar */}
      <div style={{ height: "6px", background: "var(--bg-elevated)", borderRadius: "100px", overflow: "hidden", marginBottom: "20px" }}>
        <div style={{ height: "100%", width: `${progressPct}%`, background: "linear-gradient(90deg, var(--purple-600), var(--green-400))", transition: "width 0.4s ease" }} />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {initialTasks.map(t => {
          const isDone = !!completed[t.id];
          return (
            <div key={t.id} onClick={() => toggleTask(t.id)} style={{
              display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", borderRadius: "10px",
              background: isDone ? "rgba(16,185,129,0.06)" : "var(--bg-elevated)",
              border: isDone ? "1px solid rgba(16,185,129,0.2)" : "1px solid var(--border-subtle)",
              cursor: "pointer", transition: "all 0.2s ease"
            }}>
              {isDone ? <CheckSquare size={18} color="var(--green-400)" /> : <Square size={18} color="var(--text-muted)" />}
              <span style={{
                fontSize: "14px", color: isDone ? "var(--text-muted)" : "var(--text-primary)",
                textDecoration: isDone ? "line-through" : "none", fontWeight: isDone ? 400 : 500
              }}>{t.text}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── Interactive Code Starter Tabs ── */
function CodeStarterKit() {
  const [activeTab, setActiveTab] = useState<"server" | "schema" | "route">("server");
  const [copied, setCopied] = useState(false);

  const snippets = {
    server: `// server.js - Day 18 Starter Express Server
const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.json());

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/abtalks_day18')
  .then(() => console.log('MongoDB Connected ✓'))
  .catch(err => console.error(err));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', day: 18, track: 'Fullstack Web' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(\`Server running on port \${PORT}\`));`,
    schema: `// models/Profile.js - Mongoose Schema
const mongoose = require('mongoose');

const ProfileSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  bio: String,
  skills: [String],
  githubUrl: String,
  viewsCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Profile', ProfileSchema);`,
    route: `// routes/profile.js - Express Router
const express = require('express');
const router = express.Router();
const Profile = require('../models/Profile');

router.post('/generate', async (req, res) => {
  try {
    const { username, bio, skills } = req.body;
    const profile = await Profile.findOneAndUpdate(
      { username },
      { username, bio, skills },
      { upsert: true, new: true }
    );
    res.status(200).json({ success: true, profile });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;`
  };

  const copySnippet = () => {
    navigator.clipboard.writeText(snippets[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="glass-card" style={{ padding: "28px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px", flexWrap: "wrap", gap: "12px" }}>
        <h2 style={{ fontFamily: "var(--font-heading), sans-serif", fontSize: "16px", fontWeight: 700, display: "flex", alignItems: "center", gap: "8px" }}>
          <Terminal size={17} color="var(--amber-400)" /> Starter Code Boilerplate
        </h2>
        <div style={{ display: "flex", gap: "6px" }}>
          {[
            { id: "server", label: "server.js" },
            { id: "schema", label: "Profile.js" },
            { id: "route", label: "routes.js" },
          ].map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id as any)} style={{
              padding: "6px 12px", borderRadius: "8px", fontSize: "12px", fontWeight: 600, border: "none", cursor: "pointer",
              background: activeTab === tab.id ? "var(--purple-600)" : "var(--bg-elevated)",
              color: activeTab === tab.id ? "#fff" : "var(--text-muted)"
            }}>{tab.label}</button>
          ))}
        </div>
      </div>

      <div style={{ position: "relative", borderRadius: "12px", overflow: "hidden", background: "#050508", border: "1px solid var(--border-subtle)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 16px", background: "rgba(255,255,255,0.03)", borderBottom: "1px solid var(--border-subtle)" }}>
          <span style={{ fontSize: "12px", color: "var(--text-muted)", fontFamily: "monospace" }}>{activeTab}.js</span>
          <button onClick={copySnippet} style={{
            background: "none", border: "none", color: copied ? "var(--green-400)" : "var(--text-muted)",
            fontSize: "12px", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px", fontFamily: "inherit"
          }}>
            {copied ? <><Check size={14} /> Copied Code!</> : <><Copy size={14} /> Copy Snippet</>}
          </button>
        </div>
        <pre style={{
          padding: "16px 20px", fontSize: "13px", fontFamily: "'Fira Code', monospace",
          color: "#A78BFA", overflowX: "auto", margin: 0, lineHeight: 1.6
        }}>
          <code>{snippets[activeTab]}</code>
        </pre>
      </div>
    </div>
  );
}

/* ── Interactive LinkedIn Caption Generator ── */
function LinkedInCaptionGenerator() {
  const [builtWhat, setBuiltWhat] = useState("REST API with Express & MongoDB to generate GitHub profile README badges");
  const [takeaway, setTakeaway] = useState("Understood Mongoose upsert queries and building custom API response schemas.");
  const [copied, setCopied] = useState(false);

  const formattedCaption = `🚀 Day 18 / 60 — #60DayChallenge Complete!

Today I built: ${builtWhat}

Key Takeaway: ${takeaway}

Building consistently every single day. 

#ABTalks #BuildInPublic #100DaysOfCode #WebDev #Fullstack`;

  const copyCaption = () => {
    navigator.clipboard.writeText(formattedCaption);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="glass-card" style={{ padding: "28px" }}>
      <h2 style={{ fontFamily: "var(--font-heading), sans-serif", fontSize: "16px", fontWeight: 700, marginBottom: "6px", display: "flex", alignItems: "center", gap: "8px" }}>
        <Sparkles size={17} color="var(--purple-400)" /> LinkedIn Post Generator Tool
      </h2>
      <p style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "20px" }}>
        Customize your daily update below and copy your ready-to-post LinkedIn text in 1-click.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }} className="responsive-grid-2col">
        <div>
          <label style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: "6px" }}>What did you build today?</label>
          <input className="input-field" style={{ minHeight: "42px", padding: "10px 14px", fontSize: "13px" }}
            value={builtWhat} onChange={e => setBuiltWhat(e.target.value)} />
        </div>
        <div>
          <label style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: "6px" }}>What was your main learning / breakthrough?</label>
          <input className="input-field" style={{ minHeight: "42px", padding: "10px 14px", fontSize: "13px" }}
            value={takeaway} onChange={e => setTakeaway(e.target.value)} />
        </div>
      </div>

      <div style={{ background: "var(--bg-elevated)", border: "1px solid var(--border-subtle)", borderRadius: "12px", padding: "16px", marginBottom: "16px" }}>
        <div style={{ fontSize: "11px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: 700, marginBottom: "8px" }}>Generated LinkedIn Preview</div>
        <div style={{ fontSize: "13px", color: "var(--text-secondary)", whiteSpace: "pre-line", lineHeight: 1.6, fontFamily: "sans-serif" }}>
          {formattedCaption}
        </div>
      </div>

      <button onClick={copyCaption} className="btn-primary" style={{ width: "100%", justifyContent: "center", background: copied ? "var(--green-500)" : undefined }}>
        {copied ? <><Check size={16} /> Copied to Clipboard!</> : <><Copy size={16} /> Copy LinkedIn Post Text</>}
      </button>
    </div>
  );
}

/* ── Interactive Scratchpad ── */
function DeveloperScratchpad({ dayNumber }: { dayNumber: number }) {
  const key = `abtalks_day_${dayNumber}_notes`;
  const [notes, setNotes] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedNotes = localStorage.getItem(key);
    if (savedNotes) setNotes(savedNotes);
  }, [key]);

  const handleChange = (val: string) => {
    setNotes(val);
    localStorage.setItem(key, val);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="glass-card" style={{ padding: "28px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
        <h2 style={{ fontFamily: "var(--font-heading), sans-serif", fontSize: "16px", fontWeight: 700, display: "flex", alignItems: "center", gap: "8px" }}>
          <FileText size={17} color="var(--blue-400)" /> Developer Scratchpad Notes
        </h2>
        <span style={{ fontSize: "12px", color: saved ? "var(--green-400)" : "var(--text-muted)" }}>
          {saved ? "Auto-saved ✓" : "Saved locally"}
        </span>
      </div>
      <textarea className="input-field" style={{ minHeight: "100px", fontFamily: "monospace", fontSize: "13px", resize: "vertical" }}
        placeholder="Jot down notes, API keys, or bug fixes for today's challenge..."
        value={notes} onChange={e => handleChange(e.target.value)} />
    </div>
  );
}

/* ── Main Page ── */
export default function ChallengeDayPage({ params }: { params: Promise<{ day: string }> }) {
  const { day: dayStr } = use(params);
  const dayNumber = parseInt(dayStr, 10);
  const isDay1 = dayNumber === 1;
  const isMissedDay = dayNumber < 12 && dayNumber !== 1;
  const isFutureDay = dayNumber > 18;

  const [githubUrl, setGithubUrl] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const githubValid = githubUrl.startsWith("https://github.com") && githubUrl.length > 25;
  const linkedinValid = linkedinUrl.startsWith("https://www.linkedin.com") && linkedinUrl.length > 30;
  const canSubmit = githubValid && linkedinValid;

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1200));
    setSubmitting(false);
    setSubmitted(true);
  };

  const diffBadge = ({ Beginner: "badge-green", Intermediate: "badge-amber", Advanced: "badge-red" } as Record<string, string>)[dayChallenge.difficulty];

  if (submitted) return <CelebrationScreen dayNumber={dayNumber} onClose={() => setSubmitted(false)} />;

  return (
    <div style={{ background: "var(--bg-base)", minHeight: "100vh", display: "flex" }}>
      <Sidebar active="challenge" />

      {/* Main area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>

        {/* Top bar */}
        <header className="app-topbar" style={{
          height: "60px", borderBottom: "1px solid var(--border-subtle)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 36px",
          background: "rgba(10,10,15,0.92)", backdropFilter: "blur(20px)",
          position: "sticky", top: 0, zIndex: 40,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <Link href="/dashboard" style={{
              display: "flex", alignItems: "center", gap: "6px",
              color: "var(--text-secondary)", textDecoration: "none", fontSize: "14px",
              transition: "color 0.2s",
            }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--text-primary)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--text-secondary)")}>
              <ChevronLeft size={16} /> Dashboard
            </Link>
            <span style={{ color: "var(--border-default)" }}>|</span>
            <span style={{ color: "var(--text-muted)", fontSize: "14px" }}>Day {dayNumber}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span className={`badge ${diffBadge}`}>{dayChallenge.difficulty}</span>
            <div style={{
              display: "flex", alignItems: "center", gap: "6px",
              background: "var(--bg-elevated)", padding: "6px 14px", borderRadius: "8px",
              border: "1px solid var(--border-subtle)", fontSize: "13px", color: "var(--text-secondary)",
            }}>
              <Clock size={13} /> {dayChallenge.estimatedTime}
            </div>
          </div>
        </header>

        {/* Page content — WIDE DESKTOP MARGINS (maxWidth: 1200px) */}
        <main className="app-main-padding mobile-main-content" style={{ flex: 1, padding: "36px 40px 80px", overflowY: "auto" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "28px" }}>

            {/* Day 1 welcome */}
            {isDay1 && (
              <div className="glass-card" style={{
                padding: "24px 28px",
                border: "1px solid rgba(245,158,11,0.3)", background: "rgba(245,158,11,0.05)",
              }}>
                <h2 style={{ fontFamily: "var(--font-heading), sans-serif", fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>
                  Welcome to Day 1. Your journey starts now.
                </h2>
                <p style={{ color: "var(--text-secondary)", fontSize: "14px", lineHeight: 1.7 }}>
                  Every great developer you admire was once on Day 1. The only difference is they kept going.
                  Today you build something small. In 60 days you won&apos;t recognise yourself. Let&apos;s go.
                </p>
              </div>
            )}

            {/* Missed day */}
            {isMissedDay && (
              <div className="glass-card" style={{
                padding: "20px 28px",
                border: "1px solid rgba(239,68,68,0.3)", background: "rgba(239,68,68,0.04)",
              }}>
                <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                  <AlertCircle size={18} color="var(--red-400)" style={{ flexShrink: 0, marginTop: "2px" }} />
                  <div>
                    <h2 style={{ fontFamily: "var(--font-heading), sans-serif", fontSize: "15px", fontWeight: 700, color: "var(--red-400)", marginBottom: "6px" }}>
                      You missed this day.
                    </h2>
                    <p style={{ color: "var(--text-secondary)", fontSize: "13px", lineHeight: 1.6 }}>
                      Streaks can be rebuilt. Here&apos;s what was covered so you can catch up:
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Header Title Row */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "16px" }}>
              <div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "12px" }}>
                  {dayChallenge.tags.map(tag => (
                    <span key={tag} className="badge badge-purple">{tag}</span>
                  ))}
                </div>
                <h1 style={{
                  fontFamily: "var(--font-heading), sans-serif",
                  fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 800, lineHeight: 1.15,
                }}>
                  {dayChallenge.title}
                </h1>
              </div>

              <div style={{ display: "flex", gap: "12px" }}>
                {dayNumber > 1 && (
                  <Link href={`/day/${dayNumber - 1}`} className="btn-ghost" style={{ padding: "10px 16px", fontSize: "13px" }}>
                    <ChevronLeft size={16} /> Day {dayNumber - 1}
                  </Link>
                )}
                {dayNumber < 60 && (
                  <Link href={`/day/${dayNumber + 1}`} className="btn-ghost" style={{
                    padding: "10px 16px", fontSize: "13px",
                    opacity: isFutureDay ? 0.4 : 1, pointerEvents: isFutureDay ? "none" : "auto"
                  }}>
                    {isFutureDay && <Lock size={14} />} Day {dayNumber + 1} <ChevronRight size={16} />
                  </Link>
                )}
              </div>
            </div>

            {/* Interactive Focus Timer Bar */}
            <FocusTimer />

            {/* What to Build & Objectives Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: "24px" }} className="responsive-grid-2col">
              <div className="glass-card" style={{ padding: "28px", background: "var(--bg-elevated)" }}>
                <h2 style={{ fontFamily: "var(--font-heading), sans-serif", fontSize: "16px", fontWeight: 700, marginBottom: "18px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <BookOpen size={17} color="var(--purple-400)" /> What to Build
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {dayChallenge.description.map((p, i) => (
                    <p key={i} style={{ color: "var(--text-secondary)", fontSize: "15px", lineHeight: 1.8 }}>{p}</p>
                  ))}
                </div>
              </div>

              <div className="glass-card" style={{ padding: "28px" }}>
                <h2 style={{ fontFamily: "var(--font-heading), sans-serif", fontSize: "16px", fontWeight: 700, marginBottom: "18px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <Target size={17} color="var(--purple-400)" /> Learning Objectives
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {dayChallenge.learningObjectives.map((obj, i) => (
                    <div key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <div style={{
                        width: "24px", height: "24px", borderRadius: "50%", flexShrink: 0,
                        background: "rgba(124,58,237,0.15)", border: "1px solid var(--purple-600)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: "11px", fontWeight: 700, color: "var(--purple-400)", marginTop: "1px",
                      }}>
                        {i + 1}
                      </div>
                      <span style={{ color: "var(--text-secondary)", fontSize: "14px", lineHeight: 1.6 }}>{obj}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Sub-task Checklist */}
            <SubTaskChecklist />

            {/* Starter Code Boilerplate */}
            <CodeStarterKit />

            {/* Interactive LinkedIn Post Generator Tool */}
            <LinkedInCaptionGenerator />

            {/* Resources Section */}
            <div>
              <h2 style={{ fontFamily: "var(--font-heading), sans-serif", fontSize: "16px", fontWeight: 700, marginBottom: "14px" }}>
                Curated Learning Resources
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }} className="responsive-grid-3col">
                {dayChallenge.resources.map(r => (
                  <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer"
                    className="glass-card" style={{
                      padding: "16px 20px", textDecoration: "none",
                      display: "flex", alignItems: "center", gap: "14px",
                      transition: "all 0.2s",
                    }} aria-label={`Open resource: ${r.title}`}>
                    <div style={{
                      width: "40px", height: "40px", borderRadius: "10px", flexShrink: 0,
                      background: "var(--bg-card)", border: "1px solid var(--border-subtle)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <BookOpen size={17} color="var(--purple-400)" />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)", marginBottom: "2px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.title}</div>
                      <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>{r.domain}</div>
                    </div>
                    <ExternalLink size={15} color="var(--text-muted)" />
                  </a>
                ))}
              </div>
            </div>

            {/* Submission Section Card */}
            <div className="glass-card" style={{ padding: "36px", border: "1px solid var(--purple-600)", background: "rgba(124,58,237,0.03)" }}>
              <h2 style={{ fontFamily: "var(--font-heading), sans-serif", fontSize: "20px", fontWeight: 700, marginBottom: "6px" }}>
                Submit Day {dayNumber}
              </h2>
              <p style={{ color: "var(--text-muted)", fontSize: "14px", marginBottom: "28px", lineHeight: 1.5 }}>
                Paste specific commit/post URLs — not just the main repository or profile.
              </p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginBottom: "24px" }} className="responsive-grid-2col">
                {/* GitHub */}
                <div>
                  <label htmlFor="github-url" style={{ display: "flex", alignItems: "center", gap: "7px", fontSize: "14px", fontWeight: 600, marginBottom: "8px", color: "var(--text-secondary)" }}>
                    <Code2 size={16} /> GitHub Commit URL
                  </label>
                  <input id="github-url" type="url"
                    className={`input-field ${githubUrl ? (githubValid ? "valid" : "invalid") : ""}`}
                    placeholder={dayChallenge.submissionRequirements.githubCommit}
                    value={githubUrl} onChange={e => setGithubUrl(e.target.value)}
                    aria-invalid={!!githubUrl && !githubValid} />
                  {githubUrl && (
                    <div style={{ marginTop: "6px", display: "flex", alignItems: "center", gap: "5px" }}>
                      {githubValid
                        ? <><CheckCircle2 size={12} color="var(--green-400)" /><span style={{ fontSize: "12px", color: "var(--green-400)" }}>Valid GitHub commit URL</span></>
                        : <><AlertCircle size={12} color="var(--red-400)" /><span style={{ fontSize: "12px", color: "var(--red-400)" }}>Must start with https://github.com</span></>}
                    </div>
                  )}
                </div>

                {/* LinkedIn */}
                <div>
                  <label htmlFor="linkedin-url" style={{ display: "flex", alignItems: "center", gap: "7px", fontSize: "14px", fontWeight: 600, marginBottom: "8px", color: "var(--text-secondary)" }}>
                    <Link2 size={16} /> LinkedIn Post URL
                  </label>
                  <input id="linkedin-url" type="url"
                    className={`input-field ${linkedinUrl ? (linkedinValid ? "valid" : "invalid") : ""}`}
                    placeholder={dayChallenge.submissionRequirements.linkedinPost}
                    value={linkedinUrl} onChange={e => setLinkedinUrl(e.target.value)}
                    aria-invalid={!!linkedinUrl && !linkedinValid} />
                  {linkedinUrl && (
                    <div style={{ marginTop: "6px", display: "flex", alignItems: "center", gap: "5px" }}>
                      {linkedinValid
                        ? <><CheckCircle2 size={12} color="var(--green-400)" /><span style={{ fontSize: "12px", color: "var(--green-400)" }}>Valid LinkedIn post URL</span></>
                        : <><AlertCircle size={12} color="var(--red-400)" /><span style={{ fontSize: "12px", color: "var(--red-400)" }}>Must start with https://www.linkedin.com</span></>}
                    </div>
                  )}
                </div>
              </div>

              {/* Submit button */}
              <button onClick={handleSubmit} disabled={!canSubmit || submitting}
                className="btn-primary" style={{
                  width: "100%", justifyContent: "center", fontSize: "16px",
                  opacity: canSubmit ? 1 : 0.4, cursor: canSubmit ? "pointer" : "not-allowed",
                }} aria-label={`Submit Day ${dayNumber}`}>
                {submitting
                  ? <><Loader2 size={16} style={{ animation: "spin 0.8s linear infinite" }} /> Submitting...</>
                  : <>Submit Day {dayNumber} <ArrowRight size={16} /></>}
              </button>

              {!canSubmit && (githubUrl || linkedinUrl) && (
                <p style={{ textAlign: "center", fontSize: "12px", color: "var(--text-muted)", marginTop: "10px" }}>
                  Both valid URLs required to submit
                </p>
              )}
            </div>

            {/* Developer Scratchpad Notes with generous bottom spacing */}
            <div style={{ marginBottom: "60px" }}>
              <DeveloperScratchpad dayNumber={dayNumber} />
            </div>

          </div>
        </main>
      </div>

      {/* Mobile bottom nav */}
      <MobileBottomNav active="challenge" />
    </div>
  );
}
