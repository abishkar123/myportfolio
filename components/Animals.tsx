// Flat-colour Australian animals. Each draws in a 120 x 120 box, feet on y=120.
const ink = "#1d1548";
const white = "#fffaf0";
const sun = "#ffc23d";

export function Penguin({ x = 0 }: { x?: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M36,116 H56 M64,116 H84" stroke={sun} strokeWidth="8" strokeLinecap="round" />
      <path d="M60,18 C90,18 96,56 94,82 C92,106 80,116 60,116 C40,116 28,106 26,82 C24,56 30,18 60,18 Z" fill="#2f5fb3" />
      <path d="M64,48 C84,50 86,72 84,88 C82,104 74,110 62,110 C48,110 42,100 42,84 C42,64 48,48 64,48 Z" fill={white} />
      <path d="M28,58 C14,72 12,88 16,98 C28,92 36,78 36,62 Z" fill="#234a91" />
      <circle cx="72" cy="36" r="6.5" fill={white} />
      <circle cx="73" cy="36" r="3.4" fill={ink} />
      <path d="M84,36 L104,43 L83,48 Z" fill={ink} />
    </g>
  );
}

export function Kangaroo({ fill = "#6b2a1c", belly = "#f0bd8c" }: { fill?: string; belly?: string }) {
  return (
    <g>
      <path d="M38,88 C22,104 10,112 -8,114" fill="none" stroke={fill} strokeWidth="11" strokeLinecap="round" />
      <path d="M70,36 C76,48 80,62 74,80 C70,98 56,106 42,102 C26,98 24,80 34,66 C44,54 54,48 58,34 Z" fill={fill} />
      <path d="M71,46 C78,58 78,72 71,84 C66,78 64,60 71,46 Z" fill={belly} />
      <path d="M42,78 C58,74 66,88 58,100 L50,112 H78 C84,112 84,120 78,120 H38 C32,120 32,114 36,108 Z" fill={fill} />
      <path d="M72,54 C82,58 86,64 86,72 M66,56 C76,62 78,70 78,76" fill="none" stroke={fill} strokeWidth="6" strokeLinecap="round" />
      <path d="M56,32 C56,20 66,14 76,17 C84,19 92,25 98,30 C100,35 96,39 90,39 C80,40 74,44 66,44 C60,44 56,40 56,32 Z" fill={fill} />
      <path d="M61,22 C52,14 50,4 54,-6 C64,0 69,8 69,18 Z M70,18 C66,8 68,-2 74,-8 C80,0 80,10 77,18 Z" fill={fill} />
      <path d="M62,16 C58,10 56,4 57,0 C62,4 65,10 65,15 Z" fill={belly} />
      <circle cx="78" cy="26" r="2.8" fill={belly} />
      <circle cx="96" cy="32" r="3" fill={ink} />
    </g>
  );
}

export function Koala() {
  const fur = "#a39dbd";
  return (
    <g>
      <path d="M88,-40 C84,20 92,70 86,120 H108 C106,70 110,20 104,-40 Z" fill="#e2c39a" />
      <path d="M98,2 C116,-4 122,-16 124,-28" fill="none" stroke="#e2c39a" strokeWidth="8" strokeLinecap="round" />
      <g fill="#1f8a6b">
        <path d="M122,-24 C108,-34 104,-48 108,-60 C120,-52 126,-38 122,-24 Z M124,-26 C132,-38 144,-42 154,-40 C148,-28 136,-22 124,-26 Z M92,-34 C76,-34 66,-42 62,-54 C76,-54 88,-48 92,-34 Z" />
      </g>
      <path d="M36,58 C22,74 22,104 44,112 C62,118 84,110 86,92 C88,74 78,58 66,54 Z" fill={fur} />
      <path d="M40,72 C34,86 38,102 50,106 C58,96 58,78 52,68 Z" fill={white} />
      <path d="M66,70 C78,66 90,64 104,70 M66,102 C80,106 92,104 104,96" fill="none" stroke="#8a83a8" strokeWidth="13" strokeLinecap="round" />
      <circle cx="16" cy="22" r="17" fill={fur} />
      <circle cx="84" cy="22" r="17" fill={fur} />
      <circle cx="16" cy="24" r="9" fill="#f3d3dc" />
      <circle cx="84" cy="24" r="9" fill="#f3d3dc" />
      <path d="M50,4 C78,4 86,22 84,40 C82,58 68,68 50,68 C32,68 18,58 16,40 C14,22 22,4 50,4 Z" fill={fur} />
      <ellipse cx="50" cy="42" rx="9" ry="14" fill={ink} />
      <circle cx="33" cy="33" r="4" fill={ink} />
      <circle cx="67" cy="33" r="4" fill={ink} />
    </g>
  );
}

export function Ibis() {
  return (
    <g>
      <path d="M50,84 L46,118 M64,84 L68,118 M38,118 H52 M60,118 H76" fill="none" stroke="#dc2b45" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M22,56 C8,58 0,68 -4,80 C10,82 24,78 32,70 Z" fill="#7d70b8" />
      <path d="M16,62 C24,40 56,36 74,48 C88,58 84,78 66,86 C44,94 18,84 16,62 Z" fill={white} />
      <path d="M22,62 C34,52 54,54 64,64 C54,76 34,78 22,62 Z" fill="#d9d0e6" />
      <path d="M72,56 C90,50 74,30 86,18" fill="none" stroke="#7d70b8" strokeWidth="10" strokeLinecap="round" />
      <circle cx="88" cy="16" r="9.5" fill="#7d70b8" />
      <path d="M94,14 C112,16 122,30 122,50" fill="none" stroke="#7d70b8" strokeWidth="5" strokeLinecap="round" />
      <circle cx="90" cy="14" r="2.4" fill={sun} />
    </g>
  );
}

export function Cockatoo() {
  return (
    <g>
      <path d="M34,84 L14,124 L34,122 L52,96 Z" fill="#e6dcef" />
      <path d="M52,24 C76,20 88,36 84,58 C82,84 66,106 46,108 C30,108 28,88 34,68 C38,52 38,34 52,24 Z" fill={white} />
      <path d="M40,58 C56,58 64,72 58,90 C50,100 38,102 32,96 C28,82 32,66 40,58 Z" fill="#e6dcef" />
      <path d="M58,26 C46,20 40,8 28,6 M64,22 C56,12 54,0 44,-8 M71,22 C68,10 70,0 64,-12" fill="none" stroke={sun} strokeWidth="8" strokeLinecap="round" />
      <path d="M82,32 C98,30 102,44 92,56 C90,48 86,46 82,46 Z" fill={ink} />
      <circle cx="73" cy="37" r="4" fill={ink} />
      <path d="M50,106 V120 M62,102 V120" stroke={ink} strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

/** Facing left, 170 wide. */
export function Wombat() {
  const fur = "#8a5a44";
  return (
    <g>
      <path d="M44,92 H64 V120 H40 Z M80,96 H100 V120 H78 Z M126,92 H150 V120 H128 Z" fill="#6d4433" />
      <path d="M30,68 C36,30 84,20 120,28 C156,36 168,64 162,88 C156,108 126,110 96,110 C60,110 32,104 30,68 Z" fill={fur} />
      <path d="M36,32 C36,18 48,14 56,22 L58,38 Z M66,26 C70,14 82,16 84,28 L78,40 Z" fill="#6d4433" />
      <path d="M4,72 C4,48 26,30 52,30 C78,30 90,48 88,68 C86,90 66,98 44,96 C20,96 4,90 4,72 Z" fill={fur} />
      <path d="M4,70 C4,58 14,54 24,56 C34,58 36,68 32,76 C26,84 6,86 4,70 Z" fill="#4b2c22" />
      <circle cx="42" cy="56" r="4.4" fill={ink} />
      <circle cx="43.4" cy="54.6" r="1.4" fill={white} />
      <path d="M20,86 C28,90 36,89 42,84" fill="none" stroke="#4b2c22" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

/** Humpback tail, waterline at y=120. */
export function WhaleTail({ fill = "#1d1548" }: { fill?: string }) {
  return (
    <path
      d="M46,120 C50,92 54,76 56,62 C40,58 16,50 -6,22 C20,18 46,22 60,42 C74,22 100,18 126,22 C104,50 80,58 64,62 C66,76 70,92 74,120 Z"
      fill={fill}
    />
  );
}
