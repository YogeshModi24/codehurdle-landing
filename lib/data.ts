import {
  NavLink,
  HeroCopy,
  StatItem,
  ProductStep,
  Feature,
  MockInterviewDetail,
  ComparisonRow,
  TestimonialItem,
  FAQItem,
  FAQCategory,
  SupportStat,
  FinalCtaStat,
  FooterSection,
} from "@/types";

export const navLinks: NavLink[] = [
  { label: "Methodology", href: "#product" },
  { label: "Features", href: "#features" },
  { label: "Why CodeHurdle", href: "#why-choose" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export const heroCopy: HeroCopy = {
  badge: "⚡ Engineered for Competitive Programmers & DSA Prep",
  headline: "Clear the Technical Interview Hurdle in 30 Days.",
  subheadline:
    "Stop grinding random coding problems. Master data structures, algorithmic patterns, competitive programming techniques, and real-time interview pressure with structured prep paths.",
  primaryCta: "Start Free DSA Track",
  secondaryCta: "Explore Pattern Modules",
};

export const heroStats: StatItem[] = [
  {
    id: "hstat-1",
    label: "Active Learners",
    value: "25,000+",
    caption: "Engineers preparing for Tier-1 technical rounds",
  },
  {
    id: "hstat-2",
    label: "First-Round Success",
    value: "89.4%",
    caption: "Candidates passing coding screens on first attempt",
  },
  {
    id: "hstat-3",
    label: "Curated DSA Problems",
    value: "450+",
    caption: "Categorized by pattern & time complexity",
  },
  {
    id: "hstat-4",
    label: "Live Mock Sessions",
    value: "24/7",
    caption: "AI voice interviewers & peer matching",
  },
];

export const productSteps: ProductStep[] = [
  {
    step: "01",
    title: "Master Algorithmic Patterns",
    description:
      "Solve curated problem sets grouped by core algorithm patterns like Two Pointers, Sliding Window, and Monotonic Stack instead of random memorization.",
  },
  {
    step: "02",
    title: "Analyze Visual Call Traces",
    description:
      "Inspect step-by-step memory stack execution, state transitions, and production-grade solution implementations in Python, C++, and TypeScript.",
  },
  {
    step: "03",
    title: "Conquer Live Mock Pressure",
    description:
      "Simulate timed technical rounds with interactive AI voice interviewers evaluating your trade-offs, edge cases, and code clarity in real-time.",
  },
];

export const features: Feature[] = [
  {
    id: "dsa-mastery",
    icon: "Code2",
    title: "DSA Mastery Engine",
    description:
      "Solve 450+ curated data structure and algorithm challenges structured by pattern and difficulty level.",
    tag: "Core Engine",
  },
  {
    id: "pattern-tracks",
    icon: "GitBranch",
    title: "Pattern-Based Question Tracks",
    description:
      "Focus your practice around 14 fundamental algorithmic patterns that power 90% of technical interview questions.",
    tag: "Targeted Prep",
  },
  {
    id: "progress-tracker",
    icon: "TrendingUp",
    title: "Interactive Progress Dashboard",
    description:
      "Track your solving speed, topic mastery, and algorithm accuracy across linear, tree, and graph structures.",
    tag: "Analytics",
  },
  {
    id: "training-grounds",
    icon: "Zap",
    title: "Structured Training Grounds",
    description:
      "Follow guided 30-day prep schedules designed to systematically eliminate your data structure blind spots.",
    tag: "Guided Path",
  },
  {
    id: "performance-analytics",
    icon: "BarChart3",
    title: "Deep Performance Analytics",
    description:
      "Compare your time and space complexity efficiency against top-tier competitive benchmarks.",
    tag: "Benchmarking",
  },
  {
    id: "expert-mentorship",
    icon: "Award",
    title: "Competitive Programmer Mentorship",
    description:
      "Learn optimal code trade-offs and speed techniques from candidate grandmasters and senior tech leads.",
    tag: "Mentorship",
  },
  {
    id: "mock-interviews",
    icon: "Video",
    title: "Real-Time AI Mock Interviews",
    description:
      "Simulate high-stakes technical rounds with voice-assisted AI evaluation testing verbal communication.",
    tag: "Live Simulation",
  },
  {
    id: "global-community",
    icon: "Users",
    title: "Global Competitive Community",
    description:
      "Participate in weekly timed coding contests and exchange peer mock interview feedback.",
    tag: "Community",
  },
];

export const mockInterviewDetail: MockInterviewDetail = {
  title: "Senior Algorithm & System Architecture Session",
  duration: "45 Minutes",
  difficulty: "Hard / Medium-Hard",
  interviewerType: "AI Voice + Peer Review Panel",
  rating: 4.9,
  totalSessionsCompleted: "18,400+",
  metrics: [
    { name: "Technical Execution & Bug-Free Syntax", percentage: 94 },
    { name: "Verbal Communication & Thought Process", percentage: 89 },
    { name: "Time & Space Complexity Optimization", percentage: 92 },
  ],
};

export const whyChoose: ComparisonRow[] = [
  {
    id: "comp-1",
    category: "Learning Methodology",
    genericPlatform: "Disjointed problem lists of 3,000+ unguided questions causing decision fatigue.",
    codeHurdle: "Curated 30-day pattern path focusing on the top 150 high-yield DSA patterns.",
  },
  {
    id: "comp-2",
    category: "Code Explanations",
    genericPlatform: "Uncommented one-line submissions and confusing forum discussions.",
    codeHurdle: "Visual stack execution flowcharts with optimal time & space complexity breakdowns.",
  },
  {
    id: "comp-3",
    category: "Interview Pressure",
    genericPlatform: "Static code editor with simple pass/fail automated test suite runs.",
    codeHurdle: "Live AI voice mock interviews probing trade-offs, edge cases, and verbal clarity.",
  },
  {
    id: "comp-4",
    category: "Progress Insights",
    genericPlatform: "Basic submission counter with no visibility into algorithmic weak points.",
    codeHurdle: "Predictive readiness dashboard analyzing topic mastery and company target fit.",
  },
  {
    id: "comp-5",
    category: "Peer Feedback",
    genericPlatform: "Isolated self-study without feedback on communication or problem presentation.",
    codeHurdle: "Structured peer interview matching with comprehensive rubric-based feedback.",
  },
];

export const testimonials: TestimonialItem[] = [
  {
    id: "test-1",
    quote:
      "I spent 4 months grinding random problems with zero feedback. CodeHurdle's pattern path helped me spot sliding window and dynamic programming structures instantly during my live coding screen.",
    name: "Alex Rivera",
    role: "Software Engineer",
    company: "Vercel",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    highlight: "Cracked Technical Round in 3 Weeks",
  },
  {
    id: "test-2",
    quote:
      "The AI mock interviewer was a game changer for my preparation. It forced me to explain my trade-offs verbally before writing code—which was the exact gap holding me back in previous interviews.",
    name: "Sarah Chen",
    role: "Backend Engineer",
    company: "Stripe",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    highlight: "Passed 4 Technical Rounds",
  },
  {
    id: "test-3",
    quote:
      "CodeHurdle turned interview anxiety into a repeatable algorithm. The visual call traces made complex graph traversals and memory stack states finally make intuitive sense.",
    name: "Marcus Vance",
    role: "Software Engineer",
    company: "Datadog",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    highlight: "Landed FAANG Offer",
  },
];

export const faqCategories: FAQCategory[] = [
  {
    id: "cat-curriculum",
    name: "DSA & Curriculum",
    description: "Questions about problem sets, algorithm patterns, and learning structure.",
    faqs: [
      {
        id: "faq-c1",
        question: "How does CodeHurdle's pattern approach work?",
        answer:
          "Instead of solving 3,000+ random problems, CodeHurdle groups all interview questions into 14 essential algorithmic patterns (e.g., Fast & Slow Pointers, Monotonic Stack, Top K Elements). Mastering these 14 patterns equips you to solve over 90% of technical interview questions.",
      },
      {
        id: "faq-c2",
        question: "What data structures are covered in the curriculum?",
        answer:
          "Our curriculum covers Arrays, Strings, Hash Maps, Two Pointers, Linked Lists, Stacks, Queues, Binary Trees, Binary Search Trees, Heaps, Graphs (BFS/DFS), Dynamic Programming, and System Architecture fundamentals.",
      },
      {
        id: "faq-c3",
        question: "Which programming languages are supported?",
        answer:
          "CodeHurdle natively supports Python, C++, Java, TypeScript/JavaScript, Go, and Rust. All solution breakdowns include syntax snippets and complexity notes across all major languages.",
      },
      {
        id: "faq-c4",
        question: "Is this platform suitable for competitive programming prep?",
        answer:
          "Yes. Our advanced modules include speed optimization techniques, memory allocation trade-offs, and contest-style timed challenges ideal for competitive programmers.",
      },
    ],
  },
  {
    id: "cat-mock",
    name: "Mock Interviews & AI",
    description: "Details regarding live AI voice interviews and peer evaluations.",
    faqs: [
      {
        id: "faq-m1",
        question: "How does the AI Mock Interviewer evaluate my performance?",
        answer:
          "Our voice-enabled AI interviewer listens to your verbal problem breakdown as you think out loud, probes your understanding of edge cases, checks code syntax execution, and provides real-time scoring across technical accuracy and communication.",
      },
      {
        id: "faq-m2",
        question: "Can I schedule mock interviews with human peers?",
        answer:
          "Yes. Our peer review network matches you with candidates targeting similar tech roles. Both participants follow a structured grading rubric to provide actionable feedback after every session.",
      },
      {
        id: "faq-m3",
        question: "How realistic are the interview time limits?",
        answer:
          "Mock sessions strictly mirror FAANG standards: 45 minutes total, allocating 10 minutes for problem clarification & trade-offs, 25 minutes for coding, and 10 minutes for testing and complexity discussion.",
      },
    ],
  },
  {
    id: "cat-account",
    name: "Progress & Analytics",
    description: "Information about readiness scores, dashboards, and tracking.",
    faqs: [
      {
        id: "faq-a1",
        question: "What is the Readiness Score?",
        answer:
          "The Readiness Score is an algorithmic metric calculating your solving speed, bug frequency, and topic coverage to estimate your likelihood of passing technical screens at target tech companies.",
      },
      {
        id: "faq-a2",
        question: "Can I reset my progress to re-practice patterns?",
        answer:
          "Yes. You can reset specific pattern tracks or entire modules at any time to re-test your solution speed and memory retention.",
      },
      {
        id: "faq-a3",
        question: "Does CodeHurdle offer company-specific problem sets?",
        answer:
          "Yes. Our Sprint modules highlight high-frequency questions tagged by target companies over the last 90 days.",
      },
    ],
  },
  {
    id: "cat-pricing",
    name: "Pricing & Access",
    description: "Details on free tier, subscription plans, and refunds.",
    faqs: [
      {
        id: "faq-p1",
        question: "Can I try CodeHurdle for free?",
        answer:
          "Yes. You get immediate access to our first 2 pattern modules, 10 interactive problem breakdowns, and 1 full AI mock interview session completely free without entering a credit card.",
      },
      {
        id: "faq-p2",
        question: "What is included in the Pro Membership?",
        answer:
          "Pro Membership unlocks all 14 pattern tracks, 450+ curated DSA problems, unlimited AI mock interviews, interactive visual call traces, and peer matching access.",
      },
      {
        id: "faq-p3",
        question: "What is your refund policy?",
        answer:
          "We offer a 7-day no-questions-asked full refund policy on all subscription plans if you are not completely satisfied with your preparation.",
      },
    ],
  },
];

export const supportStats: SupportStat[] = [
  { id: "sstat-1", label: "Support Availability", value: "24/7", detail: "Global live chat & Discord" },
  { id: "sstat-2", label: "Avg Mentor Response", value: "< 12 Mins", detail: "Direct code review assistance" },
  { id: "sstat-3", label: "Candidate Rating", value: "99.2%", detail: "Based on 12,000+ reviews" },
  { id: "sstat-4", label: "Queries Resolved", value: "150,000+", detail: "Algorithmic & prep questions" },
];

export const finalCtaStats: FinalCtaStat[] = [
  { id: "fcta-1", label: "Engineers Hired", value: "8,500+" },
  { id: "fcta-2", label: "Candidate Rating", value: "4.9/5" },
  { id: "fcta-3", label: "Free Tier", value: "Instant Access" },
];

// Fallback legacy export for flat FAQs
export const faqs: FAQItem[] = faqCategories.flatMap((cat) => cat.faqs);

export const footerSections: FooterSection[] = [
  {
    title: "Curriculum",
    links: [
      { label: "14 Pattern Tracks", href: "#product" },
      { label: "DSA Problem Sets", href: "#features" },
      { label: "Visual Call Tracer", href: "#features" },
      { label: "Readiness Analytics", href: "#features" },
    ],
  },
  {
    title: "Mock Interviews",
    links: [
      { label: "AI Voice Evaluator", href: "#features font-bold" },
      { label: "Peer Match Network", href: "#features" },
      { label: "Company Sprint Sets", href: "#features" },
      { label: "System Design Prep", href: "#features" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About CodeHurdle", href: "#" },
      { label: "Engineering Blog", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
];
