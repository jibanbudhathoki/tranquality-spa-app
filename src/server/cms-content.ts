import 'server-only';

import {
  BankDetails,
  Banner,
  Career,
  CmsPage,
  Faq,
  InsightDetail,
  InsightSummary,
  Partner,
  Post,
  PostCategory,
  SiteSettings,
  Testimonial,
  WellnessContent,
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
  id: number;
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
  id: raw.id,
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
  home_tranquility_wellness_section?: {
    title?: string | null;
    description?: string | null;
    image_url?: string | null;
    stats?: { value?: string | null; label?: string | null }[] | null;
    features?: { title?: string | null; description?: string | null }[] | null;
  } | null;
  app_section?: {
    title?: string | null;
    description?: string | null;
    image_url?: string | null;
    app_store_url?: string | null;
    play_store_url?: string | null;
  } | null;
  contact_detail?: { title?: string | null; email_address?: string | null; phone_number?: string | null; office_address?: string | null };
  social_links?: Partial<Record<SiteSettings['socialLinks'][number]['network'], string | null>>;
  footer_content?: { tagline?: string | null; copyright?: string | null };
}

interface RawBank {
  name?: string | null;
  account_number?: string | null;
  account_holder_name?: string | null;
  location?: string | null;
  managed_by?: string | null;
  image?: string | null;
}

const DEFAULT_SETTINGS: SiteSettings = { title: 'Tranquility Spa', socialLinks: [] };

// GET /banks returns a single account; undefined when missing or unreachable
async function getBank(): Promise<BankDetails | undefined> {
  try {
    const raw = await contentFetch<RawBank | null>('/banks');
    const name = orNull(raw?.name);
    const accountNumber = orNull(raw?.account_number);
    if (!name || !accountNumber) return undefined;
    return {
      name,
      accountNumber,
      accountHolderName: orNull(raw?.account_holder_name),
      location: orNull(raw?.location),
      managedBy: orNull(raw?.managed_by),
      image: orNull(raw?.image),
    };
  } catch (error) {
    console.error('Failed to load bank details', error);
    return undefined;
  }
}

function mapWellness(raw: RawSettings['home_tranquility_wellness_section']): WellnessContent | undefined {
  if (!raw) return undefined;
  return {
    title: orNull(raw.title),
    description: orNull(raw.description),
    image: orNull(raw.image_url),
    stats: (raw.stats ?? []).flatMap((stat) => {
      const value = orNull(stat.value);
      return value ? [{ value, label: orNull(stat.label) ?? '' }] : [];
    }),
    features: (raw.features ?? []).flatMap((feature) => {
      const title = orNull(feature.title);
      return title ? [{ title, description: orNull(feature.description) ?? '' }] : [];
    }),
  };
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const [raw, bank] = await Promise.all([
    contentFetch<RawSettings>('/settings').catch((error) => {
      console.error('Failed to load site settings', error);
      return null;
    }),
    getBank(),
  ]);
  if (!raw) return { ...DEFAULT_SETTINGS, bank };

  const networks = ['facebook', 'instagram', 'linkedin', 'tiktok', 'youtube'] as const;
  const app = raw.app_section;
  return {
    title: orNull(raw.contact_detail?.title) ?? DEFAULT_SETTINGS.title,
    email: orNull(raw.contact_detail?.email_address),
    phone: orNull(raw.contact_detail?.phone_number),
    address: orNull(raw.contact_detail?.office_address),
    socialLinks: networks.flatMap((network) => {
      const url = orNull(raw.social_links?.[network]);
      return url ? [{ network, url }] : [];
    }),
    tagline: orNull(raw.footer_content?.tagline),
    copyright: orNull(raw.footer_content?.copyright),
    appStoreUrl: orNull(app?.app_store_url),
    playStoreUrl: orNull(app?.play_store_url),
    wellness: mapWellness(raw.home_tranquility_wellness_section),
    appPromo: app ? { title: orNull(app.title), description: orNull(app.description), image: orNull(app.image_url) } : undefined,
    bank,
  };
}

// --- Static pages (GET /pages/{slug}) ---

interface RawPage {
  slug?: string | null;
  title?: string | null;
  short_note?: string | null;
  description?: string | null; // HTML body
}

// Site URL slug -> CMS slugs to try in order. The Postman collection documents
// "terms-and-conditions" but the CMS page was created as "terms-and-condition".
const PAGE_SLUG_ALIASES: Record<string, string[]> = {
  'terms-and-conditions': ['terms-and-conditions', 'terms-and-condition'],
};

const LEADING_H1 = /^\s*<h1[^>]*>([\s\S]*?)<\/h1>/i;

export async function getPage(slug: string): Promise<CmsPage | null> {
  for (const cmsSlug of PAGE_SLUG_ALIASES[slug] ?? [slug]) {
    const page = await detail(async (): Promise<CmsPage> => {
      const raw = await contentFetch<RawPage>(`/pages/${encodeURIComponent(cmsSlug)}`);
      let content = cleanHtml(raw.description);
      let title = orNull(raw.title) ?? '';
      // The body often opens with its own <h1>; use it as the page title so it isn't shown twice
      const heading = content.match(LEADING_H1);
      if (heading) {
        title = toPlainText(heading[1]) || title;
        content = content.slice(heading[0].length);
      }
      return { slug, title, shortNote: orNull(raw.short_note), content };
    });
    if (page) return page;
  }
  return null;
}
