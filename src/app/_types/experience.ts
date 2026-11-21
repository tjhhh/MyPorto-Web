export interface ExperienceHighlightContribution {
  before: string;
  highlight: string;
  after: string;
}

export interface ExperienceTitledContribution {
  title: string;
  description: string;
}

export type ExperienceContribution =
  | ExperienceHighlightContribution
  | ExperienceTitledContribution;

export interface ExperienceMetric {
  value: string;
  label: string;
  desc: string;
}

export interface ExperienceTechStack {
  category: string;
  items: string[];
}

export interface ExperienceCaseStudyLink {
  label: string;
  href: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  institution?: string;
  role: string;
  type: string;
  period: string;
  location: string;
  status: string;
  headline: string;
  summary: string;
  contributions: ExperienceContribution[];
  metrics: ExperienceMetric[];
  workflows: string[];
  techStack: ExperienceTechStack[];
  caseStudy?: ExperienceCaseStudyLink;
}
