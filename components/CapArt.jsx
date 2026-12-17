import { useId } from "react";

function parse(hex) {
  const n = parseInt((hex || "#1c1c1e").replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function shade(hex, amount) {
  const f = (v) => Math.max(0, Math.min(255, Math.round(v + (amount >= 0 ? (255 - v) * amount : v * amount))));
  const [r, g, b] = parse(hex).map(f);
  return `rgb(${r}, ${g}, ${b})`;
}

// Luminancia aproximada (0 a 1) para elegir tonos de contraste.
function lum(hex) {
  const [r, g, b] = parse(hex);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

const STITCH = "rgba(255,255,255,.5)";
const SEAM = "rgba(0,0,0,.28)";

export default function CapArt({ category = "snapback", color = "#1c1c1e", accent, label, className }) {
  const uid = useId().replace(/:/g, "");
  const id = (n) => `${n}-${uid}`;
  const ref = (n) => `url(#${id(n)})`;

  const isDark = lum(color) < 0.35;
  const light = shade(color, 0.28);
  const mid = shade(color, 0.05);
  const dark = shade(color, -0.28);
  const darker = shade(color, -0.5);

  // Visera / acento de contraste: si no hay, usa un tono más oscuro del mismo color.
  const visorBase = accent || shade(color, -0.22);
  const visorLight = shade(accent || color, accent ? 0.22 : 0.02);
  const visorDark = shade(accent || color, accent ? -0.32 : -0.45);

  // Parche frontal: acento si existe; si no, contraste claro/oscuro.
  const patchBg = accent || (isDark ? "#f4f1ea" : "#16161a");
  const patchFg = lum(patchBg) > 0.55 ? "#16161a" : "#ffffff";
  const patchRing = lum(patchBg) > 0.55 ? "rgba(0,0,0,.35)" : "rgba(255,255,255,.55)";

  const defs = (
    <defs>
      <linearGradient id={id("body")} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={light} />
        <stop offset=".45" stopColor={color} />
        <stop offset="1" stopColor={dark} />
      </linearGradient>
      <linearGradient id={id("visor")} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={visorLight} />
        <stop offset=".5" stopColor={visorBase} />
        <stop offset="1" stopColor={visorDark} />
      </linearGradient>
      <linearGradient id={id("side")} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#000" stopOpacity=".38" />
        <stop offset=".28" stopColor="#000" stopOpacity="0" />
        <stop offset=".72" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity=".42" />
      </linearGradient>
      <radialGradient id={id("gloss")} cx=".34" cy=".2" r=".6">
        <stop offset="0" stopColor="#fff" stopOpacity=".5" />
        <stop offset=".55" stopColor="#fff" stopOpacity=".08" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={id("floor")} cx=".5" cy=".5" r=".5">
        <stop offset="0" stopColor="#000" stopOpacity=".42" />
        <stop offset="1" stopColor="#000" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={id("under")} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#000" stopOpacity=".4" />
        <stop offset="1" stopColor="#000" stopOpacity="0" />
      </linearGradient>
      <pattern id={id("mesh")} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="5" height="5" fill={shade(color, 0.22)} />
        <rect width="3.2" height="3.2" x=".9" y=".9" rx=".8" fill={darker} opacity=".75" />
      </pattern>
    </defs>
  );

  const floorShadow = <ellipse cx="100" cy="148" rx="80" ry="8" fill={ref("floor")} />;

  // Volumen sobre una forma: sombreado lateral + brillo, recortado a la silueta.
  const volume = (name, d) => (
    <>
      <clipPath id={id(name)}>
        <path d={d} />
      </clipPath>
      <g clipPath={ref(name)}>
        <rect x="0" y="0" width="200" height="160" fill={ref("side")} />
        <ellipse cx="78" cy="52" rx="56" ry="34" fill={ref("gloss")} />
      </g>
    </>
  );

  // Parche bordado con montaña (marca Cumbre) centrado en (cx, cy).
  const logo = (cx, cy, s = 1, round = true) => (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      {round ? (
        <>
          <circle r="17" fill="rgba(0,0,0,.25)" cy="1.5" />
          <circle r="16" fill={patchBg} />
          <circle r="13.2" fill="none" stroke={patchRing} strokeWidth="1" strokeDasharray="2.2 1.6" />
        </>
      ) : (
        <>
          <rect x="-19" y="-11" width="38" height="24" rx="5" fill="rgba(0,0,0,.25)" />
          <rect x="-19" y="-12" width="38" height="24" rx="5" fill={patchBg} />
          <rect x="-16.5" y="-9.5" width="33" height="19" rx="3" fill="none" stroke={patchRing} strokeWidth="1" strokeDasharray="2.2 1.6" />
        </>
      )}
      <path d="M-9 6 L-2.5 -5 L1 0 L4.5 -7 L10 6Z" fill={patchFg} />
      <path d="M4.5 -7 L2 -2.6 L4.5 -3.6 L7 -2.4Z" fill={patchBg} opacity=".9" />
      <circle cx="-6.5" cy="-5.5" r="1.6" fill={patchFg} opacity=".85" />
    </g>
  );

  const eyelet = (cx, cy) => (
    <>
      <ellipse cx={cx} cy={cy} rx="3" ry="2.6" fill={shade(color, -0.55)} />
      <ellipse cx={cx} cy={cy} rx="3" ry="2.6" fill="none" stroke={shade(color, 0.35)} strokeWidth="1" />
    </>
  );

  const button = (cx, cy, r = 4.5) => (
    <>
      <ellipse cx={cx} cy={cy + 1} rx={r} ry={r * 0.7} fill="rgba(0,0,0,.3)" />
      <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.8} fill={visorBase} />
      <ellipse cx={cx - r * 0.25} cy={cy - r * 0.25} rx={r * 0.45} ry={r * 0.3} fill="#fff" opacity=".4" />
    </>
  );

  const visorStitches = (d1, d2) => (
    <>
      <path d={d1} fill="none" stroke={STITCH} strokeWidth="1" strokeDasharray="3 2.4" />
      <path d={d2} fill="none" stroke="rgba(0,0,0,.22)" strokeWidth=".8" strokeDasharray="3 2.4" />
    </>
  );

  let shape;
  switch (category) {
    case "trucker": {
      const visor = "M26 112 Q100 98 174 112 Q184 136 100 142 Q16 136 26 112Z";
      const mesh = "M38 112 C32 54 66 28 100 28 C134 28 168 54 162 112 Q100 100 38 112Z";
      const foam = "M62 108 C58 62 76 34 100 32 C124 34 142 62 138 108 Q100 100 62 108Z";
      shape = (
        <>
          {floorShadow}
          <path d={visor} fill={ref("visor")} stroke="rgba(0,0,0,.3)" />
          {visorStitches("M34 115 Q100 102 166 115 Q172 132 100 137 Q28 132 34 115Z", "M38 119 Q100 107 162 119")}
          <path d={mesh} fill={ref("mesh")} stroke="rgba(0,0,0,.3)" />
          {volume("cm", mesh)}
          <path d={foam} fill={ref("body")} stroke="rgba(0,0,0,.3)" />
          {volume("cf", foam)}
          <path d="M62 108 C58 62 76 34 100 32" fill="none" stroke={SEAM} strokeWidth="1.5" />
          <path d="M138 108 C142 62 124 34 100 32" fill="none" stroke={SEAM} strokeWidth="1.5" />
          <path d="M65 106 C61 64 78 38 100 35.5 C122 38 139 64 135 106" fill="none" stroke={STITCH} strokeWidth="1" strokeDasharray="3 2.4" />
          {button(100, 29, 4.5)}
          {logo(100, 74, 1, true)}
        </>
      );
      break;
    }
    case "dad-hat": {
      const visor = "M30 116 Q100 90 170 116 Q176 140 100 144 Q24 140 30 116Z";
      const crown = "M34 114 C30 72 62 46 100 46 C138 46 170 72 166 114 Q100 100 34 114Z";
      shape = (
        <>
          {floorShadow}
          <path d={visor} fill={ref("visor")} stroke="rgba(0,0,0,.3)" />
          {visorStitches("M38 118 Q100 98 162 118 Q166 136 100 140 Q34 136 38 118Z", "M42 122 Q100 104 158 122")}
          <path d={crown} fill={ref("body")} stroke="rgba(0,0,0,.3)" />
          {volume("cd", crown)}
          <path d="M100 46 L100 106" stroke={SEAM} strokeWidth="1.5" />
          <path d="M70 52 Q64 80 66 106M130 52 Q136 80 134 106" stroke={SEAM} strokeWidth="1.5" fill="none" />
          <path d="M103 50 L103 104M73 56 Q67 80 69 104M127 56 Q133 80 131 104" stroke={STITCH} strokeWidth=".9" fill="none" strokeDasharray="3 2.4" />
          {eyelet(86, 56)}
          {eyelet(114, 56)}
          {button(100, 46, 4)}
          {logo(100, 84, 0.9, true)}
          <rect x="152" y="98" width="18" height="9" rx="2" transform="rotate(14 161 102)" fill={shade(color, -0.35)} stroke="rgba(0,0,0,.3)" />
          <rect x="157" y="97" width="7" height="11" rx="1.5" transform="rotate(14 161 102)" fill="#d8b24a" stroke="#8a6d1c" strokeWidth=".8" />
        </>
      );
      break;
    }
    case "bucket": {
      const brim = "M14 108 Q100 78 186 108 Q196 134 100 142 Q4 134 14 108Z";
      const crown = "M56 50 C56 36 76 30 100 30 C124 30 144 36 144 50 L156 106 Q100 92 44 106Z";
      shape = (
        <>
          {floorShadow}
          <path d={brim} fill={ref("visor")} stroke="rgba(0,0,0,.3)" />
          <path d="M22 111 Q100 85 178 111 Q187 130 100 136 Q13 130 22 111Z" fill="none" stroke={STITCH} strokeWidth="1" strokeDasharray="3 2.4" />
          <path d="M32 114 Q100 92 168 114 Q175 127 100 131 Q25 127 32 114Z" fill="none" stroke="rgba(0,0,0,.25)" strokeWidth=".9" strokeDasharray="3 2.4" />
          <path d="M44 117 Q100 99 156 117" fill="none" stroke={STITCH} strokeWidth=".9" strokeDasharray="3 2.4" opacity=".7" />
          <path d={crown} fill={ref("body")} stroke="rgba(0,0,0,.3)" />
          {volume("cb", crown)}
          <path d="M48 98 Q100 84 152 98" stroke={SEAM} strokeWidth="2" fill="none" />
          <path d="M49 94.5 Q100 80.5 151 94.5" stroke={STITCH} strokeWidth="1" fill="none" strokeDasharray="3 2.4" />
          <path d="M74 33 Q70 70 66 98M126 33 Q130 70 134 98" stroke={SEAM} strokeWidth="1.2" fill="none" />
          {eyelet(72, 62)}
          {eyelet(128, 62)}
          {logo(100, 64, 0.95, true)}
        </>
      );
      break;
    }
    case "beanie": {
      const knit = "M42 108 C36 56 66 36 100 36 C134 36 164 56 158 108Z";
      const pomp = accent || light;
      shape = (
        <>
          {floorShadow}
          <circle cx="100" cy="30" r="15" fill={shade(pomp, -0.25)} />
          {[
            [90, 26], [100, 20], [110, 26], [95, 33], [106, 34], [100, 28], [88, 33], [113, 32], [100, 38],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="6.5" fill={shade(pomp, i % 2 ? 0.12 : -0.05)} opacity=".95" />
          ))}
          <ellipse cx="94" cy="23" rx="6" ry="3.5" fill="#fff" opacity=".3" />
          <path d={knit} fill={ref("body")} stroke="rgba(0,0,0,.3)" />
          {volume("cn", knit)}
          <g stroke={dark} strokeWidth="1.6" fill="none" opacity=".55">
            <path d="M54 104 C50 74 66 46 80 40" />
            <path d="M66 104 C62 74 74 48 88 38" />
            <path d="M78 104 C76 74 84 48 94 37" />
            <path d="M90 104 C89 74 93 50 97 36" />
            <path d="M100 104 L100 36" />
            <path d="M110 104 C111 74 107 50 103 36" />
            <path d="M122 104 C124 74 116 48 106 37" />
            <path d="M134 104 C138 74 126 48 112 38" />
            <path d="M146 104 C150 74 134 46 120 40" />
          </g>
          <g stroke={light} strokeWidth="1" fill="none" opacity=".35">
            <path d="M60 104 C56 74 70 47 84 39" />
            <path d="M84 104 C82 74 88 49 95.5 36.5" />
            <path d="M105 104 C106 74 105 50 101.5 36" />
            <path d="M128 104 C131 74 121 48 109 37.5" />
          </g>
          <rect x="34" y="102" width="132" height="36" rx="11" fill={accent ? shade(accent, 0) : dark} stroke="rgba(0,0,0,.3)" />
          <rect x="34" y="102" width="132" height="36" rx="11" fill={ref("under")} opacity=".5" />
          <rect x="34" y="102" width="132" height="10" rx="5" fill="#fff" opacity=".14" />
          <path d="M46 106 V134M58 106 V134M70 106 V134M82 106 V134M94 106 V134M106 106 V134M118 106 V134M130 106 V134M142 106 V134M154 106 V134" stroke="rgba(0,0,0,.35)" strokeWidth="2" />
          {/* etiqueta tejida */}
          <rect x="82" y="108" width="36" height="24" rx="4" fill={patchBg} stroke="rgba(0,0,0,.3)" />
          <rect x="85" y="111" width="30" height="18" rx="2.5" fill="none" stroke={patchRing} strokeWidth=".9" strokeDasharray="2.2 1.6" />
          <g transform="translate(100 121) scale(.62)">
            <path d="M-9 6 L-2.5 -5 L1 0 L4.5 -7 L10 6Z" fill={patchFg} />
            <path d="M4.5 -7 L2 -2.6 L4.5 -3.6 L7 -2.4Z" fill={patchBg} opacity=".9" />
          </g>
        </>
      );
      break;
    }
    case "snapback":
    default: {
      const visor = "M26 108 Q100 92 174 108 Q184 138 100 144 Q16 138 26 108Z";
      const crown = "M38 108 C32 54 66 26 100 26 C134 26 168 54 162 108 Q100 96 38 108Z";
      shape = (
        <>
          {floorShadow}
          <path d={visor} fill={ref("visor")} stroke="rgba(0,0,0,.3)" />
          {visorStitches("M34 112 Q100 97 166 112 Q173 134 100 139 Q27 134 34 112Z", "M38 116 Q100 102 162 116")}
          <path d={crown} fill={ref("body")} stroke="rgba(0,0,0,.3)" />
          {volume("cs", crown)}
          <path d="M100 26 L100 100M70 32 Q58 66 64 102M130 32 Q142 66 136 102" stroke={SEAM} strokeWidth="1.5" fill="none" />
          <path d="M103 30 L103 98M73 36 Q62 66 67 100M127 36 Q138 66 133 100" stroke={STITCH} strokeWidth=".9" fill="none" strokeDasharray="3 2.4" />
          {eyelet(84, 38)}
          {eyelet(116, 38)}
          {button(100, 25, 4.5)}
          {logo(100, 70, 1.05, true)}
          <rect x="82" y="118" width="36" height="6" rx="3" fill="#fff" opacity=".22" />
          <rect x="152" y="94" width="20" height="8" rx="2" transform="rotate(12 162 98)" fill={shade(color, -0.4)} stroke="rgba(0,0,0,.3)" />
          <circle cx="162" cy="98" r="2" fill="#d8b24a" />
        </>
      );
    }
  }

  return (
    <svg
      className={className}
      viewBox="0 0 200 160"
      role="img"
      aria-label={label || "Ilustración de gorra"}
      xmlns="http://www.w3.org/2000/svg"
    >
      {defs}
      {shape}
    </svg>
  );
}
