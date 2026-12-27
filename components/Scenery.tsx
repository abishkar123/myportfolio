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

/** Limestone stacks. 1440 wide, sits on y=0. */
export function TwelveApostles({ fill, shade }: { fill: string; shade: string }) {
  const stacks = [
    [60, 150, 70], [170, 250, 96], [318, 180, 60], [470, 120, 56], [620, 200, 84],
    [850, 330, 120], [1016, 210, 74], [1130, 390, 132], [1310, 250, 84],
  ];
  return (
    <g>
      {stacks.map(([x, h, w]) => (
        <g key={x}>
          <path
            d={`M${x - 12},0 L${x + 6},${-h * 0.45} L${x - 4},${-h * 0.7} L${x + 10},${-h} L${x + w * 0.55},${-h - 14} L${x + w - 6},${-h + 6} L${x + w + 4},${-h * 0.62} L${x + w - 8},${-h * 0.36} L${x + w + 14},0 Z`}
            fill={fill}
          />
          <path
            d={`M${x + w * 0.55},${-h - 14} L${x + w - 6},${-h + 6} L${x + w + 4},${-h * 0.62} L${x + w - 8},${-h * 0.36} L${x + w + 14},0 H${x + w * 0.5} L${x + w * 0.64},${-h * 0.4} L${x + w * 0.48},${-h * 0.7} Z`}
            fill={shade}
            opacity="0.24"
          />
          <path d={`M${x + 4},${-h * 0.8} H${x + w} M${x},${-h * 0.55} H${x + w}`} stroke={shade} strokeWidth="5" opacity="0.2" />
        </g>
      ))}
    </g>
  );
}

/** Uluru seen from a distance. 1180 wide, sits on y=0. */
export function Uluru({ fill, shade }: { fill: string; shade: string }) {
  return (
    <g>
      <path
        d="M0,0 C20,-60 60,-150 120,-196 C170,-232 250,-226 330,-240 C470,-262 640,-262 780,-244 C900,-230 990,-214 1050,-150 C1100,-98 1140,-40 1180,0 Z"
        fill={fill}
      />
      <g fill="none" stroke={shade} strokeWidth="9" strokeLinecap="round" opacity="0.45">
        <path d="M190,-196 C176,-140 170,-90 176,-34 M300,-212 C280,-150 282,-96 270,-46 M450,-226 C436,-170 440,-110 424,-60 M600,-230 C594,-170 604,-120 594,-40 M740,-220 C742,-160 756,-110 752,-52 M880,-200 C892,-150 904,-100 906,-40 M990,-160 C1006,-120 1020,-80 1030,-36" />
      </g>
    </g>
  );
}

/** Three Sisters and the escarpment. 1280 wide, sits on y=0. */
export function ThreeSisters({ fill, shade }: { fill: string; shade: string }) {
  return (
    <g>
      <path
        d="M0,0 L30,-150 L90,-230 L240,-250 L330,-242 L380,-190 L436,-170 L470,-190 L484,-330 L506,-372 L534,-364 L548,-300 L556,-196 L578,-190 L590,-320 L612,-352 L640,-340 L652,-270 L660,-180 L682,-172 L696,-270 L720,-300 L744,-284 L756,-200 L776,-130 L880,-110 L960,-150 L1010,-290 L1090,-316 L1230,-306 L1280,0 Z"
        fill={fill}
      />
      <g stroke={shade} strokeWidth="6" opacity="0.4" fill="none">
        <path d="M488,-290 H546 M484,-240 H552 M592,-280 H650 M588,-232 H656 M698,-240 H752 M40,-180 H330 M24,-120 H380 M1000,-250 H1236 M984,-200 H1246" />
      </g>
      <path
        d="M0,0 Q40,-70 90,-44 Q130,-104 190,-62 Q240,-120 300,-66 Q350,-110 400,-60 Q470,-120 540,-70 Q600,-122 670,-66 Q740,-112 800,-56 Q860,-110 930,-62 Q1000,-120 1070,-66 Q1140,-110 1200,-54 Q1250,-70 1280,0 Z"
        fill={shade}
      />
    </g>
  );
}
