import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ClipboardList,
  Download,
  Factory,
  MessageSquare,
  Radio,
  Shield,
  Users,
  Wrench,
} from 'lucide-react';
import { PhizzyWaitlistSection } from '@/components/corp/PhizzyWaitlist';
import { AIWIFI_PRODUCT_PATH } from '@/lib/corpSiteRoutes';
import {
  PHIZZY_MANUFACTURING_ONE_PAGER_PDF,
  PHIZZY_MANUFACTURING_ONE_PAGER_PREVIEW,
} from '@/lib/phizzyFilms';

const FEATURE_CARDS = [
  {
    title: 'Department-specific AI agents',
    body: 'Give floor workers an AI agent they can ask about their department’s equipment and procedures. Answers come from approved site documents, at the workstation or on the floor.',
    image: '/corporate/network/videos/phizzy-factory-campus.jpg',
    alt: 'Manufacturing campus with Phizzy nodes on factory rooftops.',
    href: '#shop-floor',
    link: 'See shop-floor use',
  },
  {
    title: 'Managed Ai-WiFi at the edge',
    body: 'Phizzy G1 is a compact Ai-WiFi gateway. AIWEB operates the managed network and provides a web app employees can open on a phone, tablet, or computer.',
    image: '/corporate/network/portable-network-router.jpg',
    alt: 'Ai-WiFi router connected to a laptop.',
    href: AIWIFI_PRODUCT_PATH,
    link: 'View Ai-WiFi specs',
  },
  {
    title: 'Industrial data and equipment context',
    body: 'Connect approved devices at the edge and use local network activity to help create a department operations report for maintenance, vendors, and training.',
    image: '/corporate/network/aiwifi-router-ports.png',
    alt: 'Rear of the Ai-WiFi router showing USB, LAN, WAN, and power ports.',
    href: '#operations-report',
    link: 'See the report workflow',
  },
] as const;

const HARDWARE_CARDS = [
  {
    title: 'Phizzy G1',
    body: 'Compact gateway for one department. Working prototype in the original factory housing, designed to put managed Wi-Fi and a department AI agent in one device.',
    image: '/corporate/network/videos/phizzy-gen1.png',
    alt: 'Phizzy G1 compact Ai-WiFi gateway.',
    href: PHIZZY_MANUFACTURING_ONE_PAGER_PDF,
    link: 'Download one-pager',
    download: true,
  },
  {
    title: 'Managed Ai-WiFi',
    body: 'Local network for phones, tablets, laptops, and approved shop-floor devices. Workers reach the agent from the AIWEB App or Browser.',
    image: '/corporate/network/aiwifi-router-front.png',
    alt: 'Front of the navy Ai-WiFi router.',
    href: AIWIFI_PRODUCT_PATH,
    link: 'View data sheet',
    download: false,
  },
  {
    title: 'Department AI agent',
    body: 'Ask questions about equipment, procedures, and shift handoffs. The agent uses approved procedures, equipment guides, and local workflows.',
    image: '/corporate/network/people-enterprise-portable.jpg',
    alt: 'Team working together around a laptop and portable Ai-WiFi router.',
    href: '#shop-floor',
    link: 'See worker use',
    download: false,
  },
  {
    title: 'Connected devices',
    body: 'Optional integrations can include phones, wearables, tablets, laptops, desktops, cameras, speakers, and displays.',
    image: '/corporate/network/aiwifi-router-ports.png',
    alt: 'Ai-WiFi router ports used to connect approved devices.',
    href: '#operations-report',
    link: 'See connected workflow',
    download: false,
  },
] as const;

const ACTION_CARDS = [
  {
    Icon: Factory,
    title: 'Shop floor',
    body: 'Workers ask questions in plain language about equipment and procedures without leaving the department to hunt through manuals and message threads.',
  },
  {
    Icon: Wrench,
    title: 'Maintenance',
    body: 'Place Phizzy units in designated work zones. Technicians ask questions, relay messages, and document work with photos, video, and notes.',
  },
  {
    Icon: Users,
    title: 'Shift handoff',
    body: 'Capture notes, questions, troubleshooting steps, and recurring stoppages so the incoming crew sees what happened, what was tried, and what still needs attention.',
  },
] as const;

const INDUSTRIES = [
  'Automotive and heavy equipment',
  'Semiconductors and electronics',
  'City, county, or state government',
  'Small and midsize manufacturers',
  'Machine shops and industrial facilities',
  'Aerospace, defense, and military bases',
] as const;

const FAQS = [
  {
    q: 'What is Phizzy G1?',
    a: 'Phizzy G1 is a compact Ai-WiFi gateway that brings AI to the edge of a manufacturing site. It gives factory workers a department-specific AI agent they can use from a phone or computer.',
  },
  {
    q: 'What problem does it solve on the shop floor?',
    a: 'Answers about equipment, procedures, and shift activity are often scattered across manuals, message threads, and coworkers. Workers lose time tracking down the right information. Phizzy puts that context in the department where the work happens.',
  },
  {
    q: 'What is new about this approach?',
    a: 'Managed Wi-Fi and a department-specific AI agent live in one device that can be deployed one department at a time. The agent uses approved site documents, relays messages over the local network, and produces an operational report based on the activity it can observe.',
  },
  {
    q: 'Who is the first target customer?',
    a: 'A small or midsize manufacturer willing to pilot Phizzy G1 in one department. The first buyer is typically a site with multiple work areas and shifts.',
  },
  {
    q: 'How does a pilot start?',
    a: 'Choose a department and the workflows you want to support. AIWEB works with your team to define what the agent can access and what the operations report should cover. Maintenance and production-shift intelligence are the two starting offers.',
  },
  {
    q: 'What can the agent access?',
    a: 'Approved procedures, equipment guides, and local workflows for one department. Optional device connections can add context from phones, cameras, wearables, and other approved equipment.',
  },
] as const;

export function PhizzyManufacturingSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="phizzy-mfg">
      <section className="phizzy-mfg-intro" aria-labelledby="phizzy-mfg-intro-title">
        <h2 id="phizzy-mfg-intro-title">AI at the edge for the shop floor</h2>
        <p>
          The AI Web Company builds physical AI agents and managed Ai-WiFi networks that bring AI to
          the edge. Our first product, Phizzy G1, is a compact gateway designed to give factory
          workers an AI agent they can ask about their department’s equipment and procedures and use
          to relay messages over the local network.
        </p>
      </section>

      <section className="phizzy-mfg-features" aria-label="Manufacturing capabilities">
        {FEATURE_CARDS.map((card) => (
          <article key={card.title} className="phizzy-mfg-card">
            <figure>
              <img src={card.image} alt={card.alt} />
            </figure>
            <h3>{card.title}</h3>
            <p>{card.body}</p>
            {card.href.startsWith('#') ? (
              <a href={card.href}>{card.link}</a>
            ) : (
              <Link to={card.href}>{card.link}</Link>
            )}
          </article>
        ))}
      </section>

      <section className="phizzy-mfg-hardware" aria-labelledby="phizzy-mfg-hardware-title">
        <h2 id="phizzy-mfg-hardware-title">Meet the shop floor with Phizzy G1</h2>
        <p className="phizzy-mfg-hardware-lede">
          Start with one department. Deploy managed Ai-WiFi and a department AI agent together, then
          add approved devices as the pilot needs them.
        </p>
        <div className="phizzy-mfg-hardware-grid">
          {HARDWARE_CARDS.map((card) => (
            <article key={card.title} className="phizzy-mfg-hw">
              <figure>
                <img src={card.image} alt={card.alt} />
              </figure>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
              {card.download ? (
                <a className="phizzy-mfg-pill" href={card.href} download>
                  {card.link}
                </a>
              ) : card.href.startsWith('#') ? (
                <a className="phizzy-mfg-pill" href={card.href}>
                  {card.link}
                </a>
              ) : (
                <Link className="phizzy-mfg-pill" to={card.href}>
                  {card.link}
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="phizzy-mfg-split" id="shop-floor" aria-labelledby="phizzy-mfg-split-title">
        <div>
          <p className="phizzy-mfg-kicker">Shop-floor agents</p>
          <h2 id="phizzy-mfg-split-title">Ask the department agent from a phone or computer</h2>
          <p>
            Phizzy G1 is a compact Ai-WiFi gateway that brings AI to the edge of a manufacturing
            site. Floor workers can ask a department-specific AI agent questions about equipment,
            procedures, and shift handoffs from a phone or computer. Today, those answers are often
            scattered across manuals, message threads, and coworkers, so workers lose time tracking
            down the right information.
          </p>
          <p>
            What’s new is putting managed Wi-Fi and a department-specific AI agent in one device that
            can be deployed one department at a time. In our proposed pilot, the agent will use
            approved site documents to answer questions, relay messages over the local network, and
            produce an operational report based on the activity it can observe.
          </p>
        </div>
        <figure>
          <img
            src="/corporate/network/videos/phizzy-factory-campus.jpg"
            alt="Advanced manufacturing campus prepared for Phizzy edge coverage."
          />
        </figure>
      </section>

      <section className="phizzy-mfg-action" aria-labelledby="phizzy-mfg-action-title">
        <h2 id="phizzy-mfg-action-title">Phizzy G1 in action</h2>
        <p>
          AIWEB builds physical AI agents and managed Ai-WiFi networks for the factory floor. Start
          with maintenance, production, or shift intelligence in one department.
        </p>
        <div className="phizzy-mfg-action-grid">
          {ACTION_CARDS.map((card) => (
            <article key={card.title}>
              <card.Icon size={28} strokeWidth={1.8} aria-hidden />
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="phizzy-mfg-report" id="operations-report" aria-labelledby="phizzy-mfg-report-title">
        <ClipboardList size={28} strokeWidth={1.8} aria-hidden />
        <div>
          <h2 id="phizzy-mfg-report-title">Department operations report</h2>
          <p>
            The reporting workflow is designed to summarize recurring questions, messages relayed,
            and workflow issues based on approved activity the agent observes through the AI network.
            The report can help surface bottlenecks, recurring equipment or vendor issues, and staff
            training needs.
          </p>
        </div>
      </section>

      <section className="phizzy-mfg-onepager" id="one-pager" aria-labelledby="phizzy-mfg-onepager-title">
        <div className="phizzy-mfg-onepager-copy">
          <p className="phizzy-mfg-kicker">Manufacturing</p>
          <h2 id="phizzy-mfg-onepager-title">See our One pager</h2>
          <p>
            Download the Phizzy G1 manufacturing one-pager. It covers the shop-floor problem, managed
            Ai-WiFi, the department AI agent, connected devices, internal communication, and the
            operations report.
          </p>
          <a className="phizzy-mfg-btn" href={PHIZZY_MANUFACTURING_ONE_PAGER_PDF} download>
            <Download size={16} strokeWidth={2.2} aria-hidden />
            Download the one-pager
          </a>
        </div>
        <a
          className="phizzy-mfg-onepager-preview"
          href={PHIZZY_MANUFACTURING_ONE_PAGER_PDF}
          download
          aria-label="Download the Phizzy G1 manufacturing one-pager PDF"
        >
          <img
            src={PHIZZY_MANUFACTURING_ONE_PAGER_PREVIEW}
            alt="Preview of the AIWEB Phizzy G1 manufacturing one-pager."
          />
        </a>
      </section>

      <section className="phizzy-mfg-industries" aria-labelledby="phizzy-mfg-industries-title">
        <h2 id="phizzy-mfg-industries-title">Built for the manufacturers and buyers in this region</h2>
        <p>
          The first target is a small or midsize manufacturer willing to pilot Phizzy G1 in one
          department. The same platform also fits automotive, electronics, public facilities, and
          longer-term defense sites.
        </p>
        <ul>
          {INDUSTRIES.map((industry) => (
            <li key={industry}>{industry}</li>
          ))}
        </ul>
      </section>

      <section className="phizzy-mfg-worker" aria-labelledby="phizzy-mfg-worker-title">
        <MessageSquare size={28} strokeWidth={1.8} aria-hidden />
        <div>
          <h2 id="phizzy-mfg-worker-title">Department-specific AI agents for the shop floor</h2>
          <p>
            Workers can ask questions about equipment and procedures, share shift updates, and relay
            messages over the local network.
          </p>
        </div>
        <Radio size={28} strokeWidth={1.8} aria-hidden />
        <div>
          <h2>Industrial data, sensing, and equipment context</h2>
          <p>
            Phizzy G1 is designed to connect approved devices at the edge and use local network
            activity to help create a department operations report.
          </p>
        </div>
      </section>

      <section className="phizzy-mfg-faq" aria-labelledby="phizzy-mfg-faq-title">
        <h2 id="phizzy-mfg-faq-title">Frequently asked questions</h2>
        <div>
          {FAQS.map((item, index) => {
            const open = openFaq === index;
            return (
              <div key={item.q} className="phizzy-mfg-faq-item">
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenFaq(open ? null : index)}
                >
                  {item.q}
                </button>
                {open ? <p>{item.a}</p> : null}
              </div>
            );
          })}
        </div>
      </section>

      <section className="phizzy-mfg-close" aria-labelledby="phizzy-mfg-close-title">
        <div>
          <p className="phizzy-mfg-kicker">Pilot Phizzy G1</p>
          <h2 id="phizzy-mfg-close-title">Start with one department</h2>
          <p>
            Choose a department and the workflows you want to support. We’ll work with your team to
            define what the agent can access and what the operations report should cover.
          </p>
        </div>
        <PhizzyWaitlistSection
          source="phizzy-page-advanced-manufacturing"
          heading="Join the waitlist"
          lede="Join the Phizzy waitlist for advanced manufacturing. Leave your email and we’ll welcome you to the list."
        />
      </section>

      <p className="phizzy-mfg-legal">
        <Shield size={16} strokeWidth={2} aria-hidden />
        Working prototype. Pilot access, approved documents, and connected devices are defined with
        each site.
      </p>
    </div>
  );
}
