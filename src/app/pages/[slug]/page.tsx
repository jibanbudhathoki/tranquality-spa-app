import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import ArticleLayout, { RichText } from '@/components/insight/ArticleLayout';
import { getPage } from '@/server/cms-content';

interface CmsPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CmsPageProps): Promise<Metadata> {
  const page = await getPage((await params).slug);
  if (!page) return { title: 'Page not found' };
  return { title: `${page.title} | Tranquility Spa & Wellness`, description: page.shortNote };
}

// Static CMS pages such as /pages/terms-and-conditions
export default async function CmsPage({ params }: CmsPageProps) {
  const page = await getPage((await params).slug);
  if (!page) notFound();

  return (
    <div className="min-h-screen bg-white text-[#1A1A1A] flex flex-col font-sans" id="cms-page-root">
      <Header />
      <ArticleLayout title={page.title} author="" backHref="/" backLabel="Home">
        {page.shortNote && <p className="text-[14px] sm:text-[15px] text-neutral-600 mb-6">{page.shortNote}</p>}
        <RichText html={page.content} />
      </ArticleLayout>
      <Footer />
    </div>
  );
}
