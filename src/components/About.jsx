import nikitaImg from "../assets/nikita.png";

export default function About() {
  const chips = ["Web Development", "Graphics Design", "Python Dev", "AI & ML", "UI/UX"];

  return (
    <>
      <section id="about" style={s.section}>
        <div style={s.grid}>

          {/* ── LEFT: Photo ── */}
          <div style={s.photoSide}>
            <div style={s.photoOuter}>
              <div style={s.accentFrame} />
              <div style={s.maroonFrame} />

              {/* Corner accents */}
              {["tl","tr","bl","br"].map(pos => (
                <div key={pos} style={s.corner(pos)} />
              ))}

              {/* Floating deco squares */}
              <div style={s.decoA} className="deco-sq" />
              <div style={s.decoB} className="deco-sq" />

              {/* Glass photo */}
              <div style={s.glassInner}>
                <img src={nikitaImg} alt="Nikita Parihar" style={s.photo} />
                <div style={s.glassSheen} />
              </div>
            </div>

            <div style={s.witBadge} className="wit-badge">
              <div style={s.witDot} className="wit-dot" />
              ⚡ Women in Tech
            </div>
          </div>

          {/* ── RIGHT: Text ── */}
          <div style={s.textSide}>
            <p style={s.eyebrow}>// About Me</p>
            <h2 style={s.nameLine}>I'm <span style={s.nameAcc}>Nikita Parihar</span></h2>
            <p style={s.roleTag}>Web Dev · Designer · AI Enthusiast</p>

            <div style={s.chips}>
              {chips.map(c => (
                <span key={c} style={s.chip}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = "rgba(128,0,32,0.13)";
                    e.currentTarget.style.borderColor = "rgba(128,0,32,0.45)";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = "rgba(128,0,32,0.06)";
                    e.currentTarget.style.borderColor = "rgba(128,0,32,0.22)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >{c}</span>
              ))}
            </div>

            <p style={s.bio}>
              I'm a <strong style={s.strong}>developer and designer</strong> based in{" "}
              <strong style={s.strong}>New Delhi, India</strong>, passionate about crafting
              things that are both visually striking and technically solid. I blend{" "}
              <strong style={s.strong}>web development, graphics design, and Python</strong> to
              build experiences that leave an impression. With a deep curiosity for{" "}
              <strong style={s.strong}>AI & machine learning</strong>, I love exploring how
              intelligent systems can reshape the way we interact with technology. I thrive on
              challenges, creative collaboration, and turning bold ideas into real products —
              one line of code and one pixel at a time.
            </p>

            <div style={s.divider} />

            <div style={s.contactRow}>
              <div style={s.ci}>
                <div style={s.ciIcon}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#800020" strokeWidth="2" strokeLinecap="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </div>
                <div>
                  <span style={s.ciLabel}>Email</span>
                  <span style={s.ciVal}>nikkiparihar11@gmail.com</span>
                </div>
              </div>
              <div style={s.ci}>
                <div style={s.ciIcon}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#800020" strokeWidth="2" strokeLinecap="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div>
                  <span style={s.ciLabel}>Location</span>
                  <span style={s.ciVal}>New Delhi, India</span>
                </div>
              </div>
            </div>

            <div style={s.quoteCard}>
              <p style={s.quoteText}>
                "The best way to predict the future is to create it. Code is the
                closest thing we have to a superpower."
              </p>
              <p style={s.quoteAuthor}>— Alan Kay</p>
            </div>
          </div>

        </div>
      </section>

      <style>{`
        @keyframes floatDeco {
          0%,100% { transform: translateY(0) rotate(0deg); }
          50%      { transform: translateY(-7px) rotate(10deg); }
        }
        .deco-sq { animation: floatDeco 4s ease-in-out infinite; }

        @keyframes badgeGlow {
          0%,100% { box-shadow: 0 6px 22px rgba(128,0,32,0.3); }
          50%      { box-shadow: 0 6px 32px rgba(128,0,32,0.5), 0 0 14px rgba(255,215,0,0.12); }
        }
        .wit-badge { animation: badgeGlow 2.5s ease-in-out infinite; }

        @keyframes witPulse {
          0%,100% { opacity: 0.6; }
          50%      { opacity: 1; box-shadow: 0 0 7px #ffd700; }
        }
        .wit-dot { animation: witPulse 1.5s ease-in-out infinite; }

        @media (max-width: 768px) {
          #about { padding: 60px 20px !important; }
        }
      `}</style>
    </>
  );
}

const cornerStyles = {
  tl: { top: "-2px",    left: "-2px",  transform: "rotate(0deg)" },
  tr: { top: "-2px",    right: "-2px", transform: "rotate(90deg)" },
  bl: { bottom: "-2px", left: "-2px",  transform: "rotate(270deg)" },
  br: { bottom: "-2px", right: "-2px", transform: "rotate(180deg)" },
};

const s = {
  section: {
    minHeight: "100vh", width: "100%",
    background: "linear-gradient(135deg, #fdf6ec 0%, #f5e6d3 50%, #f0d9b5 100%)",
    display: "flex", alignItems: "center", justifyContent: "center",
    padding: "90px 40px", fontFamily: "'Segoe UI', sans-serif",
    position: "relative", overflow: "hidden",
  },
  grid: {
    display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "70px",
    maxWidth: "1040px", width: "100%", alignItems: "center",
    position: "relative", zIndex: 2,
  },
  photoSide: { display: "flex", flexDirection: "column", alignItems: "center", gap: "22px" },
  photoOuter: { position: "relative", width: "280px", height: "340px" },
  accentFrame: {
    position: "absolute", inset: "-8px", borderRadius: "22px",
    border: "1.5px solid rgba(128,0,32,0.2)", zIndex: 0,
  },
  maroonFrame: {
    position: "absolute", inset: 0, borderRadius: "18px",
    border: "3px solid #800020", zIndex: 1,
    boxShadow: "0 0 0 1px rgba(128,0,32,0.15), 0 8px 40px rgba(128,0,32,0.3), inset 0 0 30px rgba(128,0,32,0.08)",
  },
  corner: (pos) => ({
    position: "absolute", width: "18px", height: "18px", zIndex: 4,
    ...cornerStyles[pos],
    // pseudo-elements not possible inline — use ::before/::after via className instead
    // these are invisible placeholders; actual corners rendered via CSS class below
  }),
  decoA: {
    position: "absolute", width: "22px", height: "22px",
    top: "-20px", right: "-16px", borderRadius: "4px",
    border: "2px solid rgba(128,0,32,0.3)", zIndex: 5,
  },
  decoB: {
    position: "absolute", width: "14px", height: "14px",
    bottom: "30px", left: "-20px", borderRadius: "3px",
    border: "2px solid rgba(128,0,32,0.3)", zIndex: 5,
    animationDelay: "1.2s",
  },
  glassInner: {
    position: "absolute", inset: "3px", borderRadius: "15px",
    overflow: "hidden", background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(1px)", zIndex: 2,
  },
  photo: {
    width: "100%", height: "100%", objectFit: "cover",
    objectPosition: "top center", display: "block",
  },
  glassSheen: {
    position: "absolute", inset: 0, borderRadius: "15px",
    background: "linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 40%, transparent 60%, rgba(128,0,32,0.07) 100%)",
    pointerEvents: "none", zIndex: 3,
  },
  witBadge: {
    display: "inline-flex", alignItems: "center", gap: "8px",
    background: "linear-gradient(135deg, #800020, #a0002a)", color: "#ffd700",
    fontSize: "11px", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase",
    padding: "8px 20px", borderRadius: "30px",
    border: "1px solid rgba(255,215,0,0.25)",
  },
  witDot: { width: "6px", height: "6px", borderRadius: "50%", background: "#ffd700" },
  textSide: { display: "flex", flexDirection: "column", gap: 0 },
  eyebrow: { fontSize: "11px", fontWeight: 700, letterSpacing: "4px", color: "#800020", textTransform: "uppercase", marginBottom: "10px" },
  nameLine: { fontSize: "clamp(30px, 4.5vw, 50px)", fontWeight: 800, color: "#1a0005", lineHeight: 1.1, marginBottom: "4px" },
  nameAcc: { color: "#800020" },
  roleTag: { fontSize: "13px", fontWeight: 700, color: "#800020", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "20px" },
  chips: { display: "flex", flexWrap: "wrap", gap: "7px", marginBottom: "20px" },
  chip: {
    fontSize: "11px", fontWeight: 600, padding: "5px 13px", borderRadius: "20px",
    border: "1px solid rgba(128,0,32,0.22)", color: "#800020",
    background: "rgba(128,0,32,0.06)", transition: "all 0.2s ease", cursor: "default",
  },
  bio: { fontSize: "14.5px", lineHeight: 1.9, color: "#3a1a1a", marginBottom: "24px" },
  strong: { color: "#800020", fontWeight: 600 },
  divider: { width: "48px", height: "2px", background: "linear-gradient(90deg, #800020, #ffd700)", borderRadius: "2px", marginBottom: "22px" },
  contactRow: { display: "flex", flexDirection: "column", gap: "11px", marginBottom: "28px" },
  ci: { display: "flex", alignItems: "center", gap: "11px" },
  ciIcon: {
    width: "34px", height: "34px", borderRadius: "10px",
    background: "rgba(128,0,32,0.08)", border: "1px solid rgba(128,0,32,0.14)",
    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
  },
  ciLabel: { fontSize: "10px", fontWeight: 700, color: "#800020", letterSpacing: "1px", textTransform: "uppercase", display: "block", lineHeight: 1, marginBottom: "2px" },
  ciVal: { fontSize: "13px", color: "#3a1a1a" },
  quoteCard: {
    background: "linear-gradient(135deg, #1a0008 0%, #2d000f 100%)",
    borderRadius: "16px", padding: "22px 24px",
    borderLeft: "3px solid #800020", position: "relative", overflow: "hidden",
  },
  quoteText: { fontSize: "13.5px", lineHeight: 1.75, color: "rgba(245,230,210,0.85)", fontStyle: "italic", marginBottom: "10px", position: "relative", zIndex: 1 },
  quoteAuthor: { fontSize: "12px", fontWeight: 700, color: "#f5c6a0", letterSpacing: "1px", textAlign: "right" },
};
