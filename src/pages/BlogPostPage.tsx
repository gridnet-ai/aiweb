import { Link, Navigate, useParams } from 'react-router-dom';
import { LandingNavV2 } from '@/components/corp/LandingNavV2';
import { getBlogPost } from '@/content/blog';
import { SITE_ORIGIN } from '@/lib/aiWebCompanyBrand';
import { BLOG_PATH } from '@/lib/corpSiteRoutes';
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

export function BlogPostPage() {
  const { slug = '' } = useParams();
  const post = getBlogPost(slug);

  useScrollReveal();
  useMarketingPageSeo({
    title: post ? `${post.title} · AI Web Company` : 'Blog · AI Web Company',
    description: post?.summary ?? 'Company blog from AI Web Company.',
    canonicalPath: post ? `/blog/${post.slug}` : '/blog',
  });
  useJsonLd(
    post
      ? {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          datePublished: post.date,
          description: post.summary,
          author: { '@type': 'Organization', name: 'AI Web Company' },
          publisher: {
            '@type': 'Organization',
            name: 'AI Web Company',
            url: SITE_ORIGIN,
          },
          mainEntityOfPage: `${SITE_ORIGIN}/blog/${post.slug}`,
        }
      : { '@context': 'https://schema.org', '@type': 'WebPage' },
  );

  if (!post) return <Navigate to={BLOG_PATH} replace />;

  return (
    <div className="landing-v2 ed-page">
      <LandingNavV2 />
      <article>
        <header className="ed-report-hero">
          <div className="ed-wrap ed-report-hero-grid">
            <div>
              <Link className="ed-back" to={BLOG_PATH}>
                ← Articles
              </Link>
              <div className="ed-report-eyebrow">
                <span>AI Web Company</span>
                <span>·</span>
                <span>Article</span>
              </div>
              <h1>{post.title}</h1>
              <p className="ed-report-deck">{post.summary}</p>
              <div className="ed-report-meta">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </div>
            </div>
            <div className="ed-number-card">
              <div className="ed-number-label">Company article</div>
              <strong>{post.date.slice(0, 4)}</strong>
              <span>{formatDate(post.date)}</span>
            </div>
          </div>
        </header>
        <section className="ed-report-section">
          <div className="ed-wrap ed-article-body">
            {post.body.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
