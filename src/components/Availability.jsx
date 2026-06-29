import { useEffect, useRef, useState } from "react";

const lands = [
  [[8,68],[8,78],[12,80],[16,82],[20,87],[22,90],[24,92],[26,92],[28,97],[32,77],[34,74],[30,70],[24,68],[18,74],[12,80],[8,78]],
  [[36,10],[38,-9],[44,-9],[48,-5],[52,2],[54,9],[58,5],[60,10],[64,26],[68,28],[66,14],[60,5],[52,-4],[48,-5],[44,0],[40,3],[36,10]],
  [[-34,18],[-26,33],[-18,36],[0,42],[10,42],[18,38],[22,37],[28,34],[36,10],[36,2],[24,-17],[14,-17],[4,-8],[0,-8],[-4,-15],[-18,-12],[-34,18]],
  [[18,-72],[24,-76],[28,-82],[32,-80],[40,-74],[44,-66],[48,-70],[52,-56],[60,-64],[64,-52],[68,-136],[72,-120],[60,-140],[52,-128],[48,-124],[40,-124],[32,-118],[24,-110],[18,-88],[18,-72]],
  [[-56,-68],[-40,-62],[-22,-40],[-5,-35],[0,-50],[8,-78],[4,-77],[-6,-80],[-18,-70],[-22,-68],[-30,-71],[-40,-73],[-56,-68]],
  [[12,100],[18,102],[22,114],[28,120],[36,120],[40,128],[48,134],[52,142],[60,160],[64,142],[68,130],[60,110],[52,86],[44,60],[36,37],[30,32],[24,56],[20,60],[16,74],[12,80],[8,78],[12,100]],
  [[-22,114],[-18,122],[-14,130],[-12,136],[-16,136],[-22,150],[-28,154],[-38,146],[-38,140],[-34,116],[-22,114]],
];

function getIST() {
  return new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
}

export default function Availability() {
  const canvasRef = useRef(null);
  const pingRef   = useRef(null);
  const angleRef  = useRef(0);
  const [clock, setClock] = useState("--:--:--");
  const [date,  setDate]  = useState("");

  useEffect(() => {
    const tick = () => {
      const ist = getIST();
      const h = String(ist.getHours()).padStart(2,'0');
      const m = String(ist.getMinutes()).padStart(2,'0');
      const sc = String(ist.getSeconds()).padStart(2,'0');
      setClock(`${h}:${m}:${sc}`);
      const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
      setDate(`${days[ist.getDay()]}, ${String(ist.getDate()).padStart(2,'0')}/${String(ist.getMonth()+1).padStart(2,'0')}/${ist.getFullYear()}, ${h}:${m}:${sc} IST`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height, R = W/2 - 2;
    let raf;

    function project(lat, lon, rot) {
      const phi = lat*Math.PI/180, lam = lon*Math.PI/180 + rot;
      const x = Math.cos(phi)*Math.sin(lam), y = Math.sin(phi), z = Math.cos(phi)*Math.cos(lam);
      if (z < 0) return null;
      return { x: W/2+x*R, y: H/2-y*R, z };
    }

    function draw() {
      const a = angleRef.current;
      ctx.clearRect(0,0,W,H);

      // Dark bg
      const bg = ctx.createRadialGradient(W*0.38,H*0.35,R*0.05,W/2,H/2,R);
      bg.addColorStop(0,'#1a0008'); bg.addColorStop(0.6,'#0d0003'); bg.addColorStop(1,'#050001');
      ctx.beginPath(); ctx.arc(W/2,H/2,R,0,Math.PI*2); ctx.fillStyle=bg; ctx.fill();

      // Ocean dots
      for (let la=-80;la<=80;la+=5) for (let lo=-180;lo<180;lo+=5) {
        const p=project(la,lo,a); if(!p) continue;
        ctx.beginPath(); ctx.arc(p.x,p.y,0.7,0,Math.PI*2);
        ctx.fillStyle=`rgba(200,160,140,${0.1+p.z*0.12})`; ctx.fill();
      }

      // Land fill
      lands.forEach(poly => {
        ctx.beginPath(); let first=true;
        poly.forEach(([la,lo]) => {
          const p=project(la,lo,a); if(!p){first=true;return;}
          first?ctx.moveTo(p.x,p.y):ctx.lineTo(p.x,p.y); first=false;
        });
        ctx.closePath(); ctx.fillStyle='rgba(200,130,100,0.18)'; ctx.fill();
      });

      // Land dots
      lands.forEach(poly => {
        const lats=poly.map(p=>p[0]), lons=poly.map(p=>p[1]);
        const minLa=Math.min(...lats)-4, maxLa=Math.max(...lats)+4;
        const minLo=Math.min(...lons)-4, maxLo=Math.max(...lons)+4;
        for(let la=minLa;la<=maxLa;la+=3.5) for(let lo=minLo;lo<=maxLo;lo+=3.5) {
          const p=project(la,lo,a); if(!p) continue;
          ctx.beginPath(); ctx.arc(p.x,p.y,1.2,0,Math.PI*2);
          ctx.fillStyle=`rgba(245,198,160,${0.3+p.z*0.45})`; ctx.fill();
        }
      });

      // Glow ring
      const glow=ctx.createRadialGradient(W/2,H/2,R-2,W/2,H/2,R+14);
      glow.addColorStop(0,'rgba(200,100,80,0.3)'); glow.addColorStop(0.5,'rgba(128,0,32,0.12)'); glow.addColorStop(1,'transparent');
      ctx.beginPath(); ctx.arc(W/2,H/2,R+12,0,Math.PI*2); ctx.fillStyle=glow; ctx.fill();

      // Rim
      ctx.beginPath(); ctx.arc(W/2,H/2,R,0,Math.PI*2);
      ctx.strokeStyle='rgba(245,198,160,0.35)'; ctx.lineWidth=1.5; ctx.stroke();

      // Sheen
      const sheen=ctx.createRadialGradient(W*0.3,H*0.28,0,W*0.38,H*0.35,R*0.7);
      sheen.addColorStop(0,'rgba(255,245,235,0.1)'); sheen.addColorStop(1,'transparent');
      ctx.beginPath(); ctx.arc(W/2,H/2,R,0,Math.PI*2); ctx.fillStyle=sheen; ctx.fill();

      // Ping — New Delhi
      const nd = project(28.6139, 77.2090, a);
      if (pingRef.current) {
        if (nd && nd.z > 0.05) {
          pingRef.current.style.display = 'block';
          pingRef.current.style.left = nd.x + 'px';
          pingRef.current.style.top  = nd.y + 'px';
        } else {
          pingRef.current.style.display = 'none';
        }
      }

      angleRef.current += 0.004;
      raf = requestAnimationFrame(draw);
    }
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
      <section id="availability" style={s.section}>
        <div style={s.orbTL} />
        <div style={s.orbBR} />
        <div style={s.inner}>

          {/* LEFT */}
          <div style={s.textSide}>
            <p style={s.eyebrow}>// Availability</p>
            <h2 style={s.heading}>
              Remote-Ready.<br /><span style={s.accent}>Always On.</span>
            </h2>
            <p style={s.body}>
              I'm <strong style={s.strong}>very flexible with timezone differences</strong> and
              open to collaborating with teams and clients across the globe. Whether it's async
              messages or real-time calls — I adapt easily. I believe{" "}
              <strong style={s.strong}>great communication</strong> is just as important as great
              code, and I stay responsive, clear, and proactive in every collaboration.
            </p>
            <div style={s.pill}>
              <div style={s.dot} className="avail-dot" />
              <span style={s.pillText}>Currently Available for Work</span>
            </div>
            <div style={s.cards}>
              {[
                { label:"Based In",  val:"New Delhi",  sub:"India 🇮🇳" },
                { label:"Timezone",  val:"UTC +5:30",  sub:"India Standard Time" },
                { label:"Response",  val:"Within 24h", sub:"Usually faster ⚡" },
              ].map(({ label, val, sub }) => (
                <div key={label} style={s.card}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform="translateY(-4px)";
                    e.currentTarget.style.borderColor="rgba(245,198,160,0.3)";
                    e.currentTarget.querySelector(".cbar").style.opacity="1";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform="translateY(0)";
                    e.currentTarget.style.borderColor="rgba(245,198,160,0.15)";
                    e.currentTarget.querySelector(".cbar").style.opacity="0";
                  }}
                >
                  <div className="cbar" style={s.cbar} />
                  <div style={s.cLabel}>{label}</div>
                  <div style={s.cVal}>{val}</div>
                  <div style={s.cSub}>{sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Phone */}
          <div style={s.globeSide}>
            <div style={s.phone}>
              <div style={s.phoneLoc}>
                <div style={s.phoneLocTop}>
                  <span>🇮🇳</span>
                  <span style={s.phoneLocName}>New Delhi, India</span>
                </div>
                <span style={s.phoneUtc}>UTC+05:30</span>
              </div>

              <div style={s.globeWrap}>
                <canvas ref={canvasRef} width={200} height={200} style={s.canvas} />
                <div ref={pingRef} style={s.ping}>
                  <div style={s.pingRing} className="ping-ring" />
                  <div style={s.pingDot} />
                </div>
              </div>

              <div style={s.phoneDate}>{date}</div>
              <div style={s.phoneClock}>{clock}</div>
              <span style={s.phoneTz}>IST · UTC +5:30</span>
            </div>
          </div>

        </div>
      </section>

      <style>{`
        @keyframes availPulse {
          0%   { box-shadow: 0 0 0 0 rgba(0,200,80,0.6); }
          70%  { box-shadow: 0 0 0 7px rgba(0,200,80,0); }
          100% { box-shadow: 0 0 0 0 rgba(0,200,80,0); }
        }
        .avail-dot { animation: availPulse 1.5s infinite; }

        @keyframes pingAnim {
          0%   { transform: translate(-50%,-50%) scale(0.5); opacity: 1; }
          100% { transform: translate(-50%,-50%) scale(2.4); opacity: 0; }
        }
        .ping-ring { animation: pingAnim 1.8s ease-out infinite; }

        @media (max-width: 768px) {
          #availability { padding: 60px 20px !important; }
        }
      `}</style>
    </>
  );
}

const s = {
  section: {
    width:"100%",
    background:"linear-gradient(135deg,#2a0008 0%,#1a0005 40%,#3d0012 100%)",
    padding:"90px 40px", fontFamily:"'Segoe UI',sans-serif",
    position:"relative", overflow:"hidden",
  },
  orbTL: { position:"absolute", top:"-100px", left:"-100px", width:"400px", height:"400px", borderRadius:"50%", background:"radial-gradient(circle,rgba(245,198,160,0.04) 0%,transparent 70%)", pointerEvents:"none" },
  orbBR: { position:"absolute", bottom:"-80px", right:"-80px", width:"350px", height:"350px", borderRadius:"50%", background:"radial-gradient(circle,rgba(245,198,160,0.03) 0%,transparent 70%)", pointerEvents:"none" },
  inner: { maxWidth:"1040px", margin:"0 auto", display:"grid", gridTemplateColumns:"1.1fr 1fr", gap:"70px", alignItems:"center", position:"relative", zIndex:2 },
  textSide: { display:"flex", flexDirection:"column" },
  eyebrow:  { fontSize:"11px", fontWeight:700, letterSpacing:"4px", color:"rgba(245,198,160,0.6)", textTransform:"uppercase", marginBottom:"12px" },
  heading:  { fontSize:"clamp(28px,4vw,46px)", fontWeight:800, color:"#f5e6d3", lineHeight:1.15, marginBottom:"20px" },
  accent:   { color:"#f5c6a0" },
  body:     { fontSize:"15px", lineHeight:1.85, color:"rgba(245,230,210,0.7)", marginBottom:"28px" },
  strong:   { color:"#f5c6a0", fontWeight:600 },
  pill:     { display:"inline-flex", alignItems:"center", gap:"10px", background:"rgba(0,180,80,0.1)", border:"1px solid rgba(0,200,80,0.3)", borderRadius:"30px", padding:"10px 20px", marginBottom:"28px", width:"fit-content" },
  dot:      { width:"9px", height:"9px", borderRadius:"50%", background:"#00c853", boxShadow:"0 0 8px rgba(0,200,80,0.7)" },
  pillText: { fontSize:"13px", fontWeight:600, color:"#00c853" },
  cards:    { display:"flex", gap:"14px", flexWrap:"wrap" },
  card:     { flex:1, minWidth:"120px", background:"rgba(245,230,210,0.06)", border:"1px solid rgba(245,198,160,0.15)", borderRadius:"14px", padding:"16px 14px", transition:"transform 0.25s, box-shadow 0.25s", position:"relative", overflow:"hidden", cursor:"default" },
  cbar:     { position:"absolute", top:0, left:0, right:0, height:"2px", background:"linear-gradient(90deg,#800020,#f5c6a0)", opacity:0, transition:"opacity 0.25s" },
  cLabel:   { fontSize:"10px", fontWeight:700, color:"rgba(245,198,160,0.5)", letterSpacing:"1.5px", textTransform:"uppercase", marginBottom:"6px" },
  cVal:     { fontSize:"15px", fontWeight:700, color:"#f5e6d3" },
  cSub:     { fontSize:"11px", color:"rgba(245,230,210,0.4)", marginTop:"2px" },
  globeSide:    { display:"flex", justifyContent:"center" },
  phone: {
    width:"260px",
    background:"linear-gradient(160deg,#f5e6d3 0%,#eedfc8 100%)",
    borderRadius:"36px", border:"2px solid rgba(245,198,160,0.5)",
    boxShadow:"0 0 0 1px rgba(245,198,160,0.1), 0 0 50px rgba(245,198,160,0.1), 0 30px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.4)",
    padding:"28px 20px 32px",
    display:"flex", flexDirection:"column", alignItems:"center", gap:"16px",
    position:"relative", overflow:"hidden",
  },
  phoneLoc:     { display:"flex", flexDirection:"column", alignItems:"center", gap:"4px", position:"relative", zIndex:1 },
  phoneLocTop:  { display:"flex", alignItems:"center", gap:"7px" },
  phoneLocName: { fontSize:"13px", fontWeight:700, color:"#3a0010" },
  phoneUtc:     { fontSize:"12px", color:"rgba(58,0,16,0.5)", fontWeight:500 },
  globeWrap:    { position:"relative", width:"200px", height:"200px", zIndex:1 },
  canvas:       { borderRadius:"50%" },
  ping:         { position:"absolute", pointerEvents:"none", zIndex:10 },
  pingDot:      { width:"8px", height:"8px", borderRadius:"50%", background:"#800020", boxShadow:"0 0 10px rgba(128,0,32,0.9)", position:"absolute", top:0, left:0, transform:"translate(-50%,-50%)" },
  pingRing:     { width:"22px", height:"22px", borderRadius:"50%", border:"1.5px solid rgba(128,0,32,0.5)", position:"absolute", top:0, left:0, transform:"translate(-50%,-50%)" },
  phoneDate:    { fontSize:"12px", color:"rgba(58,0,16,0.5)", textAlign:"center", position:"relative", zIndex:1 },
  phoneClock:   { fontSize:"26px", fontWeight:800, color:"#2a0008", letterSpacing:"3px", fontVariantNumeric:"tabular-nums", textAlign:"center", position:"relative", zIndex:1 },
  phoneTz:      { fontSize:"10px", fontWeight:700, color:"#800020", letterSpacing:"2px", textTransform:"uppercase", background:"rgba(128,0,32,0.1)", padding:"3px 12px", borderRadius:"20px", position:"relative", zIndex:1 },
};
