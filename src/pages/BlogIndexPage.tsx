import { Link } from 'react-router-dom';
import { EditorialTabs } from '@/components/corp/EditorialTabs';
import { LandingNavV2 } from '@/components/corp/LandingNavV2';
import { BLOG_POSTS } from '@/content/blog';
import { blogPostPath } from '@/lib/corpSiteRoutes';
import { useMarketingPageSeo, useScrollReveal } from '@/hooks/useScrollReveal';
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

export function BlogIndexPage() {
  useScrollReveal();
  useMarketingPageSeo({
    title: 'Blog · AI Web Company',
    description: 'Long-form writing from AI Web Company — engineering, research, and culture.',
    canonicalPath: '/blog',
  });

  const posts = [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date));
  const [featured, secondary, ...rest] = posts;

  return (
    <div className="landing-v2 ed-page">
      <LandingNavV2 />
      <section className="ed-hero">
        <div className="ed-wrap">
          <p className="ed-kicker">Articles</p>
          <h1>
            Company writing on the <em>AI Web.</em>
          </h1>
          <p className="ed-lead">
            Long-form essays on the AI Web, research, and how the company builds.
          </p>
          <EditorialTabs current="articles" />
        </div>
      </section>

      <section className="ed-section">
        <div className="ed-wrap">
          {featured ? (
            <div className="ed-feature-grid">
              <Link className="ed-feature" to={blogPostPath(featured.slug)}>
                <div className="ed-art ed-art--report">
                  <span>AI Web Company · Article</span>
                  <b>{featured.title}</b>
                  <small>{formatDate(featured.date)}</small>
                </div>
                <div className="ed-feature-copy">
                  <div className="ed-meta">Article · {formatDate(featured.date)}</div>
                  <h2>{featured.title}</h2>
                  <p>{featured.summary}</p>
                  <span className="ed-read">Read the article →</span>
                </div>
              </Link>
              {secondary ? (
                <Link className="ed-feature" to={blogPostPath(secondary.slug)}>
                  <div className="ed-art ed-art--access">
                    <span>AI Web Company · Article</span>
                    <b>{secondary.title}</b>
                    <small>{formatDate(secondary.date)}</small>
                  </div>
                  <div className="ed-feature-copy">
                    <div className="ed-meta">Article · {formatDate(secondary.date)}</div>
                    <h2>{secondary.title}</h2>
                    <p>{secondary.summary}</p>
                    <span className="ed-read">Read the article →</span>
                  </div>
                </Link>
              ) : null}
            </div>
          ) : null}
          {rest.length > 0 ? (
            <div className="ed-story-list">
              {rest.map((post) => (
                <Link key={post.slug} className="ed-feature" to={blogPostPath(post.slug)}>
                  <div className="ed-feature-copy">
                    <div className="ed-meta">Article · {formatDate(post.date)}</div>
                    <h2>{post.title}</h2>
                    <p>{post.summary}</p>
                    <span className="ed-read">Read the article →</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
