// Site content from the Tranquility CMS API. Fields marked "HTML" are sanitized on the server.

export interface InsightSummary {
  slug: string;
  title: string;
  image?: string;
  publishedAt?: string; // yyyy-MM-dd
}

export interface InsightDetail extends InsightSummary {
  intro: string; // HTML
  sections: { heading: string; body: string }[]; // body is HTML
}

export interface Career {
  slug: string;
  title: string;
  roleOverview: string; // HTML
  description: string; // HTML
  responsibilities: string[];
  requirements: string[];
  jobType: string; // "Full-time"
  department?: string;
  location?: string;
  experience?: string;
  salaryRange?: string;
  deadline?: string; // yyyy-MM-dd
  vacancies?: number;
  summary: string; // plain-text preview for list cards
}

export interface PostCategory {
  id: number;
  title: string;
}

export interface Post {
  slug: string;
  title: string;
  shortNote?: string;
  description: string; // HTML
  image?: string;
  publishedAt?: string;
  summary: string; // plain-text preview for list cards
}

export interface Faq {
  id: number;
  question: string;
  answer: string; // HTML
}

export interface Testimonial {
  id: number;
  name: string;
  text: string; // plain text
  customerType?: string;
  image?: string;
}

export interface Banner {
  id: number;
  title: string;
  shortNote?: string;
  image?: string;
}

export interface Partner {
  id: number;
  title: string;
  image?: string;
}

export interface SiteSettings {
  title: string;
  email?: string;
  phone?: string;
  address?: string;
  socialLinks: { network: 'facebook' | 'instagram' | 'linkedin' | 'tiktok' | 'youtube'; url: string }[];
  copyright?: string;
}
