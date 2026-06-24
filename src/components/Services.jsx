import { ArrowRight } from 'lucide-react';

const services = [
  {
    label:   'Residential',
    title:   'Interior\nDesign',
    text:    'Bespoke spaces that reflect your personality — from concept to final styling.',
    img:     'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85',
    span:    6,
    rowSpan: 2,
    tall:    true,
  },
  {
    label:   'Commercial',
    title:   'Office &\nHospitality',
    text:    'Environments that inspire productivity and elevate brand experience.',
    img:     'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=700&q=85',
    span:    6,
    tall:    false,
  },
  {
    label:   'Architecture',
    title:   'Architectural\nDesign',
    text:    'Structurally innovative buildings that fuse aesthetics with engineered precision.',
    img:     'https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=700&q=85',
    span:    4,
    tall:    false,
  },
  {
    label:   'Landscape',
    title:   'Outdoor\nSpaces',
    text:    'Curated gardens, terraces and landscape architecture that extend your living space.',
    img:     'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=700&q=85',
    span:    8,
    tall:    false,
  },
];

function ServiceCard({ s }) {
  return (
    <div
      className="service-card relative overflow-hidden group"
      style={{
        gridColumn: `span ${s.span}`,
        borderRadius: '20px',
        aspectRatio: s.tall ? '3/4' : s.span >= 6 ? '16/9' : '4/3',
        cursor: 'none',
      }}
      data-cursor="hover"
    >
      {/* Image */}
      <img
        src={s.img}
        alt={s.title}
        className="card-img absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay gradient */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: 'linear-gradient(to top, rgba(30,20,13,0.88) 0%, rgba(30,20,13,0.2) 55%, transparent 100%)',
        }}
      />

      {/* Content */}
      <div className="absolute inset-0 p-7 flex flex-col justify-end">
        <p className="text-[10px] tracking-widest uppercase mb-2" style={{ color: 'rgba(229,220,211,0.6)' }}>{s.label}</p>
        <h3
          className="text-white font-semibold mb-3 leading-tight"
          style={{
            fontSize: s.span >= 6 ? 'clamp(20px, 2.5vw, 34px)' : 'clamp(18px, 2vw, 26px)',
            letterSpacing: '-0.025em',
            whiteSpace: 'pre-line',
          }}
        >
          {s.title}
        </h3>
        <p className="text-[13px] leading-relaxed mb-5 max-w-[320px]" style={{ color: 'rgba(229,220,211,0.65)' }}>
          {s.text}
        </p>
        <div className="flex items-center gap-2 text-white">
          <span className="text-[11px] tracking-widest uppercase">Explore</span>
          <span className="explore-arrow">
            <ArrowRight size={14} strokeWidth={2} />
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  const col1 = services.filter((_, i) => i === 0); // tall card
  const col2 = services.filter((_, i) => i > 0);   // right column

  return (
    <section id="services" className="section" style={{ background: 'var(--bg)' }}>
      <div className="container">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="overline mb-4">What We Do</p>
            <h2 className="title-xl">
              Our core<br />
              <span className="serif-italic" style={{ color: 'var(--accent)' }}>services.</span>
            </h2>
          </div>
          <p className="text-base leading-relaxed max-w-[340px]" style={{ color: 'var(--fg-muted)' }}>
            A full spectrum of design services to transform any space — from initial concept to final installation.
          </p>
        </div>

        {/* Bento Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gridTemplateRows: 'auto',
            gap: '20px',
          }}
        >
          {/* Large tall card — col 1-6, row 1-2 */}
          <div style={{ gridColumn: '1 / 7', gridRow: '1 / 3' }}>
            <div
              className="service-card relative overflow-hidden group h-full"
              style={{ borderRadius: '20px', minHeight: '520px', cursor: 'none' }}
              data-cursor="hover"
            >
              <img
                src={services[0].img}
                alt={services[0].title}
                className="card-img absolute inset-0 w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(30,20,13,0.88) 0%, rgba(30,20,13,0.2) 55%, transparent 100%)' }}
              />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <p className="text-[10px] tracking-widest uppercase mb-2" style={{ color: 'rgba(229,220,211,0.6)' }}>Residential</p>
                <h3 className="text-white font-semibold mb-3 leading-tight" style={{ fontSize: 'clamp(26px, 3vw, 44px)', letterSpacing: '-0.03em' }}>
                  Interior<br />Design
                </h3>
                <p className="text-[14px] leading-relaxed mb-6 max-w-[300px]" style={{ color: 'rgba(229,220,211,0.65)' }}>
                  Bespoke spaces that reflect your personality — from concept to final styling.
                </p>
                <div className="flex items-center gap-2 text-white">
                  <span className="text-[11px] tracking-widest uppercase">Explore</span>
                  <span className="explore-arrow"><ArrowRight size={14} strokeWidth={2} /></span>
                </div>
              </div>
            </div>
          </div>

          {/* Right top — spans 6 */}
          <div style={{ gridColumn: '7 / 13', gridRow: '1' }}>
            <div className="service-card relative overflow-hidden group" style={{ borderRadius: '20px', aspectRatio: '16/9', cursor: 'none' }} data-cursor="hover">
              <img src={services[1].img} alt="Office" className="card-img absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(30,20,13,0.88) 0%, rgba(30,20,13,0.2) 55%, transparent 100%)' }} />
              <div className="absolute inset-0 p-7 flex flex-col justify-end">
                <p className="text-[10px] tracking-widest uppercase mb-2" style={{ color: 'rgba(229,220,211,0.6)' }}>Commercial</p>
                <h3 className="text-white font-semibold mb-3 leading-tight" style={{ fontSize: 'clamp(18px, 2vw, 28px)', letterSpacing: '-0.025em' }}>Office &amp; Hospitality</h3>
                <p className="text-[13px] leading-relaxed mb-4" style={{ color: 'rgba(229,220,211,0.65)' }}>Environments that inspire productivity and elevate brand experience.</p>
                <div className="flex items-center gap-2 text-white">
                  <span className="text-[11px] tracking-widest uppercase">Explore</span>
                  <span className="explore-arrow"><ArrowRight size={14} strokeWidth={2} /></span>
                </div>
              </div>
            </div>
          </div>

          {/* Right bottom left — spans 4 */}
          <div style={{ gridColumn: '7 / 10', gridRow: '2' }}>
            <div className="service-card relative overflow-hidden group" style={{ borderRadius: '20px', aspectRatio: '4/3', cursor: 'none' }} data-cursor="hover">
              <img src={services[2].img} alt="Architecture" className="card-img absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(30,20,13,0.88) 0%, rgba(30,20,13,0.2) 55%, transparent 100%)' }} />
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <p className="text-[10px] tracking-widest uppercase mb-1" style={{ color: 'rgba(229,220,211,0.6)' }}>Architecture</p>
                <h3 className="text-white font-semibold leading-tight mb-2" style={{ fontSize: 'clamp(16px, 1.5vw, 22px)', letterSpacing: '-0.025em' }}>Architectural Design</h3>
                <div className="flex items-center gap-2 text-white">
                  <span className="text-[11px] tracking-widest uppercase">Explore</span>
                  <span className="explore-arrow"><ArrowRight size={14} strokeWidth={2} /></span>
                </div>
              </div>
            </div>
          </div>

          {/* Right bottom right — spans 2 */}
          <div style={{ gridColumn: '10 / 13', gridRow: '2' }}>
            <div className="service-card relative overflow-hidden group" style={{ borderRadius: '20px', aspectRatio: '4/3', cursor: 'none' }} data-cursor="hover">
              <img src={services[3].img} alt="Landscape" className="card-img absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(30,20,13,0.88) 0%, rgba(30,20,13,0.2) 55%, transparent 100%)' }} />
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <p className="text-[10px] tracking-widest uppercase mb-1" style={{ color: 'rgba(229,220,211,0.6)' }}>Landscape</p>
                <h3 className="text-white font-semibold leading-tight mb-2" style={{ fontSize: 'clamp(16px, 1.5vw, 22px)', letterSpacing: '-0.025em' }}>Outdoor Spaces</h3>
                <div className="flex items-center gap-2 text-white">
                  <span className="text-[11px] tracking-widest uppercase">Explore</span>
                  <span className="explore-arrow"><ArrowRight size={14} strokeWidth={2} /></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
