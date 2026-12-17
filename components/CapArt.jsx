import { useId } from "react";

function shade(hex, amount) {
  const n = parseInt(hex.replace("#", ""), 16);
  const f = (v) => Math.max(0, Math.min(255, Math.round(v + (amount >= 0 ? (255 - v) * amount : v * amount))));
  const r = f((n >> 16) & 255);
  const g = f((n >> 8) & 255);
  const b = f(n & 255);
  return `rgb(${r}, ${g}, ${b})`;
}

export default function CapArt({ category = "snapback", color = "#1c1c1e", label, className }) {
  const uid = useId().replace(/:/g, "");
  const dark = shade(color, -0.25);
  const darker = shade(color, -0.4);
  const light = shade(color, 0.2);
  const stroke = "rgba(0,0,0,.18)";

  let shape;
  switch (category) {
    case "trucker":
      shape = (
        <>
          <defs>
            <pattern id={`mesh-${uid}`} width="6" height="6" patternUnits="userSpaceOnUse">
              <rect width="6" height="6" fill={shade(color, 0.35)} />
              <circle cx="3" cy="3" r="1.3" fill={darker} opacity=".7" />
            </pattern>
          </defs>
          <path d="M26 112 Q100 98 174 112 Q184 136 100 142 Q16 136 26 112Z" fill={dark} stroke={stroke} />
          <path d="M38 112 C32 54 66 28 100 28 C134 28 168 54 162 112 Q100 100 38 112Z" fill={`url(#mesh-${uid})`} stroke={stroke} />
          <path d="M62 108 C58 62 76 34 100 32 C124 34 142 62 138 108 Q100 100 62 108Z" fill={color} stroke={stroke} />
          <circle cx="100" cy="28" r="4" fill={dark} />
          <rect x="84" y="62" width="32" height="20" rx="4" fill={light} opacity=".55" />
        </>
      );
      break;
    case "dad-hat":
      shape = (
        <>
          <path d="M30 116 Q100 90 170 116 Q176 140 100 144 Q24 140 30 116Z" fill={dark} stroke={stroke} />
          <path d="M34 114 C30 72 62 46 100 46 C138 46 170 72 166 114 Q100 100 34 114Z" fill={color} stroke={stroke} />
          <path d="M100 46 L100 106" stroke={stroke} strokeWidth="1.5" />
          <path d="M70 52 Q64 80 66 106M130 52 Q136 80 134 106" stroke={stroke} strokeWidth="1.5" fill="none" />
          <circle cx="100" cy="46" r="3.5" fill={dark} />
          <rect x="88" y="124" width="24" height="5" rx="2" fill={light} opacity=".6" />
        </>
      );
      break;
    case "bucket":
      shape = (
        <>
          <path d="M14 108 Q100 78 186 108 Q196 134 100 142 Q4 134 14 108Z" fill={dark} stroke={stroke} />
          <path d="M56 50 C56 36 76 30 100 30 C124 30 144 36 144 50 L156 106 Q100 92 44 106Z" fill={color} stroke={stroke} />
          <path d="M50 92 Q100 78 150 92" stroke={stroke} strokeWidth="2" fill="none" strokeDasharray="4 3" />
          <path d="M46 116 Q100 104 154 116" stroke={light} strokeWidth="1.5" fill="none" strokeDasharray="4 3" opacity=".7" />
          <circle cx="76" cy="66" r="2.5" fill={darker} />
          <circle cx="124" cy="66" r="2.5" fill={darker} />
        </>
      );
      break;
    case "beanie":
      shape = (
        <>
          <circle cx="100" cy="30" r="14" fill={light} stroke={stroke} />
          <path d="M42 108 C36 56 66 36 100 36 C134 36 164 56 158 108Z" fill={color} stroke={stroke} />
          <path d="M60 100 C58 70 72 48 80 42M80 104 C78 70 88 48 92 38M100 104 L100 38M120 104 C122 70 112 48 108 38M140 104 C142 70 128 48 120 42" stroke={dark} strokeWidth="2" fill="none" opacity=".6" />
          <rect x="34" y="104" width="132" height="34" rx="10" fill={dark} stroke={stroke} />
          <path d="M48 108 V134M64 108 V134M80 108 V134M96 108 V134M112 108 V134M128 108 V134M144 108 V134M158 108 V134" stroke={darker} strokeWidth="2" opacity=".5" />
        </>
      );
      break;
    case "snapback":
    default:
      shape = (
        <>
          <path d="M26 108 Q100 92 174 108 Q184 138 100 144 Q16 138 26 108Z" fill={dark} stroke={stroke} />
          <path d="M38 108 C32 54 66 26 100 26 C134 26 168 54 162 108 Q100 96 38 108Z" fill={color} stroke={stroke} />
          <path d="M100 26 L100 100M70 32 Q58 66 64 102M130 32 Q142 66 136 102" stroke={stroke} strokeWidth="1.5" fill="none" />
          <circle cx="100" cy="25" r="4" fill={dark} />
          <rect x="82" y="116" width="36" height="6" rx="3" fill={light} opacity=".55" />
        </>
      );
  }

  return (
    <svg
      className={className}
      viewBox="0 0 200 160"
      role="img"
      aria-label={label || "Ilustración de gorra"}
      xmlns="http://www.w3.org/2000/svg"
    >
      {shape}
    </svg>
  );
}
