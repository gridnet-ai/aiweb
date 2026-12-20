import { Link } from 'react-router-dom';
import { BLOG_PATH, NEWS_PATH, RESEARCH_PATH } from '@/lib/corpSiteRoutes';

export function EditorialTabs({ current }: { current: 'news' | 'articles' | 'research' }) {
  return (
    <div className="ed-tabs">
      <Link className={current === 'news' ? 'is-current' : undefined} to={NEWS_PATH}>
        News
      </Link>
      <Link className={current === 'articles' ? 'is-current' : undefined} to={BLOG_PATH}>
        Articles
      </Link>
      <Link className={current === 'research' ? 'is-current' : undefined} to={RESEARCH_PATH}>
        Research reports
      </Link>
    </div>
  );
}
