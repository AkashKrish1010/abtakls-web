// Mock data for ABTalks Redesign — no database needed

export const currentUser = {
  id: "user-1",
  name: "Arjun Sharma",
  firstName: "Arjun",
  college: "BITS Pilani",
  track: "60-Day Coding Challenge",
  currentStreak: 18,
  longestStreak: 23,
  daysCompleted: 18,
  totalDays: 60,
  avatar: "https://ui-avatars.com/api/?name=Arjun+Sharma&background=7C3AED&color=fff&size=128&bold=true",
  joined: "2025-07-01",
  linkedin: "linkedin.com/in/arjun-sharma-dev",
  github: "github.com/arjun-sharma",
  totalSubmissions: 18,
};

export type TrackStatus = "active" | "upcoming" | "completed";
export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export interface ChallengeTrack {
  id: string;
  name: string;
  description: string;
  duration: string;
  difficulty: Difficulty;
  color: string;
  icon: string;
  enrolledCount: number;
  status: TrackStatus;
  isPopular?: boolean;
}

export const challengeTracks: ChallengeTrack[] = [
  {
    id: "track-1",
    name: "60-Day Coding Challenge",
    description:
      "The original. Build something every day for 60 days. Commit to GitHub. Post on LinkedIn. Ship real projects that get you hired.",
    duration: "60 days",
    difficulty: "Intermediate",
    color: "#7C3AED",
    icon: "💻",
    enrolledCount: 8420,
    status: "active",
    isPopular: true,
  },
  {
    id: "track-2",
    name: "31 Days AI Cohort",
    description:
      "Build AI-powered apps in 31 days. Learn Prompt Engineering, LangChain, OpenAI APIs, and ship your own AI product.",
    duration: "31 days",
    difficulty: "Advanced",
    color: "#0EA5E9",
    icon: "🤖",
    enrolledCount: 3210,
    status: "active",
  },
  {
    id: "track-3",
    name: "Vibe Code Hackathon",
    description:
      "A 7-day sprint to build, ship, and pitch. Compete with students across India. Top projects get featured to hiring partners.",
    duration: "7 days",
    difficulty: "Intermediate",
    color: "#F59E0B",
    icon: "⚡",
    enrolledCount: 1850,
    status: "upcoming",
  },
  {
    id: "track-4",
    name: "Claude Challenge",
    description:
      "Build 30 projects using Claude API in 30 days. From chatbots to code assistants — explore the frontier of AI-assisted development.",
    duration: "30 days",
    difficulty: "Advanced",
    color: "#10B981",
    icon: "🧠",
    enrolledCount: 920,
    status: "upcoming",
  },
];

export type DayStatus = "completed" | "missed" | "today" | "upcoming";

export interface StreakDay {
  dayNumber: number;
  date: string;
  status: DayStatus;
}

// Generate 60 days of streak data starting from July 1, 2025
export const streakData: StreakDay[] = Array.from({ length: 60 }, (_, i) => {
  const dayNumber = i + 1;
  const date = new Date("2025-07-01");
  date.setDate(date.getDate() + i);
  const dateStr = date.toISOString().split("T")[0];

  let status: DayStatus;
  if (dayNumber === 8 || dayNumber === 14) {
    status = "missed";
  } else if (dayNumber < 18) {
    status = "completed";
  } else if (dayNumber === 18) {
    status = "today";
  } else {
    status = "upcoming";
  }

  return { dayNumber, date: dateStr, status };
});

export interface Resource {
  title: string;
  url: string;
  domain: string;
  emoji: string;
}

export interface DayChallenge {
  day: number;
  title: string;
  difficulty: Difficulty;
  estimatedTime: string;
  tags: string[];
  description: string[];
  learningObjectives: string[];
  resources: Resource[];
  submissionRequirements: {
    githubCommit: string;
    linkedinPost: string;
  };
}

export const dayChallenge: DayChallenge = {
  day: 12,
  title: "Build a GitHub Profile README Generator",
  difficulty: "Intermediate",
  estimatedTime: "2–3 hours",
  tags: ["React", "GitHub API", "CSS"],
  description: [
    "Your GitHub profile README is the first thing a recruiter sees when they Google your name. A well-crafted README with live stats, skill badges, and a compelling bio can be the difference between getting ignored and getting called. Today, you're going to build a tool that helps developers create their perfect profile README — in seconds.",
    "The app will let users fill in their name, bio, tech stack, GitHub username, and social links, then generate a fully formatted markdown file they can copy straight into their GitHub profile. You'll use the GitHub Stats API (github-readme-stats.vercel.app) to embed live contribution graphs and streak cards dynamically.",
    "Focus on the UX of the form — it should feel smooth and give real-time preview as users type. The output should be clean, beautiful markdown with shields.io badges for the tech stack. Bonus: add a one-click 'Copy Markdown' button with clipboard API.",
    "By the end of this, you'll have shipped a real tool that other developers will actually use. Push it to GitHub, deploy it on Vercel, and post about it on LinkedIn. The best part? You can use it yourself.",
  ],
  learningObjectives: [
    "Implement real-time state management with React hooks (useState, useEffect)",
    "Consume the GitHub Stats API and understand how to embed external SVGs",
    "Use the Clipboard API for one-click copy functionality",
    "Practice component architecture by separating the Form, Preview, and Output sections",
  ],
  resources: [
    {
      title: "GitHub Readme Stats by Anurag Hazra",
      url: "https://github.com/anuraghazra/github-readme-stats",
      domain: "github.com",
      emoji: "📊",
    },
    {
      title: "Shields.io — Badge Generator",
      url: "https://shields.io",
      domain: "shields.io",
      emoji: "🛡️",
    },
    {
      title: "React Hooks Deep Dive — useEffect",
      url: "https://react.dev/reference/react/useEffect",
      domain: "react.dev",
      emoji: "⚛️",
    },
    {
      title: "Clipboard API on MDN",
      url: "https://developer.mozilla.org/en-US/docs/Web/API/Clipboard_API",
      domain: "developer.mozilla.org",
      emoji: "📋",
    },
  ],
  submissionRequirements: {
    githubCommit: "https://github.com/your-username/repo/commit/abc123",
    linkedinPost: "https://www.linkedin.com/posts/your-post...",
  },
};

export interface LeaderboardEntry {
  rank: number;
  name: string;
  college: string;
  streak: number;
  avatar: string;
  isCurrentUser?: boolean;
}

export const leaderboard: LeaderboardEntry[] = [
  {
    rank: 1,
    name: "Priya Nair",
    college: "IIT Bombay",
    streak: 42,
    avatar: "https://ui-avatars.com/api/?name=Priya+Nair&background=F59E0B&color=fff&size=64&bold=true",
  },
  {
    rank: 2,
    name: "Rahul Mehta",
    college: "NIT Trichy",
    streak: 38,
    avatar: "https://ui-avatars.com/api/?name=Rahul+Mehta&background=0EA5E9&color=fff&size=64&bold=true",
  },
  {
    rank: 3,
    name: "Sneha Reddy",
    college: "IIIT Hyderabad",
    streak: 35,
    avatar: "https://ui-avatars.com/api/?name=Sneha+Reddy&background=10B981&color=fff&size=64&bold=true",
  },
  {
    rank: 4,
    name: "Karan Singh",
    college: "VIT Vellore",
    streak: 29,
    avatar: "https://ui-avatars.com/api/?name=Karan+Singh&background=EC4899&color=fff&size=64&bold=true",
  },
  {
    rank: 5,
    name: "Arjun Sharma",
    college: "BITS Pilani",
    streak: 18,
    avatar: "https://ui-avatars.com/api/?name=Arjun+Sharma&background=7C3AED&color=fff&size=64&bold=true",
    isCurrentUser: true,
  },
];

export interface Testimonial {
  id: string;
  name: string;
  college: string;
  quote: string;
  before: string;
  after: string;
  avatar: string;
  company?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Divya Krishnan",
    college: "PESIT Bangalore",
    quote:
      "I had zero projects and zero confidence going into my final year. After the 60-day challenge, I had 4 deployed apps, 800 LinkedIn followers, and an internship offer from Razorpay. ABTalks didn't just give me skills — it gave me proof.",
    before: "0 projects, no GitHub activity",
    after: "Internship at Razorpay",
    avatar: "https://ui-avatars.com/api/?name=Divya+Krishnan&background=7C3AED&color=fff&size=96&bold=true",
    company: "Razorpay",
  },
  {
    id: "t2",
    name: "Aditya Verma",
    college: "IIT Delhi",
    quote:
      "The streak mechanic sounds simple, but it's brutal in the best way. On day 43, I almost quit. I pushed through and shipped something at 2am. That discipline is what Swiggy noticed in my interview.",
    before: "Theoretical knowledge only",
    after: "SDE Intern at Swiggy",
    avatar: "https://ui-avatars.com/api/?name=Aditya+Verma&background=F59E0B&color=fff&size=96&bold=true",
    company: "Swiggy",
  },
  {
    id: "t3",
    name: "Meera Iyer",
    college: "SASTRA University",
    quote:
      "I was from a tier-3 college with no connections. The LinkedIn posting habit opened so many doors — recruiters started reaching out to me instead of the other way around. That's when everything changed.",
    before: "Tier-3 college, no network",
    after: "Full-time role at Groww",
    avatar: "https://ui-avatars.com/api/?name=Meera+Iyer&background=0EA5E9&color=fff&size=96&bold=true",
    company: "Groww",
  },
  {
    id: "t4",
    name: "Rohan Gupta",
    college: "Amity University",
    quote:
      "People ask me how I cracked Google. I tell them: I built in public for 60 days. The interview wasn't about DSA alone — it was about demonstrating initiative. The challenge gave me stories to tell.",
    before: "Struggling with DSA, no portfolio",
    after: "Software Engineer at Google",
    avatar: "https://ui-avatars.com/api/?name=Rohan+Gupta&background=10B981&color=fff&size=96&bold=true",
    company: "Google",
  },
  {
    id: "t5",
    name: "Anjali Patel",
    college: "DAIICT Gandhinagar",
    quote:
      "The community is what I didn't expect. At 11pm when you're stuck on a bug, there are 50 other people in the Discord who've been there. ABTalks made me feel like I wasn't building alone.",
    before: "Solo developer, no direction",
    after: "Product Engineer at Zepto",
    avatar: "https://ui-avatars.com/api/?name=Anjali+Patel&background=EC4899&color=fff&size=96&bold=true",
    company: "Zepto",
  },
  {
    id: "t6",
    name: "Vikram Nambiar",
    college: "PSG Tech Coimbatore",
    quote:
      "I did the challenge twice. First time I made it to day 47. Second time I went all 60. The second time, I had a job offer before I even finished. The proof is in the commits.",
    before: "Failed first attempt at day 47",
    after: "Backend Engineer at CRED",
    avatar: "https://ui-avatars.com/api/?name=Vikram+Nambiar&background=6366F1&color=fff&size=96&bold=true",
    company: "CRED",
  },
];

// Consistency Score mock data
export interface ConsistencyBreakdown {
  streakScore: number;
  submissionQualityScore: number;
  linkedinEngagementScore: number;
  recoveryScore: number;
  total: number;
  label: "Getting Started" | "Building Momentum" | "On Fire" | "Elite Coder";
}

export function calculateConsistencyScore(): ConsistencyBreakdown {
  // Streak: 18 days → 40% weight → max 40 pts
  const streakScore = Math.round((18 / 60) * 40);
  // On-time submissions: 16/18 on time → 30% weight
  const submissionQualityScore = Math.round((16 / 18) * 30);
  // LinkedIn engagement: avg 24 likes/post → 20% weight
  const linkedinEngagementScore = Math.round((24 / 50) * 20);
  // Days since last miss: 4 days → 10% weight
  const recoveryScore = Math.round((4 / 10) * 10);

  const total = streakScore + submissionQualityScore + linkedinEngagementScore + recoveryScore;

  let label: ConsistencyBreakdown["label"];
  if (total <= 40) label = "Getting Started";
  else if (total <= 60) label = "Building Momentum";
  else if (total <= 80) label = "On Fire";
  else label = "Elite Coder";

  return { streakScore, submissionQualityScore, linkedinEngagementScore, recoveryScore, total, label };
}

export const consistencyScore = calculateConsistencyScore();
