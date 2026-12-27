// Flat-colour Sydney scenery. Colours come from CSS variables so the same
// drawings can be lit for morning, dusk or night by their container.

/** Double-deck Sydney train, facing right. Draws into a 640 x 80 box. */
export function Train(props: React.SVGProps<SVGSVGElement>) {
  const cars = [0, 212, 424];
  return (
    <svg viewBox="0 0 640 80" aria-hidden="true" {...props}>
      <rect x="0" y="70" width="600" height="6" fill="#1d1548" />
      {cars.map((x, i) => (
        <g key={x}>
          <path
            d={i === 2 ? `M${x},4 H${x + 168} Q${x + 206},10 ${x + 214},68 H${x} Z` : `M${x},4 H${x + 206} V68 H${x} Z`}
            fill="#fffaf0"
          />
          {i === 2 && <path d="M588,4 Q630,10 638,68 H588 Z" fill="#ffc23d" />}
          {i === 2 && <path d="M600,14 Q618,18 624,36 H600 Z" fill="#1d1548" />}
          <rect x={x} y="60" width={i === 2 ? 212 : 206} height="8" fill="#dc2b45" />
          {[0, 1, 2, 3].map((w) => (
            <g key={w} fill="var(--train-window, #1d1548)">
              <rect x={x + 44 + w * 29} y="12" width="23" height="15" rx="2" />
              <rect x={x + 44 + w * 29} y="37" width="23" height="15" rx="2" />
            </g>
          ))}
          <rect x={x + 12} y="16" width="20" height="44" rx="2" fill="#0b6c8a" />
          <circle cx={x + 40} cy="73" r="7" fill="#1d1548" />
          <circle cx={x + 62} cy="73" r="7" fill="#1d1548" />
          <circle cx={x + 150} cy="73" r="7" fill="#1d1548" />
          <circle cx={x + 172} cy="73" r="7" fill="#1d1548" />
        </g>
      ))}
    </svg>
  );
}

/** Harbour Bridge. 960 wide, deck at y=0, arch rises to about y=-230. */
export function Bridge({ fill, pylon }: { fill: string; pylon: string }) {
  const outer = (t: number) => 60 - 1160 * t * (1 - t);
  const inner = (t: number) => 60 - 980 * t * (1 - t);
  const steps = Array.from({ length: 17 }, (_, i) => i / 16);
  const px = (t: number) => 90 + t * 780;
  const curve = (f: (t: number) => number) =>
    steps.map((t, i) => `${i ? "L" : "M"}${px(t)},${f(t).toFixed(1)}`).join(" ");
  return (
    <g>
      <g fill="none" stroke={fill}>
        <path d={curve(outer)} strokeWidth="13" strokeLinejoin="round" />
        <path d={curve(inner)} strokeWidth="9" strokeLinejoin="round" />
        {steps.map((t, i) => (
          <g key={t} strokeWidth="4">
            <path d={`M${px(t)},${outer(t).toFixed(1)} V${Math.max(inner(t), 0).toFixed(1)}`} />
            {i < 16 && (
              <path d={`M${px(t)},${outer(t).toFixed(1)} L${px(steps[i + 1])},${inner(steps[i + 1]).toFixed(1)}`} />
            )}
          </g>
        ))}
      </g>
      {[30, 850].map((x) => (
        <g key={x} fill={pylon}>
          <path d={`M${x},110 L${x + 6},-96 H${x + 34} L${x + 38},110 Z`} />
          <path d={`M${x + 44},110 L${x + 48},-96 H${x + 76} L${x + 82},110 Z`} />
        </g>
      ))}
    </g>
  );
}

/** Opera House. 400 wide, sits on y=0. */
export function OperaHouse({ sail, shade, base }: { sail: string; shade: string; base: string }) {
  const shells = [
    { x: 40, w: 92, h: 78 },
    { x: 104, w: 124, h: 122 },
    { x: 186, w: 134, h: 158 },
  ];
  return (
    <g>
      {shells.map(({ x, w, h }) => (
        <g key={x}>
          <path d={`M${x},-34 C${x + 4},${-h * 0.75} ${x + w * 0.45},${-h} ${x + w},${-h - 22} C${x + w * 0.86},${-h * 0.6} ${x + w * 0.84},-60 ${x + w * 0.9},-34 Z`} fill={sail} />
          <path d={`M${x + w},${-h - 22} C${x + w * 0.86},${-h * 0.6} ${x + w * 0.84},-60 ${x + w * 0.9},-34 H${x + w * 0.5} C${x + w * 0.52},${-h * 0.5} ${x + w * 0.7},${-h * 0.85} ${x + w},${-h - 22} Z`} fill={shade} />
        </g>
      ))}
      <path d="M372,-34 C368,-66 344,-92 300,-104 C312,-76 314,-54 310,-34 Z" fill={sail} />
      <path d="M0,-34 H396 L410,0 H-14 Z" fill={base} />
    </g>
  );
}

const towers = [
  [0, 210, 70], [78, 290, 58], [144, 170, 84], [236, 330, 62], [306, 240, 76],
  [390, 380, 54], [452, 270, 88], [660, 300, 66], [734, 210, 90], [832, 350, 60],
  [900, 250, 74], [982, 180, 96],
];

/** City skyline with Sydney Tower. About 1080 wide, sits on y=0. */
export function Skyline({ fill, tower, lights }: { fill: string; tower?: string; lights: string }) {
  return (
    <g>
      {towers.map(([x, h, w], i) => (
        <g key={x}>
          <rect x={x} y={-h} width={w} height={h} fill={fill} />
          {i % 3 === 0 && <rect x={x + w / 2 - 2} y={-h - 34} width="4" height="34" fill={fill} />}
          <g fill="#ffc23d" style={{ opacity: lights }}>
            {Array.from({ length: Math.floor(h / 26) - 1 }, (_, r) =>
              Array.from({ length: Math.floor(w / 18) }, (_, c) =>
                (r * 7 + c * 5 + i * 3) % 4 < 2 ? (
                  <rect key={`${r}-${c}`} x={x + 9 + c * 17} y={-h + 16 + r * 26} width="8" height="12" />
                ) : null
              )
            )}
          </g>
        </g>
      ))}
      {tower && <g fill={tower}>
        <rect x="593" y="-430" width="12" height="430" />
        <path d="M566,-466 H632 L622,-428 H576 Z" />
        <rect x="574" y="-486" width="50" height="16" />
        <rect x="597" y="-560" width="4" height="76" />
      </g>}
    </g>
  );
}
