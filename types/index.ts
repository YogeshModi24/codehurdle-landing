export interface NavLink {
  label: string;
  href: string;
}

export interface HeroCopy {
  badge: string;
  headline: string;
  subheadline: string;
  primaryCta: string;
  secondaryCta: string;
}

export interface StatItem {
  id: string;
  label: string;
  value: string;
  caption: string;
}

export interface ProductStep {
  step: string;
  title: string;
  description: string;
}

export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
  tag?: string;
}

export interface SkillMetric {
  name: string;
  percentage: number;
}

export interface MockInterviewDetail {
  title: string;
  duration: string;
  difficulty: string;
  interviewerType: string;
  rating: number;
  totalSessionsCompleted: string;
  metrics: SkillMetric[];
}

export interface ComparisonRow {
  id: string;
  category: string;
  genericPlatform: string;
  codeHurdle: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  highlight?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FAQCategory {
  id: string;
  name: string;
  description?: string;
  faqs: FAQItem[];
}

export interface SupportStat {
  id: string;
  label: string;
  value: string;
  detail: string;
}

export interface FinalCtaStat {
  id: string;
  label: string;
  value: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}
