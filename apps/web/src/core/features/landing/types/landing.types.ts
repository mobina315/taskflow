import type { LucideIcon } from "lucide-react";
import type { Tone } from "@taskflow/ui";

export interface NavLink {
  href: string;
  label: string;
}

export interface CtaLink {
  href: string;
  label: string;
}

export interface NavActions {
  login: CtaLink;
  getStarted: CtaLink;
}

export interface SectionIntro {
  eyebrow: string;
  title: string;
  description: string;
}

export interface IconFeatureCard {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface FeaturesContent {
  intro: SectionIntro;
  items: IconFeatureCard[];
}

export interface PreviewTask {
  title: string;
  status: string;
  tone: Tone;
  progress: number;
}

export interface HeroPreview {
  projectName: string;
  teamName: string;
  progressLabel: string;
  tasks: PreviewTask[];
  footerLeft: string;
  footerRight: string;
  completedTitle: string;
  completedTask: string;
}

export interface HeroContent {
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  primaryAction: CtaLink;
  secondaryAction: CtaLink;
}

export interface TaskPreviewRow {
  title: string;
  project: string;
  status: string;
  tone: Tone;
}

export interface TasksContent {
  intro: SectionIntro;
  capabilities: string[];
  previewTitle: string;
  previewPeriod: string;
  rows: TaskPreviewRow[];
}

export interface ActivityEntry {
  initial: string;
  name: string;
  message: string;
  time: string;
}

export interface CollaborationContent {
  intro: SectionIntro;
  cardTitle: string;
  activities: ActivityEntry[];
  points: string[];
}

export interface ProjectProgressItem {
  name: string;
  value: number;
  status: string;
  tone: Tone;
}

export interface StatItem {
  label: string;
  value: string;
}

export interface ProgressContent {
  intro: SectionIntro;
  stats: StatItem[];
  cardTitle: string;
  projects: ProjectProgressItem[];
}

export interface OrganizationStep {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface OrganizationContent {
  intro: SectionIntro;
  steps: OrganizationStep[];
}

export interface AboutHighlight {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface AboutContent {
  intro: SectionIntro;
  secondaryParagraph: string;
  primaryAction: CtaLink;
  secondaryAction: CtaLink;
  highlights: AboutHighlight[];
}

export interface CtaContent {
  title: string;
  description: string;
  note: string;
  primaryAction: CtaLink;
  secondaryAction: CtaLink;
}

export interface FooterContent {
  description: string;
  copyright: string;
  tagline: string;
}
