import { ArrowRight, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ paddingTop: '76px' }}
    >
      {/* Ambient blobs */}
      <div
        className="glow-blob"
        style={{
          width: '700px', height: '700px',
          background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)',
          top: '-180px', right: '-120px',
          animationDelay: '0s',
        }}
      />
      <div
        className="glow-blob"
        style={{
          width: '400px', height: '400px',
          background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)',
          bottom: '60px', left: '8%',
          animationDelay: '4s',
          opacity: 0.12,
        }}
      />

      <div className="container w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_58%] gap-10 lg:gap-16 items-center min-h-[calc(100vh-76px)] py-16">

          {/* Left — text */}
          <div className="flex flex-col justify-center gap-4 order-2 lg:order-1">

            {/* Overline */}
            <div className="flex items-center gap-3">
              <span className="overline">Interior / Architecture / Studio</span>
              <div className="h-px flex-1 max-w-[40px]" style={{ background: 'var(--accent)', opacity: 0.6 }} />
            </div>

            {/* Headline */}
            <h1 className="display" style={{ fontWeight: 700 }}>
              Inspired<br />
              <span className="serif-italic" style={{ fontWeight: 400, fontSize: '0.88em' }}>
                Spaces,
              </span>{' '}
              <br />
              Elevated<br />
              Living.
            </h1>

            {/* Body */}
            <p className="text-base leading-relaxed max-w-[380px]" style={{ color: 'var(--fg-muted)' }}>
              We craft refined interiors and architectural experiences that translate your vision into spaces of lasting beauty and purpose.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <a href="#projects" className="btn-primary">
                View Our Work <ArrowRight size={15} strokeWidth={2} />
              </a>
              <a href="#about" className="btn-outline">
                Our Studio
              </a>
            </div>

            {/* Stat strip */}
            <div className="flex items-center gap-8 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
              {[['650+', 'Projects'], ['20+', 'Years'], ['150+', 'Awards']].map(([num, label]) => (
                <div key={label}>
                  <div className="text-2xl font-semibold tracking-tight">{num}</div>
                  <div className="text-[12px] tracking-widest uppercase mt-0.5" style={{ color: 'var(--fg-muted)' }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — image */}
          <div className="relative order-1 lg:order-2">
            <div
              className="relative overflow-hidden"
              style={{ borderRadius: '28px', aspectRatio: '4/5' }}
              data-cursor="hover"
            >
              <img
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85"
                alt="Luxury interior by Cozy Homes"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                className="card-img"
              />
              {/* Gradient overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to top, rgba(42,30,23,0.45) 0%, transparent 55%)',
                  borderRadius: '28px',
                }}
              />
              {/* Corner badge */}
              <div
                className="absolute bottom-6 left-6 right-6 flex items-end justify-between"
              >
                <div>
                  <p className="text-white text-[11px] tracking-widest uppercase mb-1" style={{ opacity: 0.7 }}>Featured Project</p>
                  <p className="text-white text-lg font-semibold tracking-tight">The Meridian Penthouse</p>
                </div>
                <a href="#projects" className="btn-icon" style={{ border: '1px solid rgba(255,255,255,0.3)', color: 'white' }}>
                  <ArrowRight size={16} strokeWidth={1.5} />
                </a>
              </div>
            </div>

            {/* Floating year tag */}
            <div
              className="absolute -bottom-5 -left-5 px-5 py-3 hidden lg:flex items-center gap-3"
              style={{
                background: 'var(--bg)',
                border: '1px solid var(--border)',
                borderRadius: '16px',
                boxShadow: '0 12px 40px rgba(42,30,23,0.08)',
              }}
            >
              <span className="text-2xl font-semibold tracking-tight" style={{ color: 'var(--accent)' }}>2004</span>
              <span className="text-[11px] tracking-widest uppercase" style={{ color: 'var(--fg-muted)' }}>Est.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-50 hover:opacity-100 transition-opacity"
      >
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <ChevronDown size={16} strokeWidth={1.5} className="animate-bounce" />
      </a>
    </section>
  );
}
