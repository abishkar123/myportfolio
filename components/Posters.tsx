import { Kangaroo, Penguin, WhaleTail } from "./Animals";

// Travel-poster art for each project. All draw into a 400 x 420 box.

/** A lighthouse beam checking film frames as they pass. */
export function LighthousePoster() {
  return (
    <svg viewBox="0 0 400 420" className="block w-full" aria-hidden="true">
      <rect width="400" height="420" fill="#1d1548" />
      <path d="M112,118 L400,20 V232 Z" fill="#ffc23d" />
      <g transform="rotate(6 280 130)">
        <rect x="178" y="88" width="260" height="84" fill="#0b6c8a" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={190 + i * 76} y="104" width="64" height="52" fill={i === 1 ? "#dc2b45" : "#fffaf0"} />
        ))}
        {Array.from({ length: 13 }, (_, i) => (
          <g key={i} fill="#fffaf0">
            <rect x={184 + i * 19} y="92" width="9" height="7" />
            <rect x={184 + i * 19} y="161" width="9" height="7" />
          </g>
        ))}
      </g>
      <path d="M0,330 Q60,268 150,300 T260,360 V420 H0 Z" fill="#dc2b45" />
      <path d="M74,310 L88,140 H136 L150,310 Z" fill="#fffaf0" />
      <path d="M82,216 L85,178 H139 L142,216 Z M76,286 L79,250 H145 L148,286 Z" fill="#dc2b45" />
      <rect x="78" y="132" width="68" height="10" fill="#fffaf0" />
      <rect x="92" y="102" width="40" height="30" fill="#ffc23d" />
      <path d="M84,102 H140 L112,74 Z" fill="#dc2b45" />
      <g transform="translate(286 268) scale(.85)">
        <WhaleTail fill="#7650c9" />
      </g>
      <path d="M0,372 Q50,356 100,372 T200,372 T300,372 T400,372 V420 H0 Z" fill="#0b6c8a" />
    </svg>
  );
}

/** A resume folded into a boat, sailing somewhere better. */
export function PaperBoatPoster() {
  return (
    <svg viewBox="0 0 400 420" className="block w-full" aria-hidden="true">
      <rect width="400" height="420" fill="#f79fb4" />
      <circle cx="290" cy="130" r="74" fill="#dc2b45" />
      <path d="M0,290 L70,236 L130,274 L214,214 L300,276 L400,226 V420 H0 Z" fill="#7650c9" />
      <path d="M0,306 H400 V420 H0 Z" fill="#0b6c8a" />
      <path d="M200,110 L292,300 H108 Z" fill="#fffaf0" />
      <path d="M200,110 L292,300 H200 Z" fill="#e9dcc6" />
      <g stroke="#1d1548" strokeWidth="5" strokeLinecap="round">
        <path d="M184,190 H192 M172,212 H191 M161,234 H189 M150,256 H190" />
      </g>
      <g transform="translate(264 206) scale(.72)">
        <Penguin />
      </g>
      <path d="M44,272 L200,300 L356,272 L298,356 H102 Z" fill="#fffaf0" />
      <path d="M200,300 L356,272 L298,356 H200 Z" fill="#e9dcc6" />
      <path d="M0,348 Q33,332 66,348 T132,348 T198,348 T264,348 T330,348 T400,348 V420 H0 Z" fill="#1d1548" />
      <path d="M0,384 Q33,370 66,384 T132,384 T198,384 T264,384 T330,384 T400,384 V420 H0 Z" fill="#0b6c8a" />
    </svg>
  );
}

/** A sunset whose reflection reads as lines of text. */
export function TextSunsetPoster() {
  const rows = [
    [150, 100], [118, 72, 78], [100, 130, 56], [128, 60, 70], [112, 96, 62], [140, 86],
  ];
  return (
    <svg viewBox="0 0 400 420" className="block w-full" aria-hidden="true">
      <rect width="400" height="420" fill="#ffc23d" />
      <circle cx="200" cy="218" r="176" fill="#ffd977" />
      <circle cx="200" cy="218" r="116" fill="#dc2b45" />
      <path d="M0,218 V176 Q50,150 96,190 L130,218 Z M400,218 V160 Q340,146 306,218 Z" fill="#1d1548" />
      <g transform="translate(22 92) scale(.72)">
        <Kangaroo fill="#1d1548" belly="#1d1548" />
      </g>
      <rect y="218" width="400" height="202" fill="#0b6c8a" />
      {rows.map((row, r) => {
        const total = row.reduce((a, b) => a + b, 0) + (row.length - 1) * 12;
        return row.map((w, i) => {
          const x = 200 - total / 2 + row.slice(0, i).reduce((a, b) => a + b + 12, 0);
          return (
            <rect key={`${r}-${i}`} x={x} y={238 + r * 29} width={w} height="13" rx="6.5" fill={r % 3 === 0 ? "#ffc23d" : "#fffaf0"} />
          );
        });
      })}
    </svg>
  );
}
