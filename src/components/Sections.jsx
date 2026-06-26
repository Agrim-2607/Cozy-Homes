import { useEffect, useRef, useState } from "react";

const heroImages = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80",
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1800&q=80",
];

const services = [
  {
    title: "Residential Interior Design",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Commercial Interior Design",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Furniture & Decor Selection",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Concept Development",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
  },
];

const testimonials = [
  {
    quote:
      "They truly understood our vision. The result reflects our lifestyle with style and architectural comfort.",
    name: "Nadia R., Dubai",
  },
  {
    quote:
      "The entire process was smooth and inspiring. A truly professional and creative design team execution.",
    name: "Tom S., Los Angeles",
  },
  {
    quote:
      "Incredible attention to alignment layouts and premium material textures. Exceeded expectations.",
    name: "Elena K., Milan",
  },
];

export function HeroSection() {
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveHeroSlide((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        color: '#fff',
        overflow: 'hidden',
        background: '#1c1a17',
      }}
    >
      {/* ── Slider background images ── */}
      {heroImages.map((image, index) => (
        <div
          key={index}
          className={`bg-slider-img${activeHeroSlide === index ? ' active' : ''}`}
          style={{ backgroundImage: `url(${image})` }}
        />
      ))}

      {/* ── Dark overlay ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,0,0,0.35)',
          zIndex: 10,
          pointerEvents: 'none',
        }}
      />

      {/* ── Content layer ── */}
      <div
        style={{
          position: 'relative',
          zIndex: 20,
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 48px',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          minHeight: '100vh',
          paddingTop: '96px',
          paddingBottom: '32px',
          boxSizing: 'border-box',
        }}
      >
        {/* Spacer top */}
        <div />

        {/* ── Typography block (center of hero) ── */}
        <div style={{ width: '100%', paddingTop: '32px', paddingBottom: '32px' }}>

          {/* Row 1: INSPIRED SPACES — full width */}
          <div style={{ width: '100%', marginBottom: '12px' }}>
            <h1
              style={{
                fontFamily: "'Inter', 'Plus Jakarta Sans', sans-serif",
                fontSize: 'clamp(40px, 8.5vw, 105px)',
                fontWeight: 400,
                textTransform: 'uppercase',
                letterSpacing: '-0.04em',
                lineHeight: 1,
                margin: 0,
                color: '#fff',
              }}
            >
              Inspired Spaces
            </h1>
          </div>

          {/* Row 2: paragraph left + ELEVATED LIVING right */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '5fr 7fr',
              gap: '32px 16px',
              alignItems: 'flex-start',
              marginTop: '24px',
            }}
          >
            {/* Left: description */}
            <div style={{ maxWidth: '420px', paddingRight: '24px' }}>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 'clamp(13px, 1.4vw, 17px)',
                  color: 'rgba(231,229,228,0.92)',
                  fontWeight: 300,
                  lineHeight: 1.75,
                  letterSpacing: '0.02em',
                  margin: 0,
                }}
              >
                We design refined interiors that blend comfort and style, creating spaces that feel inviting and functional while reflecting your personality with thoughtful details and timeless elegance.
              </p>
            </div>

            {/* Right: ELEVATED LIVING */}
            <div style={{ textAlign: 'right' }}>
              <h2
                style={{
                  fontFamily: "'Inter', 'Plus Jakarta Sans', sans-serif",
                  fontSize: 'clamp(40px, 8.5vw, 105px)',
                  fontWeight: 400,
                  textTransform: 'uppercase',
                  letterSpacing: '-0.04em',
                  lineHeight: 1,
                  color: 'rgba(255,255,255,0.95)',
                  whiteSpace: 'nowrap',
                  margin: 0,
                }}
              >
                Elevated Living
              </h2>
            </div>
          </div>
        </div>

        {/* ── Bottom feature links ── */}
        <div
          style={{
            width: '100%',
            borderTop: '1px solid rgba(255,255,255,0.2)',
            paddingTop: '24px',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '16px',
            }}
          >
            {[
              { label: 'Functional Space Planning', align: 'left' },
              { label: 'Stylish Material Selection', align: 'center' },
              { label: 'Tailored Design Concepts', align: 'right' },
            ].map(({ label, align }) => (
              <a
                key={label}
                href="#services"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start',
                  gap: '8px',
                  textDecoration: 'none',
                  cursor: 'none',
                }}
              >
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 'clamp(12px, 1vw, 15px)',
                    fontWeight: 500,
                    letterSpacing: '0.04em',
                    color: 'rgba(231,229,228,0.88)',
                    transition: 'color 0.3s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(231,229,228,0.88)')}
                >
                  {label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


export function AboutSection() {
  return (
    <section
      id="about"
      className="relative site-gradient-bg"
      style={{ color: "var(--fg)", fontFamily: "'Inter', sans-serif" }}
    >
      <main className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left image */}
          <div className="lg:col-span-5 w-full">
            <div
              className="overflow-hidden shadow-sm w-full"
              style={{ aspectRatio: "4/5" }}
            >
              <img
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80"
                alt="Modern luxurious bedroom interior"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  filter: "grayscale(10%)",
                  transition: "transform 0.7s ease-out",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.05)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              />
            </div>
          </div>

          {/* Right text */}
          <div
            className="lg:col-span-7 flex flex-col justify-between h-full pt-2"
          >
            <div>
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  opacity: 0.6,
                  display: "block",
                  marginBottom: "16px",
                  color: "var(--accent)",
                }}
              >
                About Us
              </span>

              <h1
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "clamp(28px, 4vw, 52px)",
                  fontWeight: 500,
                  letterSpacing: "-0.035em",
                  textTransform: "uppercase",
                  lineHeight: 1.1,
                  maxWidth: "520px",
                  marginBottom: "0",
                  color: "var(--fg)",
                }}
              >
                We're Committed To Turning Your Vision Into Reality
              </h1>
            </div>

            <div
              style={{
                marginTop: "clamp(32px, 5vw, 64px)",
                display: "grid",
                gridTemplateColumns: "7fr 5fr",
                gap: "32px",
                alignItems: "flex-end",
              }}
            >
              <div>
                <p
                  style={{
                    fontSize: "clamp(15px, 1.4vw, 18px)",
                    lineHeight: 1.75,
                    fontWeight: 300,
                    opacity: 0.78,
                    color: "var(--fg)",
                  }}
                >
                  We create spaces that are not only visually stunning but also functional and uniquely yours. Whether it's a private residence or a commercial space, our interior design services are tailored to bring your vision to life with style and precision.
                </p>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                  justifyContent: "flex-end",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontStyle: "italic",
                    fontSize: "clamp(22px, 2.5vw, 32px)",
                    opacity: 0.6,
                    color: "var(--accent)",
                  }}
                >
                  Cozy Interiors
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div
          style={{
            borderTop: "1px solid var(--border)",
            marginTop: "clamp(56px, 8vw, 96px)",
            paddingTop: "clamp(36px, 5vw, 56px)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: "32px 16px",
            }}
          >
            {[
              ["65,250+", "Design Hours Completed"],
              ["23,160+", "Satisfied Clients"],
              ["150+", "Awards Winning"],
              ["20+", "Years of Design Experience"],
            ].map(([number, label]) => (
              <div key={label} style={{ minWidth: "140px" }}>
                <span
                  style={{
                    fontSize: "clamp(32px, 4vw, 52px)",
                    fontWeight: 500,
                    letterSpacing: "-0.04em",
                    display: "block",
                    marginBottom: "8px",
                    color: "var(--fg)",
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  {number}
                </span>
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 400,
                    textTransform: "uppercase",
                    opacity: 0.6,
                    letterSpacing: "0.12em",
                    color: "var(--fg)",
                  }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </section>
  );
}

export function ServicesSection() {
  const servicesTrackRef = useRef(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const getScrollAmount = () => {
    const firstCard = servicesTrackRef.current?.querySelector(".snap-start");
    return firstCard ? firstCard.offsetWidth + 32 : 440;
  };

  const scrollServicesNext = () => {
    servicesTrackRef.current?.scrollBy({ left: getScrollAmount(), behavior: "smooth" });
  };

  const scrollServicesPrev = () => {
    servicesTrackRef.current?.scrollBy({ left: -getScrollAmount(), behavior: "smooth" });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="services"
      className="relative site-gradient-bg overflow-x-hidden"
      style={{ color: "var(--fg)", fontFamily: "'Inter', sans-serif" }}
    >
      {/* ── Services carousel ── */}
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "clamp(64px, 8vw, 96px) clamp(20px, 4vw, 48px) clamp(48px, 6vw, 80px)",
          position: "relative",
        }}
      >
        {/* Header row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "5fr 5fr 2fr",
            gap: "24px",
            alignItems: "start",
            borderBottom: "1px solid var(--border)",
            paddingBottom: "48px",
            marginBottom: "48px",
          }}
        >
          <div>
            <span
              style={{
                fontSize: "11px",
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                color: "var(--accent)",
                fontWeight: 700,
                display: "block",
                marginBottom: "16px",
              }}
            >
              Our Services
            </span>
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "clamp(28px, 4vw, 60px)",
                fontWeight: 500,
                letterSpacing: "-0.025em",
                textTransform: "uppercase",
                lineHeight: 1.05,
                color: "var(--fg)",
              }}
            >
              Design Solutions Made For Living
            </h2>
          </div>

          <div style={{ paddingTop: "clamp(0px, 2vw, 32px)" }}>
            <p
              style={{
                color: "var(--fg-muted)",
                fontWeight: 300,
                lineHeight: 1.75,
                fontSize: "clamp(14px, 1.2vw, 16px)",
              }}
            >
              We craft refined interior spaces with thoughtful planning and detail, combining style and comfort to create functional environments that reflect your personality and elevate everyday living with timeless appeal.
            </p>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              gap: "16px",
              paddingTop: "clamp(0px, 2.5vw, 48px)",
            }}
          >
            <button
              onClick={scrollServicesPrev}
              aria-label="Previous service"
              style={{
                width: 52, height: 52,
                borderRadius: "50%",
                border: "2px solid var(--fg)",
                background: "transparent",
                color: "var(--fg)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "18px",
                cursor: "none",
                transition: "all 0.3s var(--ease)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--fg)";
                e.currentTarget.style.color = "var(--bg)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "var(--fg)";
              }}
            >
              ←
            </button>
            <button
              onClick={scrollServicesNext}
              aria-label="Next service"
              style={{
                width: 52, height: 52,
                borderRadius: "50%",
                border: "2px solid var(--fg)",
                background: "transparent",
                color: "var(--fg)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "18px",
                cursor: "none",
                transition: "all 0.3s var(--ease)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--fg)";
                e.currentTarget.style.color = "var(--bg)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "var(--fg)";
              }}
            >
              →
            </button>
          </div>
        </div>

        {/* Scrollable cards */}
        <div
          ref={servicesTrackRef}
          className="no-scrollbar"
          style={{
            display: "flex",
            overflowX: "auto",
            gap: "32px",
            scrollBehavior: "smooth",
            scrollSnapType: "x mandatory",
            paddingBottom: "8px",
          }}
        >
          {services.map((service) => (
            <div
              key={service.title}
              className="snap-start"
              style={{
                minWidth: "clamp(280px, 30vw, 400px)",
                flex: "0 0 auto",
                maxWidth: "440px",
                cursor: "none",
              }}
            >
              <div
                style={{
                  position: "relative",
                  overflow: "hidden",
                  aspectRatio: "3/4",
                  marginBottom: "20px",
                  background: "#d6d3d1",
                }}
                className="group"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    filter: "brightness(0.95)",
                    transition: "transform 1s ease-out",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "scale(1.05)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "scale(1)")
                  }
                />
              </div>
              <h3
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: "clamp(17px, 1.6vw, 21px)",
                  fontWeight: 500,
                  textTransform: "uppercase",
                  letterSpacing: "-0.01em",
                  color: "var(--fg)",
                  transition: "color 0.3s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--accent)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--fg)")
                }
              >
                {service.title}
              </h3>
            </div>
          ))}
        </div>
      </div>

      {/* ── Testimonials band ── */}
      <div
        style={{
          width: "100%",
          backgroundImage:
            "linear-gradient(to right, rgba(35,31,28,0.95) 35%, rgba(35,31,28,0.75) 100%), url('https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1800&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "600px",
          display: "flex",
          alignItems: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            padding: "clamp(56px, 8vw, 96px) clamp(20px, 4vw, 48px)",
            width: "100%",
            color: "#fff",
            display: "grid",
            gridTemplateColumns: "3fr 9fr",
            gap: "48px",
            alignItems: "start",
            position: "relative",
            zIndex: 10,
          }}
        >
          <div style={{ paddingTop: "8px" }}>
            <span
              style={{
                fontSize: "10px",
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                color: "rgba(255,255,255,0.9)",
                fontWeight: 600,
                display: "inline-block",
                padding: "10px 16px",
                border: "1px solid rgba(255,255,255,0.2)",
                background: "rgba(0,0,0,0.2)",
                backdropFilter: "blur(4px)",
              }}
            >
              Testimonials
            </span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: "280px",
            }}
          >
            <div>
              <div
                style={{
                  color: "#fbbf24",
                  fontSize: "20px",
                  letterSpacing: "0.18em",
                  marginBottom: "32px",
                }}
              >
                ★ ★ ★ ★ ★
              </div>

              <blockquote
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: "clamp(22px, 3.5vw, 42px)",
                  fontWeight: 400,
                  letterSpacing: "0.01em",
                  maxWidth: "800px",
                  lineHeight: 1.3,
                  marginBottom: "32px",
                  color: "rgba(245,242,238,0.97)",
                  fontStyle: "normal",
                }}
              >
                "{testimonials[activeTestimonial].quote}"
              </blockquote>

              <div
                style={{
                  height: "1px",
                  width: "48px",
                  background: "rgba(155,122,90,0.6)",
                  marginBottom: "16px",
                }}
              />

              <cite
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "var(--accent)",
                  fontStyle: "normal",
                  display: "block",
                }}
              >
                {testimonials[activeTestimonial].name}
              </cite>
            </div>

            <div
              style={{
                display: "flex",
                gap: "14px",
                marginTop: "48px",
                alignItems: "center",
              }}
            >
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    border: "none",
                    cursor: "none",
                    background:
                      activeTestimonial === index
                        ? "#fff"
                        : "rgba(255,255,255,0.3)",
                    transform:
                      activeTestimonial === index ? "scale(1.25)" : "scale(1)",
                    transition: "all 0.5s",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
