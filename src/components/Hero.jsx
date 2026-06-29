import { useEffect, useRef, useState } from "react";

export default function Hero() {
  const canvasRef = useRef(null);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  const roles = [
    "Web Development",
    "Graphics Designing",
    "Python Development",
    "AI & Machine Learning",
    "UI/UX Design",
    "Creative Problem Solving",
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const CELL = 60;
    let offsetY = 0;
    let raf;

    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }

    function draw() {
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, "#060000");
      grad.addColorStop(0.3, "#1a0005");
      grad.addColorStop(0.7, "#6b0010");
      grad.addColorStop(1, "#970014");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      const cols = Math.ceil(W / CELL) + 1;
      const rows = Math.ceil(H / CELL) + 2;
      const startY = -(offsetY % CELL);

      for (let c = 0; c <= cols; c++) {
        const x = c * CELL;
        const fadeRatio = Math.abs(x - W / 2) / (W / 2);
        const alpha = 0.22 * (1 - fadeRatio * 0.5);
        ctx.strokeStyle = `rgba(220, 60, 80, ${alpha})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }

      for (let r = 0; r <= rows; r++) {
        const y = startY + r * CELL;
        const fadeRatio = Math.abs(y - H / 2) / (H / 2);
        const alpha = 0.22 * (1 - fadeRatio * 0.4);
        ctx.strokeStyle = `rgba(220, 60, 80, ${alpha})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      offsetY += 0.5;
      raf = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  useEffect(() => {
    const word = roles[roleIndex];
    let timeout;

    if (!deleting) {
      if (charIndex < word.length) {
        timeout = setTimeout(() => {
          setDisplayed(word.slice(0, charIndex + 1));
          setCharIndex((c) => c + 1);
        }, 70);
      } else {
        timeout = setTimeout(() => setDeleting(true), 1500);
      }
    } else {
      if (charIndex > 0) {
        timeout = setTimeout(() => {
          setDisplayed(word.slice(0, charIndex - 1));
          setCharIndex((c) => c - 1);
        }, 38);
      } else {
        setDeleting(false);
        setRoleIndex((r) => (r + 1) % roles.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, roleIndex]);

  return (
    <>
      <section id="home" style={styles.hero}>
        <canvas ref={canvasRef} style={styles.canvas} />

        <div style={styles.content}>
          <p style={styles.greeting}>✦ &nbsp; Welcome &nbsp; ✦</p>

          <h1 style={styles.name}>
            Hi, I'm <span style={styles.nameHighlight}>Nikita Parihar</span>
          </h1>

          <div style={styles.roleLine}>
            <span style={styles.roleLabel}>I'm into —</span>
            <div style={styles.typewriterWrap}>
              <span style={styles.typewriterText}>{displayed}</span>
              <span style={styles.cursor} />
            </div>
          </div>

          <p style={styles.tagline}>& a whole lot more</p>

          <a href="#about" style={styles.ctaBtn}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = "rgba(245, 198, 160, 0.6)";
              e.currentTarget.style.color = "#f5c6a0";
              e.currentTarget.style.boxShadow = "0 0 28px rgba(181, 19, 58, 0.3)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "rgba(181, 19, 58, 0.7)";
              e.currentTarget.style.color = "#f5e6d3";
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Know More About Me
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        <div style={styles.scrollHint}>
          <span style={styles.scrollText}>Scroll</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="#f5e6d3" strokeWidth="2" strokeLinecap="round">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </section>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(5px); }
        }
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(0, 200, 80, 0.6); }
          70% { box-shadow: 0 0 0 6px rgba(0, 200, 80, 0); }
          100% { box-shadow: 0 0 0 0 rgba(0, 200, 80, 0); }
        }
      `}</style>
    </>
  );
}

const styles = {
  hero: {
    minHeight: "100vh",
    width: "100%",
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    fontFamily: "'Segoe UI', sans-serif",
  },
  canvas: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    zIndex: 0,
  },
  content: {
    position: "relative",
    zIndex: 2,
    textAlign: "center",
    padding: "40px 24px",
    maxWidth: "780px",
  },
  greeting: {
    fontSize: "14px",
    color: "rgba(245, 198, 160, 0.7)",
    letterSpacing: "3px",
    textTransform: "uppercase",
    marginBottom: "14px",
    fontWeight: 400,
  },
  name: {
    fontSize: "clamp(42px, 8vw, 80px)",
    fontWeight: 800,
    color: "#f5e6d3",
    letterSpacing: "2px",
    lineHeight: 1.05,
    marginBottom: "22px",
    textShadow: "0 0 60px rgba(180, 20, 50, 0.4)",
  },
  nameHighlight: {
    color: "#f5c6a0",
  },
  roleLine: {
    fontSize: "clamp(16px, 3vw, 22px)",
    color: "rgba(245, 230, 210, 0.75)",
    fontWeight: 400,
    marginBottom: "10px",
    minHeight: "34px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
  },
  roleLabel: {
    color: "rgba(245, 198, 160, 0.5)",
    fontSize: "14px",
    letterSpacing: "1px",
  },
  typewriterWrap: {
    display: "inline-flex",
    alignItems: "center",
    minWidth: "260px",
    justifyContent: "flex-start",
  },
  typewriterText: {
    color: "#f5c6a0",
    fontWeight: 600,
    fontSize: "clamp(17px, 3vw, 23px)",
    letterSpacing: "0.5px",
  },
  cursor: {
    display: "inline-block",
    width: "2px",
    height: "1.1em",
    background: "#f5c6a0",
    marginLeft: "3px",
    animation: "blink 0.85s step-end infinite",
    verticalAlign: "middle",
    borderRadius: "1px",
  },
  tagline: {
    fontSize: "13px",
    color: "rgba(245, 230, 210, 0.4)",
    letterSpacing: "1.5px",
    marginTop: "6px",
    marginBottom: "44px",
    textTransform: "uppercase",
  },
  ctaBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: "10px",
    background: "transparent",
    border: "1.5px solid rgba(181, 19, 58, 0.7)",
    color: "#f5e6d3",
    fontFamily: "'Segoe UI', sans-serif",
    fontSize: "14px",
    fontWeight: 600,
    letterSpacing: "1.5px",
    textTransform: "uppercase",
    padding: "14px 36px",
    borderRadius: "40px",
    cursor: "pointer",
    textDecoration: "none",
    transition: "all 0.35s ease",
  },
  scrollHint: {
    position: "absolute",
    bottom: "28px",
    left: "50%",
    transform: "translateX(-50%)",
    zIndex: 2,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "6px",
    opacity: 0.35,
  },
  scrollText: {
    fontSize: "10px",
    letterSpacing: "2px",
    color: "#f5e6d3",
    textTransform: "uppercase",
  },
};
