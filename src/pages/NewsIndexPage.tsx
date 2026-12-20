import { Link } from 'react-router-dom';
import { EditorialTabs } from '@/components/corp/EditorialTabs';
import { LandingNavV2 } from '@/components/corp/LandingNavV2';
import { BLOG_POSTS } from '@/content/blog';
import { NEWS_POSTS } from '@/content/news';
import { BLOG_PATH, blogPostPath, newsPostPath, RESEARCH_PATH } from '@/lib/corpSiteRoutes';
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

export function NewsIndexPage() {
  useScrollReveal();
  useMarketingPageSeo({
    title: 'News · AI Web Company',
    description:
      'Company news and funding announcements from AI Web Company — rounds, partnerships, and milestones.',
    canonicalPath: '/news',
  });

  const posts = [...NEWS_POSTS].sort((a, b) => b.date.localeCompare(a.date));
  const articles = [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date));
  const [featured, secondary, ...rest] = posts;

  return (
    <div className="landing-v2 ed-page">
      <LandingNavV2 />
      <section className="ed-hero">
        <div className="ed-wrap">
          <p className="ed-kicker">The newsroom</p>
          <h1>
            Stories and updates from the <em>AIWEB</em> network.
          </h1>
          <p className="ed-lead">
            Company news, articles, and research on managed AI networks for cities and enterprises.
          </p>
          <EditorialTabs current="news" />
        </div>
      </section>

      <section className="ed-section">
        <div className="ed-wrap">
          {featured ? (
            <div className="ed-feature-grid">
              <Link className="ed-feature" to={newsPostPath(featured.slug)}>
                <div className="ed-art ed-art--report">
                  <span>AI Web Company · {featured.category}</span>
                  <b>{featured.title}</b>
                  <small>{formatDate(featured.date)}</small>
                </div>
                <div className="ed-feature-copy">
                  <div className="ed-meta">
                    {featured.category} · {formatDate(featured.date)}
                  </div>
                  <h2>{featured.title}</h2>
                  <p>{featured.summary}</p>
                  <span className="ed-read">Read the story →</span>
                </div>
              </Link>

              {secondary ? (
                <Link className="ed-feature ed-feature--secondary" to={newsPostPath(secondary.slug)}>
                  <div className="ed-art ed-art--access">
                    <span>AI Web Company · {secondary.category}</span>
                    <b>{secondary.title}</b>
                    <small>{formatDate(secondary.date)}</small>
                  </div>
                  <div className="ed-feature-copy">
                    <div className="ed-meta">
                      {secondary.category} · {formatDate(secondary.date)}
                    </div>
                    <h2>{secondary.title}</h2>
                    <p>{secondary.summary}</p>
                    <span className="ed-read">Read the story →</span>
                  </div>
                </Link>
              ) : null}
            </div>
          ) : null}

          {rest.length > 0 ? (
            <div className="ed-story-list">
              {rest.map((post) => (
                <Link key={post.slug} className="ed-feature" to={newsPostPath(post.slug)}>
                  <div className="ed-feature-copy">
                    <div className="ed-meta">
                      {post.category} · {formatDate(post.date)}
                    </div>
                    <h2>{post.title}</h2>
                    <p>{post.summary}</p>
                    <span className="ed-read">Read the story →</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : null}

          <div className="ed-bottom-row">
            <div>
              <p className="ed-kicker">Articles</p>
              <h2>Company writing</h2>
            </div>
            <Link className="ed-btn ed-btn-dark" to={BLOG_PATH}>
              Browse articles →
            </Link>
          </div>

          <div className="ed-topic-grid">
            {articles.map((article, index) => (
              <Link key={article.slug} className="ed-topic-card" to={blogPostPath(article.slug)}>
                <span>
                  {String(index + 1).padStart(2, '0')} · Article
                </span>
                <b>{article.title}</b>
                <small>{article.summary}</small>
              </Link>
            ))}
            <Link className="ed-topic-card" to={RESEARCH_PATH}>
              <span>03 · Research</span>
              <b>District One AI visibility</b>
              <small>Open the research library →</small>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
