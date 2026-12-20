import { useId, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { submitPhizzyWaitlist } from '@/lib/phizzyWaitlist';
import { PRIVACY_PATH } from '@/lib/corpSiteRoutes';

type PhizzyWaitlistSectionProps = {
  source: string;
  heading?: string;
  lede?: string;
};

export function PhizzyWaitlistSection({
  source,
  heading = 'Join the waitlist',
  lede = 'Leave your email and we’ll welcome you to the Phizzy list.',
}: PhizzyWaitlistSectionProps) {
  const titleId = useId();
  const emailId = useId();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setStatus('loading');
    setError('');
    const result = await submitPhizzyWaitlist({
      email,
      source,
      page: typeof window !== 'undefined' ? window.location.pathname : '',
    });
    if (!result.ok) {
      setStatus('error');
      setError(result.error);
      return;
    }
    setStatus('done');
    setEmail('');
  };

  return (
    <section className="phizzy-waitlist" aria-labelledby={titleId}>
      <h2 id={titleId}>{heading}</h2>
      {status === 'done' ? (
        <p className="phizzy-waitlist-done" role="status">
          Welcome to the waitlist. Check your email for a confirmation.
        </p>
      ) : (
        <>
          <p className="phizzy-waitlist-lede">{lede}</p>
          <form className="phizzy-waitlist-form" onSubmit={onSubmit}>
            <label className="sr-only" htmlFor={emailId}>
              Email
            </label>
            <input
              id={emailId}
              type="email"
              name="email"
              autoComplete="email"
              required
              placeholder="you@company.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={status === 'loading'}
            />
            <button type="submit" className="phizzy-waitlist-submit" disabled={status === 'loading'}>
              {status === 'loading' ? 'Joining…' : 'Join the waitlist'}
            </button>
          </form>
          <p className="phizzy-waitlist-note">
            We’ll send a welcome email to confirm you’re on the list.{' '}
            <Link to={PRIVACY_PATH}>Privacy Policy</Link>
          </p>
          {error ? (
            <p className="phizzy-waitlist-error" role="alert">
              {error}
            </p>
          ) : null}
        </>
      )}
    </section>
  );
}
