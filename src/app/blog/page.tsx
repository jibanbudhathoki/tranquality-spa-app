import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import InsightCarousel from '@/components/insight/InsightCarousel';
import { Container } from '@/components/ui/Container';
import { getPostCategories, getPosts } from '@/server/cms-content';
import { formatPublishedDate } from '@/lib/utils';

export const metadata: Metadata = { title: 'Blog | Tranquility Spa & Wellness' };

interface BlogPageProps {
  searchParams: Promise<{ category?: string }>;
}

const chipClass = (active: boolean) =>
  `px-[18px] py-2 rounded-full text-[13px] font-medium tracking-tight whitespace-nowrap shrink-0 shadow-sm transition-all ${
    active
      ? 'bg-white border border-neutral-800 text-neutral-900 font-bold'
      : 'bg-white/80 hover:bg-white border border-[#E0D9CD] text-[#555a55]'
  }`;

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const categoryId = Number((await searchParams).category) || undefined;
  const [categories, posts] = await Promise.all([getPostCategories(), getPosts(categoryId ? [categoryId] : [])]);

  const articles = posts.map((post) => ({
    key: post.slug,
    href: `/blog/${post.slug}`,
    title: post.title,
    date: formatPublishedDate(post.publishedAt),
    image: post.image,
    summary: post.summary,
  }));

  return (
    <div className="min-h-screen bg-[#EFE9DF] text-[#1A1A1A] flex flex-col font-sans" id="blog-list-root">
      <Header />

      <Container className="flex-grow w-full py-6 md:py-16 text-left relative">
        <h1 className="text-[#1A1A1A] text-[20px] sm:text-3xl font-semibold tracking-tight mb-6">Blog</h1>

        {categories.length > 0 && (
          <nav
            className="-mx-4 px-4 py-1 sm:mx-0 sm:px-0 flex flex-nowrap sm:flex-wrap items-center gap-2.5 mb-7 overflow-x-auto sm:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            aria-label="Blog categories"
          >
            <Link href="/blog" className={chipClass(!categoryId)} aria-current={!categoryId ? 'page' : undefined}>
              All
            </Link>
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/blog?category=${category.id}`}
                className={chipClass(categoryId === category.id)}
                aria-current={categoryId === category.id ? 'page' : undefined}
              >
                {category.title}
              </Link>
            ))}
          </nav>
        )}

        <InsightCarousel
          articles={articles}
          emptyMessage={categoryId ? 'No posts in this category yet.' : 'No posts published yet.'}
        />
      </Container>

      <Footer />
    </div>
  );
}
