import { useState } from 'react';

const faqs = [
  {
    q: 'What types of projects do you specialize in?',
    a: 'We work across residential, commercial, and hospitality sectors — from intimate apartment renovations to large-scale architectural commissions. Our portfolio spans 20+ countries and includes award-winning projects in every category.',
  },
  {
    q: 'How long does a typical project take?',
    a: 'Timelines vary significantly based on scope. A residential interior project typically runs 3–9 months from concept approval to handover. Architectural projects may span 12–36 months depending on permitting and construction complexity.',
  },
  {
    q: 'Do you offer virtual or remote design services?',
    a: 'Yes. We offer a comprehensive remote design service that includes digital mood boards, 3D renders, material sample kits by post, and video-call consultations — allowing us to collaborate with clients globally.',
  },
  {
    q: 'What is your fee structure?',
    a: 'We work on a fixed-fee basis agreed upon at project inception, ensuring full transparency. Fees are scoped following an initial discovery consultation and are based on project complexity and square footage.',
  },
  {
    q: 'Can I involve my own contractor or builder?',
    a: 'Absolutely. We are happy to work alongside your preferred contractors. We also maintain a trusted network of specialist artisans and craftspeople should you require recommendations.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section
      id="faq"
      className="section"
      style={{ scrollMarginTop: '76px' }}
    >
    <div
      className="container"
      style={{
        maxWidth: "1400px",
        margin: "0 auto",
        padding: "0 clamp(20px, 4vw, 48px)",
      }}
    >
        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-16 lg:gap-24">

          {/* Left sticky label */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p 
              className="underline mb-4" 
              style={{
                fontSize: "20px",
                fontWeight: 500,
              }}
            >
            Got Questions?
            </p>
            <h2 className="title-xl mb-6">
              Frequently<br />
              <span className="serif-italic" style={{ color: 'var(--accent)' }}>asked.</span>
            </h2>
            <p className="text-base leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
              Can't find what you're looking for? Reach out and our team will be happy to help.
            </p>
            <a href="#contact" className="btn-outline self-start inline-flex mt-8">
              Contact Us
            </a>
          </div>

          {/* Right accordion */}
          <div className="flex flex-col">
            {faqs.map((faq, i) => {
              const isOpen = open === i;
              return (
                <div key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between py-6 text-left gap-6"
                  >
                    <span
                      className="font-medium leading-snug"
                      style={{ fontSize: 'clamp(15px, 1.5vw, 18px)' }}
                    >
                      {faq.q}
                    </span>
                    {/* Plus / Minus */}
                    <span
                      className="flex-shrink-0 flex items-center justify-center"
                      style={{
                        width: 36, height: 36,
                        border: '1px solid var(--border)',
                        borderRadius: '50%',
                        transition: 'all 0.35s var(--ease)',
                        background: isOpen ? 'var(--fg)' : 'transparent',
                        color: isOpen ? 'var(--bg)' : 'var(--fg)',
                      }}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        style={{ width: 16, height: 16, transition: 'transform 0.35s var(--ease)', transform: isOpen ? 'rotate(45deg)' : 'none' }}
                      >
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </span>
                  </button>

                  <div className={`accordion-content ${isOpen ? 'open' : ''}`}>
                    <div>
                      <p
                        className="text-[15px] leading-relaxed pb-6"
                        style={{ color: 'var(--fg-muted)' }}
                      >
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
