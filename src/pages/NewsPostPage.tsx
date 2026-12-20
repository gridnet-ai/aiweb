import { Link, Navigate, useParams } from 'react-router-dom';
import { LandingNavV2 } from '@/components/corp/LandingNavV2';
import { getNewsPost } from '@/content/news';
import { SITE_ORIGIN } from '@/lib/aiWebCompanyBrand';
import { NEWS_PATH } from '@/lib/corpSiteRoutes';
import { useJsonLd, useMarketingPageSeo, useScrollReveal } from '@/hooks/useScrollReveal';
import '@/styles/landingV2.css';
import '@/styles/landingV2Paradox.css';
import '@/styles/editorial.css';

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function NewsPostPage() {
  const { slug = '' } = useParams();
  const post = getNewsPost(slug);

  useScrollReveal();
  useMarketingPageSeo({
    title: post ? `${post.title} · AI Web Company` : 'News · AI Web Company',
    description: post?.summary ?? 'Company news from AI Web Company.',
    canonicalPath: post ? `/news/${post.slug}` : '/news',
  });
  useJsonLd(
    post
      ? {
          '@context': 'https://schema.org',
          '@type': 'NewsArticle',
          headline: post.title,
          datePublished: post.date,
          description: post.summary,
          author: { '@type': 'Organization', name: 'AI Web Company' },
          publisher: {
            '@type': 'Organization',
            name: 'AI Web Company',
            url: SITE_ORIGIN,
          },
          mainEntityOfPage: `${SITE_ORIGIN}/news/${post.slug}`,
        }
      : { '@context': 'https://schema.org', '@type': 'WebPage' },
  );

  if (!post) return <Navigate to={NEWS_PATH} replace />;

  return (
    <div className="landing-v2 ed-page">
      <LandingNavV2 />
      <article>
        <header className="ed-report-hero">
          <div className="ed-wrap ed-report-hero-grid">
            <div>
              <Link className="ed-back" to={NEWS_PATH}>
                ← News
              </Link>
              <div className="ed-report-eyebrow">
                <span>AI Web Company</span>
                <span>·</span>
                <span>{post.category}</span>
              </div>
              <h1>{post.title}</h1>
              <p className="ed-report-deck">{post.summary}</p>
              <div className="ed-report-meta">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span>{post.category}</span>
              </div>
            </div>
            <div className="ed-number-card">
              <div className="ed-number-label">Company news</div>
              <strong>{post.date.slice(0, 4)}</strong>
              <span>{formatDate(post.date)}</span>
              <div className="ed-number-divider" />
              <div className="ed-number-callout">
                <b>{post.category}</b>
                <span>Published by AI Web Company</span>
              </div>
            </div>
          </div>
        </header>

        <section className="ed-report-section">
          <div className="ed-wrap ed-article-body">
            {post.body.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
            {post.productUrl ? (
              <p>
                <a className="ed-read" href={post.productUrl} target="_blank" rel="noopener noreferrer">
                  Product detail →
                </a>
              </p>
            ) : null}
          </div>
        </section>
      </article>
    </div>
  );
}
