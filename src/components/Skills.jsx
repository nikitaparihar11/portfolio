const skills = [
  { name: "HTML5",       logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS3",        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "JavaScript",  logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "React",       logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Python",      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "MySQL",       logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "GitHub",      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  { name: "VS Code",     logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
  { name: "Canva",       logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg" },
  { name: "Figma",       logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
  { name: "Bootstrap",   logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
  { name: "Git",         logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "NumPy",       logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg" },
  { name: "Pandas",      logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" },
  { name: "Node.js",     logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "Illustrator", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-plain.svg" },
];

const row1 = skills.slice(0, 8);
const row2 = skills.slice(8);

function SkillCard({ name, logo }) {
  return (
    <div style={s.card}
      onMouseEnter={e => {
        e.currentTarget.style.transform = "translateY(-6px)";
        e.currentTarget.style.borderColor = "rgba(128,0,32,0.6)";
        e.currentTarget.style.boxShadow = "0 16px 40px rgba(128,0,32,0.25)";
        e.currentTarget.style.background = "rgba(255,255,255,0.07)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.borderColor = "rgba(128,0,32,0.2)";
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.background = "rgba(255,255,255,0.04)";
      }}
    >
      <div style={s.iconWrap}>
        <img src={logo} alt={name} style={s.icon}
          onError={e => e.currentTarget.style.display = "none"} />
      </div>
      <span style={s.name}>{name}</span>
    </div>
  );
}

function MarqueeRow({ items, direction }) {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div style={s.marqueeWrap}>
      <div style={s.fadeLeft} />
      <div style={s.fadeRight} />
      <div style={{
        ...s.track,
        animation: `${direction === "left" ? "slideLeft" : "slideRight"} 28s linear infinite`,
      }}>
        {repeated.map((skill, i) => (
          <SkillCard key={`${skill.name}-${i}`} {...skill} />
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <>
      <section id="skills" style={s.section}>
        <div style={s.glowOrb} />

        <div style={s.header}>
          <p style={s.eyebrow}>// What I Work With</p>
          <h2 style={s.title}>Tech <span style={s.titleAccent}>Stack</span></h2>
          <p style={s.sub}>Hover to pause · Tools & technologies I use daily</p>
        </div>

        <MarqueeRow items={row1} direction="left" />
        <MarqueeRow items={row2} direction="right" />

        <div style={s.divider} />
      </section>

      <style>{`
        @keyframes slideLeft {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes slideRight {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
        #skills .marquee-track:hover {
          animation-play-state: paused !important;
        }
      `}</style>
    </>
  );
}

const s = {
  section: {
    width: "100%",
    background: "linear-gradient(135deg, #060000 0%, #1a0005 40%, #0a0002 100%)",
    padding: "90px 0",
    fontFamily: "'Segoe UI', sans-serif",
    overflow: "hidden",
    position: "relative",
  },
  glowOrb: {
    position: "absolute",
    top: "50%", left: "50%",
    transform: "translate(-50%, -50%)",
    width: "600px", height: "300px",
    background: "radial-gradient(ellipse, rgba(128,0,32,0.12) 0%, transparent 70%)",
    pointerEvents: "none",
  },
  header: {
    textAlign: "center",
    marginBottom: "60px",
    padding: "0 40px",
    position: "relative", zIndex: 2,
  },
  eyebrow: {
    fontSize: "11px", fontWeight: 700,
    letterSpacing: "4px", color: "#800020",
    textTransform: "uppercase", marginBottom: "12px",
  },
  title: {
    fontSize: "clamp(32px, 5vw, 52px)",
    fontWeight: 800, color: "#f5e6d3", lineHeight: 1.1,
  },
  titleAccent: { color: "#800020" },
  sub: {
    fontSize: "14px", color: "rgba(245,230,210,0.45)",
    marginTop: "10px", letterSpacing: "0.5px",
  },
  marqueeWrap: {
    position: "relative",
    marginBottom: "28px",
    overflow: "hidden",
  },
  fadeLeft: {
    position: "absolute", top: 0, bottom: 0, left: 0,
    width: "120px", zIndex: 2, pointerEvents: "none",
    background: "linear-gradient(90deg, #060000, transparent)",
  },
  fadeRight: {
    position: "absolute", top: 0, bottom: 0, right: 0,
    width: "120px", zIndex: 2, pointerEvents: "none",
    background: "linear-gradient(-90deg, #060000, transparent)",
  },
  track: {
    display: "flex",
    width: "max-content",
    padding: "10px 0",
  },
  card: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    width: "110px", height: "110px",
    margin: "0 12px",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(128,0,32,0.2)",
    borderRadius: "18px",
    cursor: "default",
    transition: "all 0.3s ease",
    flexShrink: 0,
    position: "relative",
  },
  iconWrap: {
    width: "46px", height: "46px",
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  icon: {
    width: "100%", height: "100%", objectFit: "contain",
  },
  name: {
    fontSize: "11px", fontWeight: 600,
    color: "rgba(245,230,210,0.7)",
    letterSpacing: "0.5px", textAlign: "center",
  },
  divider: {
    width: "60px", height: "2px",
    background: "linear-gradient(90deg, #800020, #ffd700)",
    borderRadius: "2px",
    margin: "50px auto 0",
  },
};
