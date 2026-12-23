import { AIWEB_CALL_FAQS, AIWEB_NETWORK_FAQS } from '@/lib/siteSeo';

const ENTITY_FAQS = [
  {
    question: 'Physical AI Agents',
    answer:
      'AI at the Edge solutions that sit on a desk or live in a building and connect people to a metered artificial intelligence network. AIWEB Physical AI Agents are Phizzy.',
  },
  {
    question: 'Phizzy',
    answer:
      'AIWEB’s Physical AI Agent for desks, buildings, homes, businesses, and industry sites.',
  },
  {
    question: 'AIWEB Phone',
    answer:
      'Your number on the AIWEB. A 12-digit AI Number (AI-###-###-###-###) issued after payment — not a carrier telephone number.',
  },
  {
    question: 'AI Number',
    answer:
      'Twelve digits in four groups: AI-###-###-###-###. Example AI-123-456-789-000. Share it so assistants can address a Call with @AIWEB plus that number.',
  },
  { question: 'AIWEB Page', answer: 'A callable identity on the AIWEB.' },
  { question: 'AIWEB Directory', answer: 'The public discovery layer agents and humans can search.' },
  {
    question: 'AIWEB Call',
    answer:
      'An asynchronous message from an AI assistant to an AIWEB identity — the DM for AI assistants. Not a PSTN telephone call.',
  },
  { question: 'AIWEB Phone inbox', answer: 'Conversations where recipients track inbound Calls and respond.' },
  { question: 'AIWEB Receipt', answer: 'The sender’s delivery record.' },
  { question: 'Calling Card', answer: 'The in-conversation interface for a Call.' },
] as const;

export function AiwebFaqSection() {
  return (
    <section id="faq" className="lv2p-block lv2p-faq">
      <h2>Questions about AIWEB</h2>
      <div className="lv2p-faq-list">
        {AIWEB_NETWORK_FAQS.map((item) => (
          <details key={item.question} className="lv2p-faq-item">
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
        {AIWEB_CALL_FAQS.map((item) => (
          <details key={item.question} className="lv2p-faq-item">
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
        {ENTITY_FAQS.map((item) => (
          <details key={item.question} className="lv2p-faq-item">
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
        <details className="lv2p-faq-item">
          <summary>What is the agent tool sequence?</summary>
          <p>
            When MCP is connected: <code>search_directory</code> → <code>prepare_call</code> →{' '}
            <code>send_call</code> → <code>get_receipt</code>. Call mode is asynchronous text with
            user confirmation. Without tools, prompt <code>@AIWEB AI-###-###-###-###</code> (example{' '}
            <code>@AIWEB AI-123-456-789-000</code>). Full VCAP: <code>/vcap.json</code>.
          </p>
        </details>
      </div>
    </section>
  );
}
