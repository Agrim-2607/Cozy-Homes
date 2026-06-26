import { ArrowUpRight } from 'lucide-react';

const posts = [
  {
    cat:     'Interior Trends',
    title:   'The Return of Warm Minimalism in Modern Homes',
    excerpt: 'After years of stark white interiors, a warmer, more textured approach to minimalism is defining the decade\'s most coveted living spaces.',
    img:     'https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&w=700&q=80',
    date:    'June 2025',
    read:    '6 min read',
  },
  {
    cat:     'Architecture',
    title:   'Biophilic Design: How Nature is Reshaping Architecture',
    excerpt: 'From moss walls to rooftop gardens, the integration of natural elements into building design is no longer a trend — it\'s the new standard.',
    img:     'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=700&q=80',
    date:    'May 2025',
    read:    '5 min read',
  },
  {
    cat:     'Studio Notes',
    title:   'Material Obsession: Travertine, Rattan & Aged Brass',
    excerpt: 'Our studio\'s current material palette draws from ancient geological beauty, natural weaving traditions, and oxidised metal craftsmanship.',
    img:     'https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=700&q=80',
    date:    'April 2025',
    read:    '4 min read',
  },
];

export default function Blog() {
  return (
    <section id="blog" className="section">
      <div className="container">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p 
              className="underline mb-4"
              style={{
                fontSize: "20px",
                fontWeight: 500,
              }}
            >
              From the Studio
            </p>
            <h2 className="title-xl">
              Design<br />
              <span className="serif-italic" style={{ color: 'var(--accent)' }}>journal.</span>
            </h2>
          </div>
          <a href="#blog" className="btn-outline self-start">
            View All Articles
          </a>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article
              key={post.title}
              className="blog-card flex flex-col group"
              style={{ cursor: 'none' }}
              data-cursor="hover"
            >
              {/* Image */}
              <div className="img-zoom mb-6" style={{ borderRadius: '16px', aspectRatio: '3/2', overflow: 'hidden' }}>
                <img src={post.img} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>

              {/* Meta */}
              <div className="flex items-center gap-3 mb-4">
                <span className="overline" style={{ letterSpacing: '0.15em' }}>{post.cat}</span>
                <span className="text-[12px]" style={{ color: 'var(--fg-muted)' }}>·</span>
                <span className="text-[12px]" style={{ color: 'var(--fg-muted)' }}>{post.read}</span>
              </div>

              {/* Title */}
              <h3
                className="font-semibold leading-snug mb-3 group-hover:text-accent transition-colors duration-300"
                style={{ fontSize: 'clamp(17px, 1.6vw, 22px)', letterSpacing: '-0.02em' }}
              >
                {post.title}
              </h3>

              {/* Excerpt */}
              <p className="text-[14px] leading-relaxed mb-6 flex-1" style={{ color: 'var(--fg-muted)' }}>
                {post.excerpt}
              </p>

              {/* Read more */}
              <div className="flex items-center gap-2" style={{ color: 'var(--accent)' }}>
                <span className="text-[12px] font-medium tracking-widest uppercase">Read Article</span>
                <span className="read-arrow">
                  <ArrowUpRight size={15} strokeWidth={2} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
