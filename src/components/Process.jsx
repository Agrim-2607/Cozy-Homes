const steps = [
  {
    num: '01',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" style={{ width: 32, height: 32 }}>
        <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>
      </svg>
    ),
    title: 'Discover',
    text:  'We begin with a deep listening session — understanding your lifestyle, vision, and spatial requirements.',
  },
  {
    num: '02',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" style={{ width: 32, height: 32 }}>
        <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
      </svg>
    ),
    title: 'Design',
    text:  'Our team crafts mood boards, architectural drawings, and 3D renders to bring the concept to life.',
  },
  {
    num: '03',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" style={{ width: 32, height: 32 }}>
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
      </svg>
    ),
    title: 'Detail',
    text:  'Material selection, joinery specifications, lighting design, and procurement — every detail refined.',
  },
  {
    num: '04',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" style={{ width: 32, height: 32 }}>
        <polyline points="20 6 9 17 4 12"/>
      </svg>
    ),
    title: 'Deliver',
    text:  'Precision installation and final styling to hand over a space that exceeds every expectation.',
  },
];

export default function Process() {
  return (
    <section id="process" className="section" style={{ background: 'var(--bg)', scrollMarginTop: '76px' }}>
      <div className="container">
        <hr className="divider mb-20" />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <p 
              className="underline mb-4"
              style={{
                fontSize: "20px",
                fontWeight: 500,
              }}
            >
              How We Work?
            </p>
            <h2 className="title-xl">
              Our design<br />
              <span className="serif-italic" style={{ color: 'var(--accent)' }}>process.</span>
            </h2>
          </div>
          <p className="text-base leading-relaxed max-w-[320px]" style={{ color: 'var(--fg-muted)' }}>
            A proven framework that transforms your brief into a beautifully executed reality.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: 'var(--border)' }}>
          {steps.map((s) => (
            <div
              key={s.num}
              className="flex flex-col gap-5 p-8 group transition-all duration-500"
              style={{ background: 'var(--bg)' }}
            >
              <div className="flex items-start justify-between">
                <div style={{ color: 'var(--accent)' }}>{s.icon}</div>
                <span className="text-[11px] font-medium tracking-widest" style={{ color: 'var(--fg-muted)' }}>{s.num}</span>
              </div>
              <div>
                <h3
                  className="font-semibold mb-3"
                  style={{ fontSize: 'clamp(20px, 2vw, 28px)', letterSpacing: '-0.025em' }}
                >
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--fg-muted)' }}>
                  {s.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        <hr className="divider mt-10" />
      </div>
    </section>
  );
}
