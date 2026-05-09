import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Services", "Packages", "Gallery", "Careers", "About", "Contact"];

const PACKAGES = [
  {
    name: "Essential Shine",
    price: 89,
    duration: "2–3 hrs",
    tag: null,
    color: "#c0c0c0",
    features: [
      "Exterior hand wash & rinse",
      "Tire & wheel cleaning",
      "Interior vacuum",
      "Window cleaning",
      "Tire shine application",
    ],
  },
  {
    name: "Premium Detail",
    price: 199,
    duration: "4–5 hrs",
    tag: "Most Popular",
    color: "#D4AF37",
    features: [
      "Everything in Essential",
      "Clay bar treatment",
      "Hand wax protection",
      "Dashboard conditioning",
      "Steam interior cleaning",
      "Odor elimination",
    ],
  },
  {
    name: "Elite Ceramic",
    price: 449,
    duration: "Full Day",
    tag: "Best Value",
    color: "#8B5CF6",
    features: [
      "Everything in Premium",
      "Paint correction",
      "Ceramic coating (2yr)",
      "Leather treatment",
      "Engine bay cleaning",
      "Headlight restoration",
    ],
  },
  {
    name: "Fleet & Commercial",
    price: null,
    duration: "Custom",
    tag: "Enterprise",
    color: "#10B981",
    features: [
      "Monthly fleet plans",
      "Bulk pricing discounts",
      "Dedicated account manager",
      "Business invoicing",
      "Priority scheduling",
      "Multi-vehicle contracts",
    ],
  },
];

const SERVICES = [
  { icon: "✦", name: "Exterior Detailing", desc: "Full hand wash, clay bar, wax protection and paint enhancement for a mirror-like finish." },
  { icon: "◈", name: "Interior Deep Clean", desc: "Steam cleaning, leather conditioning, odor removal and full interior restoration." },
  { icon: "⬡", name: "Ceramic Coating", desc: "Professional-grade nano-ceramic protection lasting 2–5 years with hydrophobic properties." },
  { icon: "◉", name: "Paint Correction", desc: "Multi-stage machine polishing to eliminate swirl marks, scratches and oxidation." },
  { icon: "◇", name: "Engine Bay Clean", desc: "Careful degreasing and detailing of your engine bay to showroom condition." },
  { icon: "◻", name: "Headlight Restore", desc: "UV lens restoration that improves clarity by up to 95% and improves night visibility." },
];

const TESTIMONIALS = [
  { name: "Marcus J.", city: "Los Angeles, CA", rating: 5, text: "My G-Wagon looks better than the day I bought it. The ceramic coating team was meticulous — worth every penny." },
  { name: "Sarah K.", city: "Miami, FL", rating: 5, text: "Booked online in under 2 minutes. The agent showed up on time and my Tesla looked absolutely stunning." },
  { name: "Derek W.", city: "New York, NY", rating: 5, text: "Fleet account for our 12 vehicles. Billing is seamless and the quality is consistently excellent every month." },
  { name: "Priya M.", city: "Dallas, TX", rating: 5, text: "Before and after photos blew my mind. Paint correction on my BMW removed years of swirl marks." },
];

const STATES = ["Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming"];

function StarRating({ count = 5 }) {
  return (
    <span style={{ color: "#D4AF37", letterSpacing: 2, fontSize: 14 }}>
      {"★".repeat(count)}
    </span>
  );
}

function Navbar({ activePage, setPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(6,6,10,0.97)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(212,175,55,0.15)" : "none",
      transition: "all 0.4s ease",
      padding: "0 5%",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        <div
          onClick={() => setPage("home")}
          style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}
        >
          <div style={{
            width: 36, height: 36, background: "linear-gradient(135deg, #D4AF37, #8B6914)",
            clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }} />
          <span style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: 22, fontWeight: 700, letterSpacing: 1,
            background: "linear-gradient(90deg, #D4AF37, #fff)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>
            APEX DETAIL
          </span>
        </div>

        {/* Desktop nav */}
        <div style={{ display: "flex", gap: 32, alignItems: "center" }} className="desktop-nav">
          {NAV_LINKS.map(link => (
            <button
              key={link}
              onClick={() => setPage(link.toLowerCase())}
              style={{
                background: "none", border: "none", cursor: "pointer",
                color: activePage === link.toLowerCase() ? "#D4AF37" : "rgba(255,255,255,0.75)",
                fontFamily: "'Montserrat', sans-serif",
                fontSize: 12, fontWeight: 600, letterSpacing: 2,
                textTransform: "uppercase",
                transition: "color 0.2s",
                padding: "4px 0",
                borderBottom: activePage === link.toLowerCase() ? "1px solid #D4AF37" : "1px solid transparent",
              }}
            >
              {link}
            </button>
          ))}
        </div>

        <button
          onClick={() => setPage("booking")}
          style={{
            background: "linear-gradient(135deg, #D4AF37, #8B6914)",
            border: "none", cursor: "pointer",
            color: "#000", fontFamily: "'Montserrat', sans-serif",
            fontSize: 11, fontWeight: 700, letterSpacing: 2,
            textTransform: "uppercase", padding: "11px 24px",
            clipPath: "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)",
          }}
        >
          Book Now
        </button>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Montserrat:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #06060A; color: #fff; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #06060A; }
        ::-webkit-scrollbar-thumb { background: #D4AF37; }
        @media (max-width: 768px) { .desktop-nav { display: none !important; } }
      `}</style>
    </nav>
  );
}

function HomePage({ setPage }) {
  const [counter, setCounter] = useState({ bookings: 0, cities: 0, rating: 0 });

  useEffect(() => {
    const targets = { bookings: 12400, cities: 48, rating: 49 };
    const duration = 2000;
    const steps = 60;
    let step = 0;
    const interval = setInterval(() => {
      step++;
      const pct = step / steps;
      setCounter({
        bookings: Math.round(targets.bookings * pct),
        cities: Math.round(targets.cities * pct),
        rating: Math.round(targets.rating * pct),
      });
      if (step >= steps) clearInterval(interval);
    }, duration / steps);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      {/* Hero */}
      <section style={{
        minHeight: "100vh",
        background: "linear-gradient(160deg, #06060A 0%, #0D0D18 50%, #06060A 100%)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        position: "relative", overflow: "hidden", padding: "120px 5% 80px",
        textAlign: "center",
      }}>
        {/* Decorative grid */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "linear-gradient(rgba(212,175,55,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} />

        {/* Gold orbs */}
        <div style={{
          position: "absolute", top: "20%", left: "10%",
          width: 300, height: 300, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 70%)",
          filter: "blur(40px)",
        }} />
        <div style={{
          position: "absolute", bottom: "20%", right: "10%",
          width: 400, height: 400, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)",
          filter: "blur(60px)",
        }} />

        <div style={{ position: "relative", zIndex: 1, maxWidth: 900 }}>
          <div style={{
            display: "inline-block",
            border: "1px solid rgba(212,175,55,0.4)",
            padding: "6px 20px", marginBottom: 32,
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 10, letterSpacing: 4, color: "#D4AF37",
            textTransform: "uppercase",
          }}>
            ✦ America's Premier Mobile Detailing ✦
          </div>

          <h1 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(42px, 7vw, 88px)",
            fontWeight: 900, lineHeight: 1.05,
            marginBottom: 28,
          }}>
            <span style={{
              background: "linear-gradient(135deg, #fff 30%, rgba(255,255,255,0.6))",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>
              Your Car.
            </span>
            <br />
            <span style={{
              background: "linear-gradient(135deg, #D4AF37, #F0D060, #8B6914)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>
              Perfected.
            </span>
          </h1>

          <p style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(18px, 2.5vw, 24px)",
            color: "rgba(255,255,255,0.6)", maxWidth: 620, margin: "0 auto 48px",
            lineHeight: 1.6, fontStyle: "italic",
          }}>
            Professional mobile detailing experts delivering concierge-level shine directly to your home, office, or anywhere you are — across 48 states.
          </p>

          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button
              onClick={() => setPage("booking")}
              style={{
                background: "linear-gradient(135deg, #D4AF37, #8B6914)",
                border: "none", cursor: "pointer",
                color: "#000", fontFamily: "'Montserrat', sans-serif",
                fontSize: 12, fontWeight: 700, letterSpacing: 3,
                textTransform: "uppercase", padding: "16px 40px",
                position: "relative", overflow: "hidden",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 30px rgba(212,175,55,0.4)"; }}
              onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "none"; }}
            >
              Book a Service
            </button>
            <button
              onClick={() => setPage("packages")}
              style={{
                background: "transparent",
                border: "1px solid rgba(212,175,55,0.5)", cursor: "pointer",
                color: "#D4AF37", fontFamily: "'Montserrat', sans-serif",
                fontSize: 12, fontWeight: 600, letterSpacing: 3,
                textTransform: "uppercase", padding: "16px 40px",
                transition: "all 0.2s",
              }}
              onMouseEnter={e => { e.target.style.background = "rgba(212,175,55,0.1)"; }}
              onMouseLeave={e => { e.target.style.background = "transparent"; }}
            >
              View Packages
            </button>
            <button
              onClick={() => setPage("careers")}
              style={{
                background: "transparent",
                border: "1px solid rgba(255,255,255,0.15)", cursor: "pointer",
                color: "rgba(255,255,255,0.7)", fontFamily: "'Montserrat', sans-serif",
                fontSize: 12, fontWeight: 600, letterSpacing: 3,
                textTransform: "uppercase", padding: "16px 40px",
                transition: "all 0.2s",
              }}
              onMouseEnter={e => { e.target.style.borderColor = "rgba(255,255,255,0.4)"; }}
              onMouseLeave={e => { e.target.style.borderColor = "rgba(255,255,255,0.15)"; }}
            >
              Join Our Team
            </button>
          </div>
        </div>

        {/* Stats bar */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          background: "rgba(212,175,55,0.07)",
          borderTop: "1px solid rgba(212,175,55,0.15)",
          display: "flex", justifyContent: "center", gap: "clamp(24px, 6vw, 80px)",
          padding: "24px 5%", flexWrap: "wrap",
        }}>
          {[
            { val: `${counter.bookings.toLocaleString()}+`, label: "Jobs Completed" },
            { val: `${counter.cities}`, label: "States Covered" },
            { val: `${(counter.rating / 10).toFixed(1)}★`, label: "Avg Rating" },
            { val: "100%", label: "Satisfaction Guaranteed" },
          ].map(s => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 700,
                color: "#D4AF37",
              }}>{s.val}</div>
              <div style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: 10, letterSpacing: 2, color: "rgba(255,255,255,0.5)",
                textTransform: "uppercase", marginTop: 4,
              }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section style={{ padding: "100px 5%", background: "#06060A" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 10, letterSpacing: 4, color: "#D4AF37", textTransform: "uppercase", marginBottom: 16 }}>What We Do</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 700, color: "#fff" }}>
              Comprehensive Detailing Services
            </h2>
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: 2,
          }}>
            {SERVICES.map((s, i) => (
              <div
                key={s.name}
                style={{
                  background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "rgba(212,175,55,0.03)",
                  border: "1px solid rgba(255,255,255,0.05)",
                  padding: "40px 36px",
                  transition: "all 0.3s ease",
                  cursor: "default",
                  position: "relative", overflow: "hidden",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = "rgba(212,175,55,0.06)";
                  e.currentTarget.style.borderColor = "rgba(212,175,55,0.3)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = i % 2 === 0 ? "rgba(255,255,255,0.02)" : "rgba(212,175,55,0.03)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={{ fontSize: 28, color: "#D4AF37", marginBottom: 20, fontFamily: "monospace" }}>{s.icon}</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 600, color: "#fff", marginBottom: 12 }}>{s.name}</h3>
                <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 48 }}>
            <button onClick={() => setPage("services")} style={{
              background: "none", border: "1px solid rgba(212,175,55,0.4)",
              color: "#D4AF37", cursor: "pointer",
              fontFamily: "'Montserrat', sans-serif", fontSize: 11, letterSpacing: 3,
              textTransform: "uppercase", padding: "14px 36px",
              transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.target.style.background = "rgba(212,175,55,0.1)"; }}
              onMouseLeave={e => { e.target.style.background = "none"; }}
            >
              All Services →
            </button>
          </div>
        </div>
      </section>

      {/* Packages preview */}
      <section style={{ padding: "100px 5%", background: "linear-gradient(180deg, #06060A 0%, #0A0A14 100%)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 10, letterSpacing: 4, color: "#D4AF37", textTransform: "uppercase", marginBottom: 16 }}>Transparent Pricing</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 700, color: "#fff" }}>
              Choose Your Package
            </h2>
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 20,
          }}>
            {PACKAGES.map(pkg => (
              <div key={pkg.name} style={{
                background: "rgba(255,255,255,0.02)",
                border: `1px solid ${pkg.tag === "Most Popular" ? "rgba(212,175,55,0.5)" : "rgba(255,255,255,0.06)"}`,
                padding: "36px 28px",
                position: "relative",
                transition: "transform 0.2s",
              }}
                onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
                onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
              >
                {pkg.tag && (
                  <div style={{
                    position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)",
                    background: pkg.color, color: "#000",
                    fontFamily: "'Montserrat', sans-serif", fontSize: 9, fontWeight: 700,
                    letterSpacing: 2, padding: "4px 14px", textTransform: "uppercase",
                    whiteSpace: "nowrap",
                  }}>{pkg.tag}</div>
                )}
                <div style={{ marginBottom: 20 }}>
                  <div style={{ width: 4, height: 32, background: pkg.color, marginBottom: 16 }} />
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "#fff", marginBottom: 4 }}>{pkg.name}</h3>
                  <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 10, color: "rgba(255,255,255,0.4)", letterSpacing: 2 }}>{pkg.duration}</p>
                </div>
                <div style={{ marginBottom: 28 }}>
                  {pkg.price ? (
                    <>
                      <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 42, color: pkg.color, fontWeight: 700 }}>${pkg.price}</span>
                      <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.4)" }}> / vehicle</span>
                    </>
                  ) : (
                    <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: pkg.color }}>Custom Quote</span>
                  )}
                </div>
                <ul style={{ listStyle: "none", marginBottom: 28 }}>
                  {pkg.features.map(f => (
                    <li key={f} style={{
                      fontFamily: "'Montserrat', sans-serif", fontSize: 12,
                      color: "rgba(255,255,255,0.65)", padding: "6px 0",
                      borderBottom: "1px solid rgba(255,255,255,0.04)",
                      display: "flex", alignItems: "center", gap: 8,
                    }}>
                      <span style={{ color: pkg.color, fontSize: 10 }}>✦</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => setPage("booking")}
                  style={{
                    width: "100%", background: pkg.tag === "Most Popular" ? "linear-gradient(135deg, #D4AF37, #8B6914)" : "transparent",
                    border: `1px solid ${pkg.color}`,
                    color: pkg.tag === "Most Popular" ? "#000" : pkg.color,
                    cursor: "pointer",
                    fontFamily: "'Montserrat', sans-serif", fontSize: 11, fontWeight: 700,
                    letterSpacing: 2, textTransform: "uppercase", padding: "13px",
                    transition: "all 0.2s",
                  }}
                >
                  {pkg.price ? "Book This Package" : "Get a Quote"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: "100px 5%", background: "#06060A" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 10, letterSpacing: 4, color: "#D4AF37", textTransform: "uppercase", marginBottom: 16 }}>Client Stories</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 700, color: "#fff" }}>
              What Our Clients Say
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
                padding: "32px 28px",
              }}>
                <StarRating count={t.rating} />
                <p style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 17, color: "rgba(255,255,255,0.8)",
                  lineHeight: 1.7, margin: "16px 0 24px", fontStyle: "italic",
                }}>
                  "{t.text}"
                </p>
                <div>
                  <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 13, fontWeight: 600, color: "#fff" }}>{t.name}</div>
                  <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>{t.city}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{
        padding: "80px 5%",
        background: "linear-gradient(135deg, rgba(212,175,55,0.12) 0%, rgba(139,92,246,0.06) 100%)",
        border: "1px solid rgba(212,175,55,0.15)",
        textAlign: "center",
      }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 700, color: "#fff", marginBottom: 16,
          }}>Ready for a Showroom Finish?</h2>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.55)", marginBottom: 36 }}>
            Book in under 2 minutes. We come to you — home, office, or dealership.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => setPage("booking")} style={{
              background: "linear-gradient(135deg, #D4AF37, #8B6914)",
              border: "none", cursor: "pointer",
              color: "#000", fontFamily: "'Montserrat', sans-serif",
              fontSize: 12, fontWeight: 700, letterSpacing: 3,
              textTransform: "uppercase", padding: "16px 48px",
            }}>
              Book Now — It's Fast
            </button>
            <button onClick={() => setPage("contact")} style={{
              background: "transparent", border: "1px solid rgba(255,255,255,0.25)",
              color: "rgba(255,255,255,0.7)", cursor: "pointer",
              fontFamily: "'Montserrat', sans-serif", fontSize: 12, fontWeight: 600,
              letterSpacing: 3, textTransform: "uppercase", padding: "16px 48px",
            }}>
              Get a Free Quote
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function ServicesPage({ setPage }) {
  return (
    <div style={{ paddingTop: 120, minHeight: "100vh", background: "#06060A" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 5% 100px" }}>
        <div style={{ marginBottom: 72 }}>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 10, letterSpacing: 4, color: "#D4AF37", textTransform: "uppercase", marginBottom: 16 }}>Full Service Menu</p>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 700, color: "#fff" }}>
            Our Services
          </h1>
          <div style={{ width: 60, height: 2, background: "linear-gradient(90deg, #D4AF37, transparent)", marginTop: 20 }} />
        </div>

        {[
          {
            category: "Exterior Services",
            items: [
              { name: "Hand Wash & Dry", price: "$49", time: "1 hr", desc: "Thorough foam pre-wash, hand wash with pH-balanced soap, and blow-dry to a streak-free finish." },
              { name: "Paint Decontamination", price: "$89", time: "1.5 hrs", desc: "Iron fallout removal, clay bar treatment, and surface prep for wax or coating." },
              { name: "Single-Stage Polish", price: "$149", time: "3 hrs", desc: "Machine polish to remove light swirls and enhance gloss depth on paintwork." },
              { name: "Full Paint Correction", price: "$299–$599", time: "Full day", desc: "Multi-stage compound and polish process to eliminate deep scratches, swirl marks, and oxidation." },
              { name: "Ceramic Coating", price: "From $449", time: "Full day+", desc: "Professional nano-ceramic application with 2-year hydrophobic protection. Paint correction prep included." },
            ]
          },
          {
            category: "Interior Services",
            items: [
              { name: "Interior Vacuum & Wipe", price: "$39", time: "45 min", desc: "Full vacuum of all surfaces, dashboard wipe-down, and cup holder cleaning." },
              { name: "Interior Deep Clean", price: "$129", time: "3 hrs", desc: "Steam clean all surfaces, shampoo carpets and seats, condition plastics and leather." },
              { name: "Odor Elimination", price: "$79", time: "2 hrs", desc: "Ozone treatment and enzyme spray to permanently neutralize odors at the molecular level." },
              { name: "Leather Treatment", price: "$99", time: "1.5 hrs", desc: "Clean, condition, and protect all leather surfaces including seats, steering wheel, and console." },
            ]
          },
          {
            category: "Specialty Services",
            items: [
              { name: "Headlight Restoration", price: "$79/pair", time: "1 hr", desc: "Wet sanding and polishing to restore clarity, plus UV sealant to prevent future yellowing." },
              { name: "Engine Bay Detailing", price: "$99", time: "1.5 hrs", desc: "Careful degreasing, rinse, dressing of hoses and plastics for a showroom engine bay." },
              { name: "Window Tint Remove", price: "$129–$199", time: "3 hrs", desc: "Safe removal of old, bubbled, or illegal window tint with no adhesive residue." },
            ]
          },
        ].map(cat => (
          <div key={cat.category} style={{ marginBottom: 64 }}>
            <h2 style={{
              fontFamily: "'Montserrat', sans-serif", fontSize: 11, letterSpacing: 3,
              color: "#D4AF37", textTransform: "uppercase", marginBottom: 24,
              paddingBottom: 12, borderBottom: "1px solid rgba(212,175,55,0.2)",
            }}>{cat.category}</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {cat.items.map(item => (
                <div key={item.name} style={{
                  display: "grid", gridTemplateColumns: "1fr auto",
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.05)",
                  padding: "24px 28px", gap: 20, alignItems: "start",
                  transition: "all 0.2s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(212,175,55,0.25)"; e.currentTarget.style.background = "rgba(212,175,55,0.04)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)"; e.currentTarget.style.background = "rgba(255,255,255,0.02)"; }}
                >
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 8 }}>
                      <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: "#fff" }}>{item.name}</h3>
                      <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 10, color: "rgba(255,255,255,0.4)", letterSpacing: 1 }}>· {item.time}</span>
                    </div>
                    <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>{item.desc}</p>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "#D4AF37", whiteSpace: "nowrap" }}>{item.price}</div>
                    <button onClick={() => setPage("booking")} style={{
                      marginTop: 8, background: "none",
                      border: "1px solid rgba(212,175,55,0.3)",
                      color: "#D4AF37", cursor: "pointer",
                      fontFamily: "'Montserrat', sans-serif", fontSize: 9,
                      letterSpacing: 2, textTransform: "uppercase", padding: "6px 14px",
                    }}>Book →</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PackagesPage({ setPage }) {
  return (
    <div style={{ paddingTop: 120, minHeight: "100vh", background: "#06060A" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 5% 100px" }}>
        <div style={{ textAlign: "center", marginBottom: 72 }}>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 10, letterSpacing: 4, color: "#D4AF37", textTransform: "uppercase", marginBottom: 16 }}>Simple, Transparent Pricing</p>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 700, color: "#fff" }}>
            Detailing Packages
          </h1>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.45)", marginTop: 16, maxWidth: 500, margin: "16px auto 0" }}>
            All packages include before/after photos, digital receipt, and our satisfaction guarantee.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24, marginBottom: 80 }}>
          {PACKAGES.map(pkg => (
            <div key={pkg.name} style={{
              background: "rgba(255,255,255,0.025)",
              border: `1px solid ${pkg.tag === "Most Popular" ? "rgba(212,175,55,0.6)" : "rgba(255,255,255,0.07)"}`,
              padding: "40px 32px",
              position: "relative",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = `0 20px 60px ${pkg.color}20`; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              {pkg.tag && (
                <div style={{
                  position: "absolute", top: -13, left: 32,
                  background: pkg.color, color: "#000",
                  fontFamily: "'Montserrat', sans-serif", fontSize: 9, fontWeight: 700,
                  letterSpacing: 2, padding: "5px 16px", textTransform: "uppercase",
                }}>{pkg.tag}</div>
              )}
              <div style={{ width: 40, height: 3, background: pkg.color, marginBottom: 24 }} />
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: "#fff", marginBottom: 4 }}>{pkg.name}</h2>
              <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 10, color: "rgba(255,255,255,0.4)", letterSpacing: 2, marginBottom: 24 }}>ESTIMATED TIME: {pkg.duration}</p>
              <div style={{ marginBottom: 32 }}>
                {pkg.price ? (
                  <div>
                    <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 52, color: pkg.color, fontWeight: 700 }}>${pkg.price}</span>
                    <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.4)" }}> per vehicle</span>
                  </div>
                ) : (
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, color: pkg.color }}>Custom Pricing</div>
                )}
              </div>
              <ul style={{ listStyle: "none", marginBottom: 36 }}>
                {pkg.features.map(f => (
                  <li key={f} style={{
                    display: "flex", alignItems: "flex-start", gap: 10,
                    padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.04)",
                    fontFamily: "'Montserrat', sans-serif", fontSize: 13,
                    color: "rgba(255,255,255,0.7)",
                  }}>
                    <span style={{ color: pkg.color, flexShrink: 0, marginTop: 1 }}>✦</span>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => setPage("booking")}
                style={{
                  width: "100%",
                  background: pkg.tag === "Most Popular" ? `linear-gradient(135deg, ${pkg.color}, #8B6914)` : "transparent",
                  border: `1px solid ${pkg.color}`,
                  color: pkg.tag === "Most Popular" ? "#000" : pkg.color,
                  cursor: "pointer",
                  fontFamily: "'Montserrat', sans-serif", fontSize: 11, fontWeight: 700,
                  letterSpacing: 2, textTransform: "uppercase", padding: "15px",
                  transition: "opacity 0.2s",
                }}
              >
                {pkg.price ? "Select & Book" : "Request Quote"}
              </button>
            </div>
          ))}
        </div>

        {/* Add-ons */}
        <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", padding: "40px" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: "#fff", marginBottom: 8 }}>Available Add-Ons</h2>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 28 }}>Enhance any package with these upgrades</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
            {[
              ["Pet Hair Removal", "$39"],
              ["Scratch Touch-Up", "$49"],
              ["Convertible Top Clean", "$59"],
              ["RV/Truck Surcharge", "+$79"],
              ["Same-Day Rush", "+$49"],
              ["Ozone Treatment", "$59"],
            ].map(([name, price]) => (
              <div key={name} style={{
                border: "1px solid rgba(255,255,255,0.07)", padding: "16px 20px",
                display: "flex", justifyContent: "space-between", alignItems: "center",
              }}>
                <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.7)" }}>{name}</span>
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, color: "#D4AF37" }}>{price}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function BookingPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    pkg: "", name: "", email: "", phone: "",
    make: "", model: "", year: "", color: "",
    address: "", city: "", state: "", zip: "",
    date: "", time: "", notes: "", addons: [],
  });
  const [submitted, setSubmitted] = useState(false);

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const toggleAddon = a => {
    setForm(f => ({
      ...f,
      addons: f.addons.includes(a) ? f.addons.filter(x => x !== a) : [...f.addons, a]
    }));
  };

  const ADDONS = ["Pet Hair Removal +$39", "Ozone Treatment +$59", "Same-Day Rush +$49", "Scratch Touch-Up +$49"];

  const inputStyle = {
    width: "100%", background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "#fff", padding: "12px 16px",
    fontFamily: "'Montserrat', sans-serif", fontSize: 13,
    outline: "none", transition: "border-color 0.2s",
  };

  const labelStyle = {
    fontFamily: "'Montserrat', sans-serif", fontSize: 10,
    letterSpacing: 2, color: "rgba(255,255,255,0.5)",
    textTransform: "uppercase", display: "block", marginBottom: 8,
  };

  if (submitted) {
    return (
      <div style={{ paddingTop: 120, minHeight: "100vh", background: "#06060A", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center", maxWidth: 500, padding: "0 5%" }}>
          <div style={{
            width: 80, height: 80, borderRadius: "50%",
            background: "rgba(212,175,55,0.1)", border: "1px solid rgba(212,175,55,0.3)",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 32px", fontSize: 32,
          }}>✓</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 40, color: "#D4AF37", marginBottom: 16 }}>Booking Confirmed!</h1>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 1.7, marginBottom: 12 }}>
            Thank you, <strong style={{ color: "#fff" }}>{form.name}</strong>. Your booking request has been received.
          </p>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.45)", marginBottom: 36 }}>
            A confirmation will be sent to <strong style={{ color: "#D4AF37" }}>{form.email}</strong>. An admin will assign your nearest agent within 2 hours.
          </p>
          <div style={{ background: "rgba(212,175,55,0.05)", border: "1px solid rgba(212,175,55,0.15)", padding: "24px", textAlign: "left", marginBottom: 32 }}>
            <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 10, letterSpacing: 2, color: "#D4AF37", marginBottom: 16 }}>BOOKING SUMMARY</div>
            {[
              ["Package", form.pkg || "Premium Detail"],
              ["Date", form.date],
              ["Time", form.time],
              ["Vehicle", `${form.year} ${form.make} ${form.model}`],
              ["Location", `${form.city}, ${form.state}`],
            ].map(([k, v]) => v && (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.4)" }}>{k}</span>
                <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 12, color: "#fff" }}>{v}</span>
              </div>
            ))}
          </div>
          <button onClick={() => { setSubmitted(false); setStep(1); setForm({ pkg: "", name: "", email: "", phone: "", make: "", model: "", year: "", color: "", address: "", city: "", state: "", zip: "", date: "", time: "", notes: "", addons: [] }); }} style={{
            background: "none", border: "1px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.6)",
            cursor: "pointer", fontFamily: "'Montserrat', sans-serif", fontSize: 11, letterSpacing: 2,
            textTransform: "uppercase", padding: "12px 28px",
          }}>
            Book Another Service
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: 120, minHeight: "100vh", background: "#06060A" }}>
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "40px 5% 100px" }}>
        <div style={{ marginBottom: 48 }}>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 10, letterSpacing: 4, color: "#D4AF37", textTransform: "uppercase", marginBottom: 12 }}>Reserve Your Detail</p>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 700, color: "#fff" }}>Book a Service</h1>
        </div>

        {/* Steps indicator */}
        <div style={{ display: "flex", gap: 0, marginBottom: 48 }}>
          {["Package", "Your Info", "Vehicle", "Location & Date", "Confirm"].map((s, i) => (
            <div key={s} style={{ flex: 1, display: "flex", alignItems: "center", gap: 0 }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: "50%",
                  background: step > i + 1 ? "#D4AF37" : step === i + 1 ? "rgba(212,175,55,0.2)" : "rgba(255,255,255,0.05)",
                  border: `1px solid ${step >= i + 1 ? "#D4AF37" : "rgba(255,255,255,0.1)"}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "'Montserrat', sans-serif", fontSize: 11, fontWeight: 700,
                  color: step > i + 1 ? "#000" : step === i + 1 ? "#D4AF37" : "rgba(255,255,255,0.3)",
                  transition: "all 0.3s",
                }}>
                  {step > i + 1 ? "✓" : i + 1}
                </div>
                <div style={{
                  fontFamily: "'Montserrat', sans-serif", fontSize: 9, letterSpacing: 1,
                  color: step >= i + 1 ? "#D4AF37" : "rgba(255,255,255,0.25)",
                  textTransform: "uppercase", marginTop: 6, textAlign: "center",
                  display: "none"
                }}>{s}</div>
              </div>
              {i < 4 && <div style={{ flex: 1, height: 1, background: step > i + 1 ? "rgba(212,175,55,0.5)" : "rgba(255,255,255,0.07)" }} />}
            </div>
          ))}
        </div>

        <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", padding: "40px" }}>

          {step === 1 && (
            <div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: "#fff", marginBottom: 8 }}>Select a Package</h2>
              <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 32 }}>Choose the service level that fits your needs</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {PACKAGES.map(pkg => (
                  <div
                    key={pkg.name}
                    onClick={() => update("pkg", pkg.name)}
                    style={{
                      border: `1px solid ${form.pkg === pkg.name ? pkg.color : "rgba(255,255,255,0.08)"}`,
                      background: form.pkg === pkg.name ? `${pkg.color}10` : "rgba(255,255,255,0.01)",
                      padding: "20px 24px", cursor: "pointer",
                      display: "flex", justifyContent: "space-between", alignItems: "center",
                      transition: "all 0.2s",
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: "#fff" }}>{pkg.name}</div>
                      <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 4 }}>{pkg.duration} · {pkg.features.slice(0,2).join(" · ")}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: pkg.color }}>
                        {pkg.price ? `$${pkg.price}` : "Custom"}
                      </div>
                      <div style={{
                        width: 20, height: 20, borderRadius: "50%", marginTop: 4, marginLeft: "auto",
                        border: `2px solid ${form.pkg === pkg.name ? pkg.color : "rgba(255,255,255,0.2)"}`,
                        background: form.pkg === pkg.name ? pkg.color : "transparent",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 10, color: "#000",
                      }}>
                        {form.pkg === pkg.name ? "✓" : ""}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 28 }}>
                <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 10, letterSpacing: 2, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", marginBottom: 12 }}>Add-Ons (Optional)</p>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {ADDONS.map(a => (
                    <div
                      key={a}
                      onClick={() => toggleAddon(a)}
                      style={{
                        border: `1px solid ${form.addons.includes(a) ? "#D4AF37" : "rgba(255,255,255,0.1)"}`,
                        background: form.addons.includes(a) ? "rgba(212,175,55,0.1)" : "transparent",
                        padding: "8px 14px", cursor: "pointer",
                        fontFamily: "'Montserrat', sans-serif", fontSize: 11,
                        color: form.addons.includes(a) ? "#D4AF37" : "rgba(255,255,255,0.5)",
                        transition: "all 0.2s",
                      }}
                    >{a}</div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: "#fff", marginBottom: 8 }}>Your Information</h2>
              <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 32 }}>So we can confirm your booking and send updates</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                <div style={{ gridColumn: "1/-1" }}>
                  <label style={labelStyle}>Full Name *</label>
                  <input style={inputStyle} value={form.name} onChange={e => update("name", e.target.value)} placeholder="John Smith" onFocus={e => e.target.style.borderColor = "#D4AF37"} onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"} />
                </div>
                <div>
                  <label style={labelStyle}>Email Address *</label>
                  <input style={inputStyle} type="email" value={form.email} onChange={e => update("email", e.target.value)} placeholder="john@example.com" onFocus={e => e.target.style.borderColor = "#D4AF37"} onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"} />
                </div>
                <div>
                  <label style={labelStyle}>Phone Number *</label>
                  <input style={inputStyle} type="tel" value={form.phone} onChange={e => update("phone", e.target.value)} placeholder="(555) 000-0000" onFocus={e => e.target.style.borderColor = "#D4AF37"} onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"} />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: "#fff", marginBottom: 8 }}>Vehicle Details</h2>
              <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 32 }}>Tell us about your vehicle so we bring the right supplies</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                <div>
                  <label style={labelStyle}>Make *</label>
                  <input style={inputStyle} value={form.make} onChange={e => update("make", e.target.value)} placeholder="BMW, Tesla, Ford..." onFocus={e => e.target.style.borderColor = "#D4AF37"} onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"} />
                </div>
                <div>
                  <label style={labelStyle}>Model *</label>
                  <input style={inputStyle} value={form.model} onChange={e => update("model", e.target.value)} placeholder="M3, Model S, F-150..." onFocus={e => e.target.style.borderColor = "#D4AF37"} onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"} />
                </div>
                <div>
                  <label style={labelStyle}>Year</label>
                  <input style={inputStyle} value={form.year} onChange={e => update("year", e.target.value)} placeholder="2022" onFocus={e => e.target.style.borderColor = "#D4AF37"} onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"} />
                </div>
                <div>
                  <label style={labelStyle}>Color</label>
                  <input style={inputStyle} value={form.color} onChange={e => update("color", e.target.value)} placeholder="Midnight Black..." onFocus={e => e.target.style.borderColor = "#D4AF37"} onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"} />
                </div>
                <div style={{ gridColumn: "1/-1" }}>
                  <label style={labelStyle}>Special Notes / Condition</label>
                  <textarea style={{ ...inputStyle, height: 100, resize: "vertical" }} value={form.notes} onChange={e => update("notes", e.target.value)} placeholder="Any scratches, stains, pet hair, or special instructions for our detailer..." onFocus={e => e.target.style.borderColor = "#D4AF37"} onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"} />
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: "#fff", marginBottom: 8 }}>Location & Date</h2>
              <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 32 }}>We come to you — home, office, or anywhere you park</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                <div style={{ gridColumn: "1/-1" }}>
                  <label style={labelStyle}>Street Address *</label>
                  <input style={inputStyle} value={form.address} onChange={e => update("address", e.target.value)} placeholder="123 Main St" onFocus={e => e.target.style.borderColor = "#D4AF37"} onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"} />
                </div>
                <div>
                  <label style={labelStyle}>City *</label>
                  <input style={inputStyle} value={form.city} onChange={e => update("city", e.target.value)} placeholder="Los Angeles" onFocus={e => e.target.style.borderColor = "#D4AF37"} onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"} />
                </div>
                <div>
                  <label style={labelStyle}>State *</label>
                  <select style={{ ...inputStyle, cursor: "pointer" }} value={form.state} onChange={e => update("state", e.target.value)}>
                    <option value="">Select State</option>
                    {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>ZIP Code</label>
                  <input style={inputStyle} value={form.zip} onChange={e => update("zip", e.target.value)} placeholder="90210" onFocus={e => e.target.style.borderColor = "#D4AF37"} onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"} />
                </div>
                <div>
                  <label style={labelStyle}>Preferred Date *</label>
                  <input style={inputStyle} type="date" value={form.date} onChange={e => update("date", e.target.value)} min={new Date().toISOString().split("T")[0]} />
                </div>
                <div>
                  <label style={labelStyle}>Preferred Time *</label>
                  <select style={{ ...inputStyle, cursor: "pointer" }} value={form.time} onChange={e => update("time", e.target.value)}>
                    <option value="">Select Time</option>
                    {["7:00 AM", "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 5 && (
            <div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: "#fff", marginBottom: 8 }}>Review & Confirm</h2>
              <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 32 }}>Please review your booking details before submitting</p>

              {[
                { label: "Package", value: form.pkg },
                { label: "Name", value: form.name },
                { label: "Email", value: form.email },
                { label: "Phone", value: form.phone },
                { label: "Vehicle", value: [form.year, form.make, form.model, form.color].filter(Boolean).join(" ") },
                { label: "Address", value: [form.address, form.city, form.state, form.zip].filter(Boolean).join(", ") },
                { label: "Date & Time", value: [form.date, form.time].filter(Boolean).join(" at ") },
                { label: "Add-Ons", value: form.addons.join(", ") || "None" },
              ].map(r => r.value && (
                <div key={r.label} style={{
                  display: "flex", justifyContent: "space-between", alignItems: "flex-start",
                  padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.05)",
                }}>
                  <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 10, letterSpacing: 2, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", flexShrink: 0, width: 110 }}>{r.label}</span>
                  <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 13, color: "#fff", textAlign: "right" }}>{r.value}</span>
                </div>
              ))}

              <div style={{ background: "rgba(212,175,55,0.05)", border: "1px solid rgba(212,175,55,0.15)", padding: "16px 20px", marginTop: 24 }}>
                <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.6)", lineHeight: 1.6 }}>
                  By submitting, you agree to our service terms. Payment will be collected at time of service. A confirmation email will be sent once an agent is assigned.
                </p>
              </div>
            </div>
          )}

        </div>

        {/* Navigation buttons */}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 }}>
          {step > 1 ? (
            <button onClick={() => setStep(s => s - 1)} style={{
              background: "none", border: "1px solid rgba(255,255,255,0.15)",
              color: "rgba(255,255,255,0.5)", cursor: "pointer",
              fontFamily: "'Montserrat', sans-serif", fontSize: 11, letterSpacing: 2,
              textTransform: "uppercase", padding: "12px 28px",
            }}>← Back</button>
          ) : <div />}
          <button
            onClick={() => {
              if (step < 5) setStep(s => s + 1);
              else setSubmitted(true);
            }}
            style={{
              background: "linear-gradient(135deg, #D4AF37, #8B6914)",
              border: "none", cursor: "pointer",
              color: "#000", fontFamily: "'Montserrat', sans-serif",
              fontSize: 11, fontWeight: 700, letterSpacing: 2,
              textTransform: "uppercase", padding: "14px 36px",
            }}
          >
            {step < 5 ? "Continue →" : "Confirm Booking ✓"}
          </button>
        </div>
      </div>
    </div>
  );
}

function CareersPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", state: "", role: "",
    experience: "", equipment: "", transport: "", availability: "",
  });
  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const inputStyle = {
    width: "100%", background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "#fff", padding: "12px 16px",
    fontFamily: "'Montserrat', sans-serif", fontSize: 13, outline: "none",
  };
  const labelStyle = {
    fontFamily: "'Montserrat', sans-serif", fontSize: 10,
    letterSpacing: 2, color: "rgba(255,255,255,0.5)",
    textTransform: "uppercase", display: "block", marginBottom: 8,
  };

  if (submitted) {
    return (
      <div style={{ paddingTop: 120, minHeight: "100vh", background: "#06060A", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center", maxWidth: 480, padding: "0 5%" }}>
          <div style={{
            width: 80, height: 80,
            background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)",
            borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 32px", fontSize: 32,
          }}>✓</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 40, color: "#10B981", marginBottom: 16 }}>Application Received!</h1>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 1.7 }}>
            Thank you, <strong style={{ color: "#fff" }}>{form.name}</strong>. Our team will review your application and reach out to <strong style={{ color: "#D4AF37" }}>{form.email}</strong> within 2–3 business days.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: 120, minHeight: "100vh", background: "#06060A" }}>
      {/* Hero */}
      <div style={{
        background: "linear-gradient(160deg, #0A0A14 0%, #06060A 100%)",
        borderBottom: "1px solid rgba(255,255,255,0.04)",
        padding: "60px 5% 80px", textAlign: "center",
      }}>
        <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 10, letterSpacing: 4, color: "#D4AF37", textTransform: "uppercase", marginBottom: 16 }}>Work With Us</p>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 700, color: "#fff", marginBottom: 20 }}>
          Join the Apex Detail Network
        </h1>
        <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 15, color: "rgba(255,255,255,0.5)", maxWidth: 560, margin: "0 auto" }}>
          Earn top dollar doing what you love. We provide the clients, you provide the expertise.
        </p>
      </div>

      {/* Benefits */}
      <div style={{ padding: "80px 5%", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 24, marginBottom: 80 }}>
          {[
            { icon: "◉", title: "$800–$2,400/wk", desc: "Top earners in busy markets average $2,400 per week during peak season." },
            { icon: "✦", title: "Flexible Schedule", desc: "Accept only the jobs you want. Full-time or part-time — you're in control." },
            { icon: "◈", title: "Instant Payouts", desc: "Get paid same-day after job completion via direct deposit or Stripe." },
            { icon: "⬡", title: "Training & Support", desc: "Access to our full training library, branded supplies, and dedicated support." },
          ].map(b => (
            <div key={b.title} style={{
              background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
              padding: "32px 28px",
            }}>
              <div style={{ fontSize: 24, color: "#D4AF37", marginBottom: 16 }}>{b.icon}</div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "#fff", marginBottom: 10 }}>{b.title}</h3>
              <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.45)", lineHeight: 1.6 }}>{b.desc}</p>
            </div>
          ))}
        </div>

        {/* Agent tiers */}
        <div style={{ marginBottom: 80 }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, color: "#fff", marginBottom: 8, textAlign: "center" }}>Agent Plans</h2>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.4)", marginBottom: 40, textAlign: "center" }}>Start at any level — upgrade as you grow</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
            {[
              { plan: "Starter", color: "#c0c0c0", perks: ["Basic onboarding", "Job access (local)", "Training video library", "Standard support"] },
              { plan: "Professional", color: "#D4AF37", perks: ["Priority job assignments", "Performance dashboard", "Branded marketing kit", "Dedicated account rep"] },
              { plan: "Elite", color: "#8B5CF6", perks: ["Regional job access", "High-ticket clients", "Revenue share bonuses", "VIP support hotline"] },
            ].map(t => (
              <div key={t.plan} style={{
                background: "rgba(255,255,255,0.02)", border: `1px solid ${t.color}40`,
                padding: "32px 28px",
              }}>
                <div style={{ width: 40, height: 3, background: t.color, marginBottom: 20 }} />
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: "#fff", marginBottom: 20 }}>{t.plan} Agent</h3>
                {t.perks.map(p => (
                  <div key={p} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                    <span style={{ color: t.color, fontSize: 10 }}>✦</span>
                    <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.6)" }}>{p}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Application Form */}
        <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", padding: "48px" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, color: "#fff", marginBottom: 8 }}>Apply Now</h2>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 40 }}>Takes less than 5 minutes. We review every application personally.</p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <div>
              <label style={labelStyle}>Full Name *</label>
              <input style={inputStyle} value={form.name} onChange={e => update("name", e.target.value)} placeholder="Alex Johnson" onFocus={e => e.target.style.borderColor = "#D4AF37"} onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"} />
            </div>
            <div>
              <label style={labelStyle}>Email *</label>
              <input style={inputStyle} type="email" value={form.email} onChange={e => update("email", e.target.value)} placeholder="alex@email.com" onFocus={e => e.target.style.borderColor = "#D4AF37"} onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"} />
            </div>
            <div>
              <label style={labelStyle}>Phone *</label>
              <input style={inputStyle} type="tel" value={form.phone} onChange={e => update("phone", e.target.value)} placeholder="(555) 000-0000" onFocus={e => e.target.style.borderColor = "#D4AF37"} onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"} />
            </div>
            <div>
              <label style={labelStyle}>Your State *</label>
              <select style={{ ...inputStyle, cursor: "pointer" }} value={form.state} onChange={e => update("state", e.target.value)}>
                <option value="">Select State</option>
                {STATES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Applying As</label>
              <select style={{ ...inputStyle, cursor: "pointer" }} value={form.role} onChange={e => update("role", e.target.value)}>
                <option value="">Select Role</option>
                <option>Mobile Detailing Agent</option>
                <option>Team Lead</option>
                <option>Franchise Partner</option>
                <option>Regional Manager</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>Experience Level</label>
              <select style={{ ...inputStyle, cursor: "pointer" }} value={form.experience} onChange={e => update("experience", e.target.value)}>
                <option value="">Select</option>
                <option>Beginner (0–1 year)</option>
                <option>Intermediate (1–3 years)</option>
                <option>Experienced (3–5 years)</option>
                <option>Expert (5+ years)</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>Equipment Owned</label>
              <input style={inputStyle} value={form.equipment} onChange={e => update("equipment", e.target.value)} placeholder="Pressure washer, polisher, detail kit..." onFocus={e => e.target.style.borderColor = "#D4AF37"} onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"} />
            </div>
            <div>
              <label style={labelStyle}>Availability</label>
              <select style={{ ...inputStyle, cursor: "pointer" }} value={form.availability} onChange={e => update("availability", e.target.value)}>
                <option value="">Select</option>
                <option>Full-Time (40+ hrs/wk)</option>
                <option>Part-Time (20–40 hrs/wk)</option>
                <option>Weekends Only</option>
                <option>Flexible / As Needed</option>
              </select>
            </div>
            <div style={{ gridColumn: "1/-1" }}>
              <label style={labelStyle}>Do you have reliable transportation?</label>
              <div style={{ display: "flex", gap: 12 }}>
                {["Yes, own vehicle", "Yes, van/truck", "Need transportation support"].map(opt => (
                  <div
                    key={opt}
                    onClick={() => update("transport", opt)}
                    style={{
                      flex: 1, border: `1px solid ${form.transport === opt ? "#D4AF37" : "rgba(255,255,255,0.1)"}`,
                      background: form.transport === opt ? "rgba(212,175,55,0.1)" : "transparent",
                      padding: "12px", cursor: "pointer", textAlign: "center",
                      fontFamily: "'Montserrat', sans-serif", fontSize: 11,
                      color: form.transport === opt ? "#D4AF37" : "rgba(255,255,255,0.5)",
                      transition: "all 0.2s",
                    }}
                  >{opt}</div>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={() => { if (form.name && form.email) setSubmitted(true); }}
            style={{
              marginTop: 36,
              background: "linear-gradient(135deg, #D4AF37, #8B6914)",
              border: "none", cursor: "pointer",
              color: "#000", fontFamily: "'Montserrat', sans-serif",
              fontSize: 12, fontWeight: 700, letterSpacing: 3,
              textTransform: "uppercase", padding: "16px 48px",
            }}
          >
            Submit Application →
          </button>
        </div>
      </div>
    </div>
  );
}

function AboutPage() {
  return (
    <div style={{ paddingTop: 120, minHeight: "100vh", background: "#06060A" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "40px 5% 100px" }}>
        <div style={{ marginBottom: 72 }}>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 10, letterSpacing: 4, color: "#D4AF37", textTransform: "uppercase", marginBottom: 16 }}>Our Story</p>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 700, color: "#fff", marginBottom: 28 }}>
            About Apex Detail
          </h1>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, color: "rgba(255,255,255,0.7)", lineHeight: 1.8, fontStyle: "italic", borderLeft: "3px solid #D4AF37", paddingLeft: 28 }}>
            "We believe every car deserves to look its absolute best — and every owner deserves a detailing experience that's effortless, premium, and trustworthy."
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, marginBottom: 80 }}>
          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: "#fff", marginBottom: 20 }}>Our Mission</h2>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 1.8 }}>
              Apex Detail was founded to bring concierge-level automotive care to car owners across America — without the hassle of driving to a shop and waiting. We come to you, and we don't leave until your vehicle is perfect.
            </p>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 1.8, marginTop: 16 }}>
              We operate a network of certified, background-verified detailing professionals in cities across 48 states, managed through our proprietary dispatch platform.
            </p>
          </div>
          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: "#fff", marginBottom: 20 }}>Our Values</h2>
            {["Perfection in every detail", "Radical transparency on pricing", "Respect for your time and property", "Support for our agent community", "Environmental responsibility"].map(v => (
              <div key={v} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                <span style={{ color: "#D4AF37", fontSize: 10 }}>✦</span>
                <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.65)" }}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 2, marginBottom: 80 }}>
          {[
            ["12,400+", "Jobs Completed"],
            ["48", "States Active"],
            ["4.9★", "Average Rating"],
            ["500+", "Certified Agents"],
          ].map(([val, label]) => (
            <div key={label} style={{
              background: "rgba(212,175,55,0.04)",
              border: "1px solid rgba(212,175,55,0.1)",
              padding: "32px 20px", textAlign: "center",
            }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, color: "#D4AF37", fontWeight: 700 }}>{val}</div>
              <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 10, letterSpacing: 2, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", marginTop: 8 }}>{label}</div>
            </div>
          ))}
        </div>

        <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", padding: "40px" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: "#fff", marginBottom: 24 }}>Certifications & Standards</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            {["IDA Certified", "Ceramic Pro Authorized", "OSHA Compliant", "EPA Compliant", "Insured & Bonded", "BBB Accredited"].map(cert => (
              <div key={cert} style={{
                border: "1px solid rgba(212,175,55,0.25)",
                background: "rgba(212,175,55,0.04)",
                padding: "10px 20px",
                fontFamily: "'Montserrat', sans-serif", fontSize: 11,
                color: "#D4AF37", letterSpacing: 1,
              }}>{cert}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactPage() {
  const [sent, setSent] = useState(false);
  const inputStyle = {
    width: "100%", background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "#fff", padding: "12px 16px",
    fontFamily: "'Montserrat', sans-serif", fontSize: 13, outline: "none",
  };
  const labelStyle = {
    fontFamily: "'Montserrat', sans-serif", fontSize: 10,
    letterSpacing: 2, color: "rgba(255,255,255,0.5)",
    textTransform: "uppercase", display: "block", marginBottom: 8,
  };

  return (
    <div style={{ paddingTop: 120, minHeight: "100vh", background: "#06060A" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 5% 100px" }}>
        <div style={{ marginBottom: 64 }}>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 10, letterSpacing: 4, color: "#D4AF37", textTransform: "uppercase", marginBottom: 16 }}>Get in Touch</p>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 700, color: "#fff" }}>Contact Us</h1>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 60 }}>
          <div>
            <div style={{ marginBottom: 48 }}>
              {[
                { label: "Phone", value: "(800) APEX-DETAIL", icon: "◉" },
                { label: "Email", value: "hello@apexdetail.com", icon: "✦" },
                { label: "Hours", value: "Mon–Sat 7am–7pm (local)", icon: "◇" },
                { label: "Coverage", value: "48 States Nationwide", icon: "⬡" },
              ].map(c => (
                <div key={c.label} style={{ display: "flex", gap: 16, alignItems: "flex-start", marginBottom: 28 }}>
                  <div style={{ color: "#D4AF37", fontSize: 16, flexShrink: 0, marginTop: 2 }}>{c.icon}</div>
                  <div>
                    <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 10, letterSpacing: 2, color: "rgba(255,255,255,0.35)", textTransform: "uppercase", marginBottom: 4 }}>{c.label}</div>
                    <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 14, color: "#fff" }}>{c.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background: "rgba(212,175,55,0.05)", border: "1px solid rgba(212,175,55,0.15)", padding: "28px 24px" }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "#D4AF37", marginBottom: 10 }}>Fast Booking</div>
              <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)", lineHeight: 1.6, marginBottom: 16 }}>
                Want to skip the form? Book directly online in under 2 minutes.
              </p>
            </div>
          </div>

          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", padding: "40px" }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: 48, marginBottom: 20 }}>✓</div>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: "#D4AF37", marginBottom: 12 }}>Message Sent!</h2>
                <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)" }}>We'll get back to you within 2 business hours.</p>
              </div>
            ) : (
              <>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: "#fff", marginBottom: 32 }}>Send a Message</h2>
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  <div>
                    <label style={labelStyle}>Your Name</label>
                    <input style={inputStyle} placeholder="John Smith" onFocus={e => e.target.style.borderColor = "#D4AF37"} onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"} />
                  </div>
                  <div>
                    <label style={labelStyle}>Email Address</label>
                    <input style={inputStyle} type="email" placeholder="john@email.com" onFocus={e => e.target.style.borderColor = "#D4AF37"} onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"} />
                  </div>
                  <div>
                    <label style={labelStyle}>Subject</label>
                    <select style={{ ...inputStyle, cursor: "pointer" }}>
                      <option>General Inquiry</option>
                      <option>Booking Question</option>
                      <option>Agent / Career Inquiry</option>
                      <option>Fleet / Business Account</option>
                      <option>Complaint or Feedback</option>
                    </select>
                  </div>
                  <div>
                    <label style={labelStyle}>Message</label>
                    <textarea style={{ ...inputStyle, height: 130, resize: "vertical" }} placeholder="How can we help you?" onFocus={e => e.target.style.borderColor = "#D4AF37"} onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"} />
                  </div>
                  <button
                    onClick={() => setSent(true)}
                    style={{
                      alignSelf: "flex-start",
                      background: "linear-gradient(135deg, #D4AF37, #8B6914)",
                      border: "none", cursor: "pointer",
                      color: "#000", fontFamily: "'Montserrat', sans-serif",
                      fontSize: 11, fontWeight: 700, letterSpacing: 3,
                      textTransform: "uppercase", padding: "14px 36px",
                    }}
                  >
                    Send Message →
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Footer({ setPage }) {
  return (
    <footer style={{
      background: "#030306",
      borderTop: "1px solid rgba(255,255,255,0.05)",
      padding: "60px 5% 32px",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48 }}>
          <div>
            <div style={{ marginBottom: 20 }}>
              <span style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 22, fontWeight: 700,
                background: "linear-gradient(90deg, #D4AF37, #fff)",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>APEX DETAIL</span>
            </div>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.35)", lineHeight: 1.8, maxWidth: 260 }}>
              America's premier mobile car detailing network. Certified professionals. Guaranteed results. We come to you.
            </p>
          </div>
          {[
            { title: "Services", links: ["Exterior Detailing", "Interior Cleaning", "Ceramic Coating", "Paint Correction", "Fleet Detailing"] },
            { title: "Company", links: ["About Us", "Careers", "Contact", "Blog", "Press"] },
            { title: "Legal", links: ["Privacy Policy", "Terms of Service", "Refund Policy", "Accessibility"] },
          ].map(col => (
            <div key={col.title}>
              <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 10, letterSpacing: 3, color: "#D4AF37", textTransform: "uppercase", marginBottom: 20 }}>{col.title}</div>
              {col.links.map(l => (
                <div key={l} style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.35)", marginBottom: 12, cursor: "pointer", transition: "color 0.2s" }}
                  onMouseEnter={e => e.target.style.color = "rgba(255,255,255,0.8)"}
                  onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.35)"}
                >{l}</div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.25)" }}>
            © 2025 Apex Detail LLC. All rights reserved.
          </div>
          <div style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.25)" }}>
            Serving 48 States · Insured & Certified
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [page, setPage] = useState("home");

  const handleSetPage = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPage = () => {
    switch (page) {
      case "home": return <HomePage setPage={handleSetPage} />;
      case "services": return <ServicesPage setPage={handleSetPage} />;
      case "packages": return <PackagesPage setPage={handleSetPage} />;
      case "booking": return <BookingPage />;
      case "careers": return <CareersPage />;
      case "about": return <AboutPage />;
      case "contact": return <ContactPage />;
      default: return <HomePage setPage={handleSetPage} />;
    }
  };

  return (
    <div style={{ background: "#06060A", minHeight: "100vh", color: "#fff" }}>
      <Navbar activePage={page} setPage={handleSetPage} />
      {renderPage()}
      <Footer setPage={handleSetPage} />
    </div>
  );
}
