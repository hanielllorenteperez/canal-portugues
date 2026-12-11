// Logo (800×800) y banner (2048×1152) del canal «¿Lo sabes en Portugués?» (portugués de Brasil)
import React from "react";
import { AbsoluteFill, Composition, Img, registerRoot, staticFile } from "remotion";
import { Palo } from "../Palo";

const TINTA = "#17171c";
const AMARILLO = "#ffdf00";
const FUENTE = "Fredoka, 'Segoe UI', sans-serif";
const Fuente: React.FC = () => (
  <style>{`@font-face{font-family:Fredoka;src:url(${staticFile("quiz/fredoka.ttf")}) format("truetype");font-weight:300 700;}`}</style>
);

// Bandera de Brasil simplificada (verde, rombo amarillo, círculo azul con franja blanca)
export const BanderaBR: React.FC<{ w: number }> = ({ w }) => (
  <svg width={w} height={w * 0.7} viewBox="0 0 200 140" style={{ borderRadius: w / 14, border: `${w / 30}px solid ${TINTA}`, background: "#009c3b" }}>
    <rect x={0} y={0} width={200} height={140} fill="#009c3b" />
    <polygon points="100,14 186,70 100,126 14,70" fill={AMARILLO} />
    <circle cx={100} cy={70} r={33} fill="#002776" />
    <path d="M68,64 Q100,52 132,78" stroke="#fff" strokeWidth={7} fill="none" />
    {[[86, 82], [104, 88], [116, 80], [94, 94], [110, 96]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={2.2} fill="#fff" />
    ))}
  </svg>
);

const FONDO = "radial-gradient(circle at 50% 40%, #2fd27a 0%, #0fa451 55%, #05602d 120%)";

export const LogoPt: React.FC = () => (
  <AbsoluteFill style={{ background: FONDO }}>
    <Fuente />
    <svg width={800} height={800} style={{ position: "absolute" }}>
      <Palo x={400} y={1010} t={1.75} cara="feliz" pose={{ bi: [-20, -8], bd: [20, 8], pi: [-12, -6], pd: [12, 6] }} />
    </svg>
    {/* YouTube recorta el logo en círculo: bandera y «?» van dentro del círculo */}
    <div style={{ position: "absolute", left: 532, top: 168, transform: "rotate(10deg)" }}>
      <div style={{ width: 150, height: 150, borderRadius: 999, background: AMARILLO, border: `10px solid ${TINTA}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FUENTE, fontWeight: 700, fontSize: 116, color: TINTA, lineHeight: 1 }}>?</div>
    </div>
    <div style={{ position: "absolute", left: 100, top: 200, transform: "rotate(-10deg)" }}><BanderaBR w={160} /></div>
  </AbsoluteFill>
);

export const PortadaPt: React.FC = () => {
  const objs = ["pineapple", "soccer_ball", "parrot", "coconut", "guitar", "palm_tree", "sun"];
  return (
    <AbsoluteFill style={{ background: FONDO }}>
      <Fuente />
      {/* zona segura central 1235×338 (se ve en todos los aparatos, también en el móvil) */}
      <div style={{ position: "absolute", left: 406, top: 407, width: 1235, height: 338, display: "flex", alignItems: "center", justifyContent: "center", gap: 22 }}>
        <svg width={180} height={338} style={{ flexShrink: 0 }}>
          <Palo x={90} y={330} t={0.62} cara="feliz" pose={{ bi: [-20, -8], bd: [110, 160], pi: [-12, -6], pd: [12, 6] }} />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <BanderaBR w={84} />
            <div style={{ fontFamily: FUENTE, fontWeight: 700, fontSize: 58, whiteSpace: "nowrap", color: "#fff", WebkitTextStroke: `9px ${TINTA}`, paintOrder: "stroke fill", lineHeight: 1 }}>
              ¿Lo sabes en <span style={{ color: AMARILLO }}>Portugués?</span>
            </div>
          </div>
          <div style={{ fontFamily: FUENTE, fontWeight: 700, fontSize: 32, whiteSpace: "nowrap", color: TINTA, background: "#fff", border: `7px solid ${TINTA}`, borderRadius: 999, padding: "6px 28px", alignSelf: "flex-start" }}>
            Portugués de Brasil en cada Short
          </div>
        </div>
      </div>
      {/* dibujos fuera de la zona segura (se ven en TV/ordenador) */}
      {objs.map((o, i) => {
        const izq = i % 2 === 0;
        const x = izq ? 60 + (i % 3) * 60 : 1700 + (i % 3) * 90;
        const y = 110 + i * 135;
        return <Img key={o} src={staticFile(`quiz/img/${o}.png`)} style={{ position: "absolute", left: x, top: y, width: 170, height: 170, transform: `rotate(${(i - 3) * 9}deg)`, opacity: 0.92 }} />;
      })}
    </AbsoluteFill>
  );
};

const Raiz: React.FC = () => (
  <>
    <Composition id="LogoPt" component={LogoPt} fps={30} width={800} height={800} durationInFrames={30} />
    <Composition id="PortadaPt" component={PortadaPt} fps={30} width={2048} height={1152} durationInFrames={30} />
  </>
);
registerRoot(Raiz);
