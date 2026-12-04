export type ProjectCategory = 'ongoing' | 'upcoming' | 'completed';

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  focusArea: string;
  overview: string;
  problemStatement: string;
  objectives: string[];
  activities: string[];
  targetBeneficiaries: string;
  location: string;
  timeline: string;
  imageUrl?: string;
  outcomes?: string;
  isVerifiedOutcome: boolean;
  updatedBy?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ProgrammeItem {
  id: string;
  order: number;
  title: string;
  shortDescription: string;
  overview: string;
  objectives: string[];
  targetBeneficiaries: string;
  keyActivities: string[];
  expectedOutcomes: string[];
  ctaLabel: string;
  imageUrl?: string;
  updatedBy?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type ArticleCategory =
  | 'Organisational Announcements'
  | 'Technology Education'
  | 'Innovation Stories'
  | 'Workshop Updates'
  | 'Project Highlights'
  | 'Youth Innovation'
  | 'Digital Transformation';

export interface ArticleItem {
  id: string;
  slug: string;
  title: string;
  category: ArticleCategory;
  excerpt: string;
  content: string;
  author: string;
  publishedDate: string;
  readTime: string;
  imageUrl?: string;
  updatedBy?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type InquiryType = 'volunteer' | 'partner' | 'contact';
export type InquiryStatus = 'new' | 'reviewed' | 'archived';

export interface InquiryItem {
  id: string;
  type: InquiryType;
  fullName: string;
  email: string;
  phone?: string;
  organisation?: string;
  areaOfInterest: string;
  message: string;
  status: InquiryStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface SiteContactSettings {
  id: string;
  officialEmail: string;
  officialPhone: string;
  officeLocation: string;
  isPlaceholderContact: boolean;
  socialLinks?: {
    facebook?: string;
    linkedin?: string;
    youtube?: string;
    x?: string;
  };
  updatedBy?: string;
  updatedAt?: unknown;
}
