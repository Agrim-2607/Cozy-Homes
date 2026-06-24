export default function Showcase() {
  return (
    <section className="section" style={{ background: 'var(--bg)' }}>
      <div className="container">
        <div
          className="relative overflow-hidden"
          style={{ borderRadius: '24px', aspectRatio: '16/7', cursor: 'none' }}
          data-cursor="hover"
        >
          <img
            src="https://images.unsplash.com/photo-1600566753151-384129cf4d3a?auto=format&fit=crop&w=1600&q=85"
            alt="Showcase project"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            className="card-img"
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(135deg, rgba(30,20,13,0.75) 0%, rgba(30,20,13,0.1) 70%, transparent 100%)',
            }}
          />

          {/* Text */}
          <div className="absolute inset-0 p-10 md:p-16 flex flex-col justify-end md:justify-center max-w-[600px]">
            <p className="overline mb-4" style={{ color: 'rgba(229,220,211,0.7)' }}>Showcase</p>
            <h2
              className="text-white font-semibold leading-none mb-6"
              style={{ fontSize: 'clamp(32px, 4vw, 68px)', letterSpacing: '-0.04em' }}
            >
              The Art of<br />
              <span className="serif-italic" style={{ fontWeight: 400 }}>Thoughtful Space</span>
            </h2>
            <p className="text-[15px] leading-relaxed mb-8 max-w-[420px]" style={{ color: 'rgba(229,220,211,0.65)' }}>
              Every project is a new chapter — a story written in stone, light, and texture that endures for generations.
            </p>
            <a href="#projects" className="btn-outline self-start" style={{ color: 'white', borderColor: 'rgba(255,255,255,0.35)' }}>
              View Portfolio
            </a>
          </div>

          {/* Play button overlay */}
          <div className="absolute top-1/2 right-12 -translate-y-1/2 hidden md:flex items-center justify-center">
            <div
              style={{
                width: 80, height: 80,
                border: '1px solid rgba(255,255,255,0.4)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backdropFilter: 'blur(8px)',
                background: 'rgba(255,255,255,0.1)',
                transition: 'all 0.4s var(--ease)',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.25)'; e.currentTarget.style.transform = 'scale(1.1)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.transform = 'scale(1)'; }}
            >
              <svg viewBox="0 0 24 24" fill="white" style={{ width: 22, height: 22, marginLeft: 3 }}>
                <path d="M8 5v14l11-7z"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
