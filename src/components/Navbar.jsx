import { useState, useEffect } from "react";
import cartoonImg from "../assets/cartoon.jpg";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = ["Home", "About", "Skills", "Work", "Certificates", "Contact"];

  return (
    <>
      <nav style={{
        width: "100%",
        padding: "0 40px",
        height: "70px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: scrolled ? "rgba(10, 4, 4, 0.95)" : "rgba(10, 4, 4, 0.85)",
        backdropFilter: "blur(14px)",
        borderBottom: "1px solid rgba(181, 19, 58, 0.15)",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 1000,
        transition: "all 0.4s ease",
        boxSizing: "border-box",
      }}>

        {/* Left — Avatar + Name */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          cursor: "pointer",
        }}>
          <div style={{
            width: "42px",
            height: "42px",
            borderRadius: "50%",
            border: "2px solid rgba(245, 198, 160, 0.4)",
            boxShadow: "0 0 12px rgba(180, 30, 60, 0.4)",
            overflow: "hidden",
            flexShrink: 0,
          }}>
            <img
              src={cartoonImg}
              alt="Nikita"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>
          <span style={{
            fontFamily: "'Segoe UI', sans-serif",
            fontSize: "20px",
            fontWeight: "700",
            color: "#f5e6d3",
            letterSpacing: "1px",
          }}>NIKITA</span>
        </div>

        {/* Center — Nav Links (desktop only) */}
        <ul style={{
          display: "flex",
          alignItems: "center",
          gap: "32px",
          listStyle: "none",
          margin: 0,
          padding: 0,
        }}
          className="desktop-links"
        >
          {links.map((link, index) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                style={{
                  fontFamily: "'Segoe UI', sans-serif",
                  fontSize: "14px",
                  fontWeight: index === 0 ? "600" : "500",
                  color: index === 0 ? "#f5c6a0" : "rgba(245, 230, 210, 0.7)",
                  textDecoration: "none",
                  letterSpacing: "0.3px",
                  position: "relative",
                  transition: "color 0.2s",
                  paddingBottom: "4px",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = "#f5e6d3";
                  e.currentTarget.querySelector("span").style.width = "100%";
                }}
                onMouseLeave={(e, i = index) => {
                  e.currentTarget.style.color = i === 0 ? "#f5c6a0" : "rgba(245, 230, 210, 0.7)";
                  e.currentTarget.querySelector("span").style.width = i === 0 ? "100%" : "0%";
                }}
              >
                {link}
                <span style={{
                  position: "absolute",
                  bottom: "-2px",
                  left: 0,
                  width: index === 0 ? "100%" : "0%",
                  height: "2px",
                  background: "linear-gradient(90deg, #800020, #f5c6a0)",
                  borderRadius: "2px",
                  transition: "width 0.25s ease",
                  display: "block",
                }} />
              </a>
            </li>
          ))}
        </ul>

        {/* Right — Available for Work (desktop) + Hamburger (mobile) */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>

          {/* Available for Work badge */}
          <div className="available-badge" style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "rgba(0, 180, 80, 0.1)",
            border: "1px solid rgba(0, 200, 80, 0.3)",
            borderRadius: "30px",
            padding: "7px 16px",
          }}>
            <div style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "#00c853",
              boxShadow: "0 0 8px rgba(0, 200, 80, 0.7)",
              animation: "pulse 1.5s infinite",
            }} />
            <span style={{
              fontFamily: "'Segoe UI', sans-serif",
              fontSize: "12px",
              fontWeight: "500",
              color: "#00c853",
              letterSpacing: "0.5px",
              whiteSpace: "nowrap",
            }}>Available for Work</span>
          </div>

          {/* Hamburger button (mobile only) */}
          <button
            className="hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: "none",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: "5px",
              background: "transparent",
              border: "none",
              cursor: "pointer",
              padding: "4px",
            }}
          >
            <span style={{
              display: "block",
              width: "24px",
              height: "2px",
              background: "#f5e6d3",
              borderRadius: "2px",
              transition: "all 0.3s ease",
              transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none",
            }} />
            <span style={{
              display: "block",
              width: "24px",
              height: "2px",
              background: "#f5e6d3",
              borderRadius: "2px",
              transition: "all 0.3s ease",
              opacity: menuOpen ? 0 : 1,
            }} />
            <span style={{
              display: "block",
              width: "24px",
              height: "2px",
              background: "#f5e6d3",
              borderRadius: "2px",
              transition: "all 0.3s ease",
              transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none",
            }} />
          </button>

        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      <div style={{
        position: "fixed",
        top: "70px",
        left: 0,
        width: "100%",
        background: "rgba(10, 4, 4, 0.97)",
        backdropFilter: "blur(14px)",
        borderBottom: "1px solid rgba(181, 19, 58, 0.2)",
        zIndex: 999,
        display: menuOpen ? "flex" : "none",
        flexDirection: "column",
        alignItems: "center",
        padding: "20px 0",
        gap: "0px",
      }}>
        {links.map((link, index) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onClick={() => setMenuOpen(false)}
            style={{
              fontFamily: "'Segoe UI', sans-serif",
              fontSize: "16px",
              fontWeight: "500",
              color: index === 0 ? "#f5c6a0" : "rgba(245, 230, 210, 0.75)",
              textDecoration: "none",
              padding: "14px 0",
              width: "100%",
              textAlign: "center",
              borderBottom: "1px solid rgba(181, 19, 58, 0.1)",
              transition: "color 0.2s, background 0.2s",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.color = "#f5e6d3";
              e.currentTarget.style.background = "rgba(128, 0, 32, 0.1)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.color = index === 0 ? "#f5c6a0" : "rgba(245, 230, 210, 0.75)";
              e.currentTarget.style.background = "transparent";
            }}
          >
            {link}
          </a>
        ))}

        {/* Available for Work in mobile menu too */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          background: "rgba(0, 180, 80, 0.1)",
          border: "1px solid rgba(0, 200, 80, 0.3)",
          borderRadius: "30px",
          padding: "7px 16px",
          marginTop: "16px",
        }}>
          <div style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            background: "#00c853",
            boxShadow: "0 0 8px rgba(0, 200, 80, 0.7)",
            animation: "pulse 1.5s infinite",
          }} />
          <span style={{
            fontFamily: "'Segoe UI', sans-serif",
            fontSize: "12px",
            fontWeight: "500",
            color: "#00c853",
            letterSpacing: "0.5px",
          }}>Available for Work</span>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(0, 200, 80, 0.6); }
          70% { box-shadow: 0 0 0 6px rgba(0, 200, 80, 0); }
          100% { box-shadow: 0 0 0 0 rgba(0, 200, 80, 0); }
        }

        @media (max-width: 768px) {
          .desktop-links {
            display: none !important;
          }
          .available-badge {
            display: none !important;
          }
          .hamburger {
            display: flex !important;
          }
        }
      `}</style>
    </>
  );
}
