import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const projects = [
  {
    id: '01',
    title:    'The Meridian Penthouse',
    category: 'Residential Interior',
    location: 'New York, USA',
    img:      'https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: '02',
    title:    'Maison Bleue Retreat',
    category: 'Villa Architecture',
    location: 'Côte d\'Azur, France',
    img:      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: '03',
    title:    'Kyoto Wellness Spa',
    category: 'Hospitality Design',
    location: 'Kyoto, Japan',
    img:      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: '04',
    title:    'The Oslo Loft',
    category: 'Minimalist Interior',
    location: 'Oslo, Norway',
    img:      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: '05',
    title:    'Casa Serrana',
    category: 'Landscape & Architecture',
    location: 'Barcelona, Spain',
    img:      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85',
  },
];

export default function Projects() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((p) => (p - 1 + projects.length) % projects.length);
  const next = () => setActive((p) => (p + 1) % projects.length);

  const project = projects[active];

  return (
    <section id="projects" className="section" style={{ background: 'var(--bg)', overflow: 'hidden' }}>
      <div className="container">
        {/* Header */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="overline mb-4">Featured Work</p>
            <h2 className="title-xl">
              Selected<br />
              <span className="serif-italic" style={{ color: 'var(--accent)' }}>projects.</span>
            </h2>
          </div>

          {/* Counter + arrows */}
          <div className="hidden md:flex items-center gap-6">
            <span className="text-[13px] tracking-widest" style={{ color: 'var(--fg-muted)' }}>
              <span className="text-2xl font-semibold tracking-tight" style={{ color: 'var(--fg)' }}>
                {String(active + 1).padStart(2, '0')}
              </span>
              {' / '}
              {String(projects.length).padStart(2, '0')}
            </span>
            <div className="flex gap-3">
              <button className="btn-icon" onClick={prev} aria-label="Previous">
                <ArrowLeft size={17} strokeWidth={1.5} />
              </button>
              <button className="btn-icon" onClick={next} aria-label="Next">
                <ArrowRight size={17} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* Active card */}
        <div
          className="relative overflow-hidden"
          style={{ borderRadius: '24px', aspectRatio: '16/8', cursor: 'none' }}
          data-cursor="hover"
          onClick={next}
        >
          <img
            key={project.img}
            src={project.img}
            alt={project.title}
            style={{
              width: '100%', height: '100%', objectFit: 'cover',
              transition: 'transform 0.9s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            className="card-img"
          />

          {/* Full overlay */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(135deg, rgba(30,20,13,0.65) 0%, rgba(30,20,13,0.2) 60%, transparent 100%)',
              transition: 'opacity 0.5s',
            }}
          />

          {/* Text */}
          <div className="absolute inset-0 p-10 md:p-14 flex flex-col justify-end">
            <p className="text-[10px] tracking-widest uppercase mb-2" style={{ color: 'rgba(229,220,211,0.6)' }}>
              {project.id} — {project.category}
            </p>
            <h3
              className="text-white font-semibold leading-none mb-1"
              style={{ fontSize: 'clamp(28px, 4vw, 60px)', letterSpacing: '-0.04em' }}
            >
              {project.title}
            </h3>
            <p className="text-[13px]" style={{ color: 'rgba(229,220,211,0.6)' }}>{project.location}</p>
          </div>
        </div>

        {/* Thumbnails */}
        <div className="flex gap-4 mt-6 overflow-x-auto pb-2">
          {projects.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setActive(i)}
              className="flex-shrink-0"
              style={{
                width: '100px', height: '68px',
                borderRadius: '10px',
                overflow: 'hidden',
                opacity: i === active ? 1 : 0.4,
                border: i === active ? '2px solid var(--accent)' : '2px solid transparent',
                transition: 'all 0.4s var(--ease)',
              }}
            >
              <img src={p.img} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </button>
          ))}

          {/* Mobile arrows */}
          <div className="ml-auto flex gap-3 items-center md:hidden">
            <button className="btn-icon" onClick={prev}><ArrowLeft size={15} strokeWidth={1.5} /></button>
            <button className="btn-icon" onClick={next}><ArrowRight size={15} strokeWidth={1.5} /></button>
          </div>
        </div>
      </div>

      {/* Architecture layout map - below carousel */}
      <div className="container mt-20">
        <p className="overline mb-8">Project Portfolio</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { title: 'The Azur Villa',  cat: 'Residential', img: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=700&q=80' },
            { title: 'Cloud Tower',     cat: 'Architecture', img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=700&q=80' },
            { title: 'Sakura Lounge',   cat: 'Hospitality', img: 'https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?auto=format&fit=crop&w=700&q=80' },
          ].map((p) => (
            <div
              key={p.title}
              className="relative overflow-hidden group"
              style={{ borderRadius: '16px', aspectRatio: '4/3', cursor: 'none' }}
              data-cursor="hover"
            >
              <img src={p.img} alt={p.title} className="card-img absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(30,20,13,0.8) 0%, transparent 60%)' }} />
              <div className="absolute bottom-0 left-0 p-6">
                <p className="text-[10px] tracking-widest uppercase mb-1" style={{ color: 'rgba(229,220,211,0.6)' }}>{p.cat}</p>
                <h4 className="text-white font-semibold" style={{ fontSize: 'clamp(17px, 2vw, 22px)', letterSpacing: '-0.02em' }}>{p.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
