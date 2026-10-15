import 'server-only';

import {
  Banner,
  Career,
  Faq,
  InsightDetail,
  InsightSummary,
  Partner,
  Post,
  PostCategory,
  SiteSettings,
  Testimonial,
} from '@/types/cms.types';
import { cmsFetch } from './cms-service';
import { ApiError } from './http';
import { cleanHtml, toPlainText } from './html';

// Content edits in the CMS show up on the site within this time
const CONTENT_REVALIDATE_SECONDS = 5 * 60;

interface CmsResponse<T> {
  data: T;
}

const contentFetch = <T>(path: string) =>
  cmsFetch<CmsResponse<T>>(path, { next: { revalidate: CONTENT_REVALIDATE_SECONDS, tags: ['cms'] } }).then(
    (response) => response.data,
  );

// Lists render empty (and are logged) when the CMS is unreachable, so pages still load
async function list<T>(label: string, load: () => Promise<T[]>): Promise<T[]> {
  try {
    return await load();
  } catch (error) {
    console.error(`Failed to load ${label}`, error);
    return [];
  }
}

// Detail pages: null for an unknown slug (CMS 404), so the page can show notFound()
async function detail<T>(load: () => Promise<T>): Promise<T | null> {
  try {
    return await load();
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

const orNull = (value: string | null | undefined) => value?.trim() || undefined;

// --- Insights ---

interface RawInsight {
  slug: string;
  title: string;
  image_url?: string | null;
  published_at?: string | null;
  intro?: string | null;
  sections?: { heading?: string | null; body?: string | null }[] | null;
}

const mapInsightSummary = (raw: RawInsight): InsightSummary => ({
  slug: raw.slug,
  title: raw.title,
  image: orNull(raw.image_url),
  publishedAt: orNull(raw.published_at),
});

export const getInsights = () =>
  list('insights', async () => (await contentFetch<RawInsight[]>('/insights')).map(mapInsightSummary));

export const getInsight = (slug: string) =>
  detail(async (): Promise<InsightDetail> => {
    const raw = await contentFetch<RawInsight>(`/insights/${encodeURIComponent(slug)}`);
    return {
      ...mapInsightSummary(raw),
      intro: cleanHtml(raw.intro),
      sections: (raw.sections ?? []).map((section) => ({
        heading: section.heading?.trim() ?? '',
        body: cleanHtml(section.body),
      })),
    };
  });

// --- Careers ---

interface RawCareer {
  slug: string;
  title: string;
  role_overview?: string | null;
  description?: string | null;
  key_responsibilities?: string[] | null;
  requirements?: string[] | null;
  job_type_text?: string | null;
  department?: string | null;
  location?: string | null;
  experience?: string | null;
  salary_range?: string | null;
  application_deadline?: string | null;
  no_of_vacancies?: number | null;
}

const mapCareer = (raw: RawCareer): Career => ({
  slug: raw.slug,
  title: raw.title,
  roleOverview: cleanHtml(raw.role_overview),
  description: cleanHtml(raw.description),
  responsibilities: (raw.key_responsibilities ?? []).filter(Boolean),
  requirements: (raw.requirements ?? []).filter(Boolean),
  jobType: orNull(raw.job_type_text) ?? 'Full-time',
  department: orNull(raw.department),
  location: orNull(raw.location),
  experience: orNull(raw.experience),
  salaryRange: orNull(raw.salary_range),
  deadline: orNull(raw.application_deadline),
  vacancies: raw.no_of_vacancies ?? undefined,
  summary: toPlainText(raw.role_overview || raw.description, 180),
});

export const getCareers = () => list('careers', async () => (await contentFetch<RawCareer[]>('/careers')).map(mapCareer));

export const getCareer = (slug: string) =>
  detail(async () => mapCareer(await contentFetch<RawCareer>(`/careers/${encodeURIComponent(slug)}`)));

// --- Blog posts ---

interface RawPost {
  slug: string;
  title: string;
  short_note?: string | null;
  description?: string | null;
  image?: string | null;
  published_at?: string | null;
}

const mapPost = (raw: RawPost): Post => ({
  slug: raw.slug,
  title: raw.title,
  shortNote: orNull(raw.short_note),
  description: cleanHtml(raw.description),
  image: orNull(raw.image),
  publishedAt: orNull(raw.published_at),
  summary: orNull(raw.short_note) ?? toPlainText(raw.description, 160),
});

export const getPostCategories = () =>
  list('post categories', () => contentFetch<PostCategory[]>('/post-categories'));

// GET /posts?categories[0]=1&categories[1]=2
export const getPosts = (categoryIds: number[] = []) =>
  list('posts', async () => {
    const query = categoryIds.map((id, i) => `categories[${i}]=${id}`).join('&');
    return (await contentFetch<RawPost[]>(`/posts${query ? `?${query}` : ''}`)).map(mapPost);
  });

export const getPost = (slug: string) =>
  detail(async () => mapPost(await contentFetch<RawPost>(`/posts/${encodeURIComponent(slug)}`)));

// --- Home page and site-wide content ---

interface RawFaq {
  id: number;
  question: string;
  answer?: string | null;
  sort_order?: number | null;
}

export const getFaqs = () =>
  list('FAQs', async () =>
    (await contentFetch<RawFaq[]>('/faqs'))
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
      .map((raw): Faq => ({ id: raw.id, question: raw.question, answer: cleanHtml(raw.answer) })),
  );

interface RawTestimonial {
  id: number;
  name: string;
  testimonial?: string | null;
  customer_type?: string | null;
  sort_order?: number | null;
  image?: string | null;
}

export const getTestimonials = () =>
  list('testimonials', async () =>
    (await contentFetch<RawTestimonial[]>('/testimonials'))
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
      .map(
        (raw): Testimonial => ({
          id: raw.id,
          name: raw.name.trim(),
          text: toPlainText(raw.testimonial),
          customerType: orNull(raw.customer_type),
          image: orNull(raw.image),
        }),
      ),
  );

interface RawBanner {
  id: number;
  title: string;
  short_note?: string | null;
  image_url?: string | null;
}

export const getBanners = () =>
  list('banners', async () =>
    (await contentFetch<RawBanner[]>('/banners')).map(
      (raw): Banner => ({
        id: raw.id,
        title: raw.title.trim(),
        shortNote: orNull(raw.short_note)?.replace(/\s+/g, ' '),
        image: orNull(raw.image_url),
      }),
    ),
  );

interface RawPartner {
  id: number;
  title: string;
  image?: string | null;
}

export const getPartners = () =>
  list('partners', async () =>
    (await contentFetch<RawPartner[]>('/partners')).map(
      (raw): Partner => ({ id: raw.id, title: raw.title.trim(), image: orNull(raw.image) }),
    ),
  );

interface RawSettings {
  contact_detail?: { title?: string | null; email_address?: string | null; phone_number?: string | null; office_address?: string | null };
  social_links?: Partial<Record<SiteSettings['socialLinks'][number]['network'], string | null>>;
  footer_content?: { copyright?: string | null };
}

const DEFAULT_SETTINGS: SiteSettings = { title: 'Tranquility Spa', socialLinks: [] };

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const raw = await contentFetch<RawSettings>('/settings');
    const networks = ['facebook', 'instagram', 'linkedin', 'tiktok', 'youtube'] as const;
    return {
      title: orNull(raw.contact_detail?.title) ?? DEFAULT_SETTINGS.title,
      email: orNull(raw.contact_detail?.email_address),
      phone: orNull(raw.contact_detail?.phone_number),
      address: orNull(raw.contact_detail?.office_address),
      socialLinks: networks.flatMap((network) => {
        const url = orNull(raw.social_links?.[network]);
        return url ? [{ network, url }] : [];
      }),
      copyright: orNull(raw.footer_content?.copyright),
    };
  } catch (error) {
    console.error('Failed to load site settings', error);
    return DEFAULT_SETTINGS;
  }
}
