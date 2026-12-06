import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { articles } from '@/lib/articles';
import { canonicalUrl } from '@/lib/site-url';
import ArticleContent from './ArticleContent';

type ArticlePageProps = { params: Promise<{ slug: string }> };

async function getArticle(params: ArticlePageProps['params']) {
  const { slug } = await params;
  const article = articles.find((entry) => entry.slug === slug);
  if (!article) notFound();
  return article;
}

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = await getArticle(params);
  const { metaTitle: title, metaDescription: description } = article.seo;
  const url = canonicalUrl(`/magazine/${article.slug}`);

  return {
    title: `${title} | Design Help Desk`,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      type: 'article',
      title,
      description,
      url,
      siteName: 'Design Help Desk',
      locale: 'en_SG',
      images: [{ url: article.coverImage, alt: article.title }],
      section: article.category,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [article.coverImage],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = await getArticle(params);
  const url = canonicalUrl(`/magazine/${article.slug}`);
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.seo.metaDescription,
    image: article.coverImage,
    articleSection: article.category,
    author: { '@type': article.author.role === 'Design Studio' ? 'Organization' : 'Person', name: article.author.name },
    publisher: { '@type': 'Organization', name: 'Design Help Desk' },
    mainEntityOfPage: url,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <ArticleContent article={article} />
    </>
  );
}
