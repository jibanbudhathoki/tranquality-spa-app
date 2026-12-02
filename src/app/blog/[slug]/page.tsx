import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import ArticleLayout, { RichText } from '@/components/insight/ArticleLayout';
import { getPost } from '@/server/cms-content';
import { formatPublishedDate } from '@/lib/utils';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = await getPost((await params).slug);
  return {
    title: post ? `${post.title} | Tranquility Spa & Wellness` : 'Post not found',
    description: post?.summary,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  return (
    <div className="min-h-screen bg-white text-[#1A1A1A] flex flex-col font-sans" id="blog-post-root">
      <Header />
      <ArticleLayout
        title={post.title}
        image={post.image}
        date={formatPublishedDate(post.publishedAt)}
        backHref="/blog"
        backLabel="All Posts"
      >
        {post.shortNote && <p className="text-[15px] sm:text-[16px] text-neutral-600 leading-relaxed mb-6">{post.shortNote}</p>}
        <RichText html={post.description} />
      </ArticleLayout>
      <Footer />
    </div>
  );
}
