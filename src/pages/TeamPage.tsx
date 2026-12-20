import { useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { LandingNavV2 } from '@/components/corp/LandingNavV2';
import { ABOUT_PATH, TEAM_PATH } from '@/lib/corpSiteRoutes';
import { useMarketingPageSeo } from '@/hooks/useScrollReveal';
import '@/styles/landingV2.css';
import '@/styles/landingV2Paradox.css';
import '@/styles/editorial.css';

const TEAM_API = 'https://us-central1-satexasai.cloudfunctions.net/teamApplyApi';

type Tab = 'executive' | 'board' | 'committees';
type Status = 'idle' | 'sending' | 'sent' | 'error';

const EXECUTIVE = [
  {
    name: 'Terry French',
    title: 'Founder & Chief Executive Officer',
    photo: '/marketing/terry-french-headshot.png',
    alt: 'Terry French smiling in front of a stone wall',
  },
] as const;

const BOARD = [
  {
    name: 'Terry French',
    title: 'Founder & Chair of the Board',
    photo: '/marketing/terry-french-headshot.png',
    alt: 'Terry French smiling in front of a stone wall',
  },
] as const;

const COMMITTEES = [
  {
    name: 'Community Stewardship',
    members: ['Terry French (Chair)', 'Open — community stewards invited'],
  },
  {
    name: 'Education & Workshops',
    members: ['Open — facilitators invited', 'Open — educators invited'],
  },
  {
    name: 'Data & Product Integrity',
    members: ['Terry French (Interim)', 'Open — technical contributors invited'],
  },
  {
    name: 'Sponsorship & Partnerships',
    members: ['Open — partnership leads invited'],
  },
] as const;

export function TeamPage() {
  useMarketingPageSeo({
    title: 'Leadership — SA Texas AI',
    description:
      'Meet the executive team, board, and standing committees shaping SA Texas AI in San Antonio.',
    canonicalPath: TEAM_PATH,
  });

  const initialTab = useMemo<Tab>(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash === 'board') return 'board';
    if (hash === 'committees') return 'committees';
    return 'executive';
  }, []);

  const [tab, setTab] = useState<Tab>(initialTab);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('');
  const [experience, setExperience] = useState('');
  const [availability, setAvailability] = useState('');
  const [followup, setFollowup] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  function selectTab(next: Tab) {
    setTab(next);
    const hash = next === 'executive' ? 'executive' : next;
    window.history.replaceState({}, '', `${TEAM_PATH}#${hash}`);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    const payload = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      interest: interest.trim(),
      experience: experience.trim(),
      availability: availability.trim(),
      followup,
    };
    if (!payload.name || !payload.email || !payload.interest || !payload.experience || !payload.availability) {
      setError('Please complete all fields.');
      return;
    }
    if (!payload.followup) {
      setError('Please confirm we can contact you about this form.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      setError('Enter a valid email address.');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(TEAM_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || 'failed');
      setStatus('sent');
      setName('');
      setEmail('');
      setInterest('');
      setExperience('');
      setAvailability('');
      setFollowup(false);
    } catch {
      setStatus('error');
      setError('Something went wrong. Email hello@satexasai.com and we will follow up.');
    }
  }

  const people = tab === 'board' ? BOARD : EXECUTIVE;
  const heading =
    tab === 'executive' ? 'Executive Management Team' : tab === 'board' ? 'Board of Directors' : 'Board Committees';

  return (
    <div className="landing-v2 ed-page">
      <LandingNavV2 />
      <section className="ed-leaders">
        <div className="ed-wrap">
          <p className="ed-leaders-crumb">
            <Link to={ABOUT_PATH}>About</Link>
            <span aria-hidden="true"> / </span>
            <span>Leadership</span>
          </p>
          <p className="ed-leaders-lede">
            Our team is focused on serving the world, building a trustworthy AI-network, inviting
            community stewardship, and keeping sponsorship and product decisions clear and accountable.
          </p>

          <div className="ed-leaders-tabs" role="tablist" aria-label="Leadership sections">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'executive'}
              className={tab === 'executive' ? 'is-active' : undefined}
              onClick={() => selectTab('executive')}
            >
              Executive Management Team
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'board'}
              className={tab === 'board' ? 'is-active' : undefined}
              onClick={() => selectTab('board')}
            >
              Board of Directors
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'committees'}
              className={tab === 'committees' ? 'is-active' : undefined}
              onClick={() => selectTab('committees')}
            >
              Board Committees
            </button>
          </div>

          <h1 className="ed-leaders-heading">{heading}</h1>

          {tab !== 'committees' ? (
            <div className="ed-leader-grid">
              {people.map((person) => (
                <article key={`${tab}-${person.name}-${person.title}`} className="ed-leader-card">
                  <img src={person.photo} alt={person.alt} />
                  <div>
                    <h2>{person.name}</h2>
                    <p>{person.title}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <>
              <div className="ed-committee-hero">
                <div className="ed-committee-hero-visual" aria-hidden="true">
                  <div className="ed-committee-hero-scene" />
                </div>
                <div className="ed-committee-hero-panel">
                  <h2>Board Committees</h2>
                  <a className="ed-committee-cta" href="#committee-roster">
                    View standing committees
                  </a>
                </div>
              </div>
              <div className="ed-committee-table" id="committee-roster">
                <header>
                  <h2>Standing committees</h2>
                  <p>As the organization takes shape</p>
                </header>
                <div className="ed-committee-grid">
                  {COMMITTEES.map((committee) => (
                    <section key={committee.name}>
                      <h3>{committee.name}</h3>
                      <ul>
                        {committee.members.map((member) => (
                          <li key={member}>{member}</li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      <section className="ed-join" id="join">
        <div className="ed-wrap ed-join-grid">
          <div>
            <p className="ed-kicker">Join our team</p>
            <h2>Help build America's most secure AI-network</h2>
            <p className="ed-intro">
              Share where you’d like to contribute. You’ll get a thank-you email with a copy of your application.
            </p>
          </div>
          <form className="ed-contact-form" onSubmit={onSubmit} noValidate>
            {status === 'sent' ? (
              <p className="ed-contact-success" role="status">
                Thanks — we received your interest and emailed you a copy of your application.
              </p>
            ) : null}
            {error ? (
              <p className="ed-contact-error" role="alert">
                {error}
              </p>
            ) : null}
            <label>
              Your name
              <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
            </label>
            <label>
              Email address
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </label>
            <label>
              Where would you like to contribute?
              <select value={interest} onChange={(e) => setInterest(e.target.value)} required>
                <option value="">Choose an area</option>
                <option>Community stewardship</option>
                <option>AI education and workshops</option>
                <option>Local data and research</option>
                <option>AI engineering and evaluation</option>
                <option>Partnerships or community organization</option>
                <option>Board / committee support</option>
                <option>Something else</option>
              </select>
            </label>
            <label>
              Tell us a little about your experience
              <textarea
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                rows={4}
                required
                placeholder="What would you like to help with?"
              />
            </label>
            <label>
              Availability
              <select value={availability} onChange={(e) => setAvailability(e.target.value)} required>
                <option value="">Choose one</option>
                <option>A few hours a month</option>
                <option>Several hours a week</option>
                <option>Project-based</option>
                <option>Let’s discuss</option>
              </select>
            </label>
            <label className="ed-check-row">
              <input type="checkbox" checked={followup} onChange={(e) => setFollowup(e.target.checked)} required />
              I’m comfortable being contacted about this interest form.
            </label>
            <button className="ed-btn ed-btn-primary" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send interest form'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
