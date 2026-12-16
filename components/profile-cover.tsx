// Layered hills on the sample profile. The cover stays separate from exports.
const palettes = [
  ["#ffd7c2", "#ff926d", "#b079d7", "#7754c3", "#443780"],
  ["#c0e6ff", "#ffcf4a", "#79bee3", "#5080cf", "#27377b"],
  ["#b8e8e2", "#fff09b", "#58b7a8", "#218386", "#135461"],
  ["#d7ccff", "#fff7db", "#a08cf0", "#6956d1", "#302660"],
  ["#ffced7", "#fff5b7", "#ed86aa", "#b94c86", "#6e3772"],
  ["#ffdfad", "#ff9753", "#d28574", "#aa535e", "#512f4a"],
];
export default function ProfileCover({ index }: { index: number }) {
  const [sky, sun, far, mid, near] = palettes[index % palettes.length];
  return (
    <svg
      viewBox="0 0 400 128"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="400" height="128" fill={sky} />
      <circle cx="319" cy="53" r="30" fill={sun} />
      <path
        fill="#fff"
        opacity=".74"
        d="M-5 37h108c-3-7-12-10-19-8-7-22-42-24-50-2-8-6-24-2-25 6H-5ZM265 54h94c-3-5-17-6-23-5-4-9-22-14-31-4-8-5-17-1-23 4Z"
      />
      <path
        fill={far}
        d="M-5 69q28-22 67-4C121 92 136 35 183 45c34 8 52 50 95 33 37-15 65-14 82-21q18-7 45-25v98H-5Z"
      />
      <path
        fill={mid}
        d="M-4 49C26 57 72 100 134 86s67-10 118 6c44 13 97-45 154-27v66H-4Z"
      />
      <path
        fill={near}
        d="M-2 82q28 10 43 9c29 0 67 6 106 28l100 2q45-27 88-27c26 1 58-12 68-19v56H-2Z"
      />
      <g fill={near}>
        {[
          [9, 84, 35],
          [24, 92, 22],
          [39, 94, 27],
          [70, 98, 16],
          [334, 98, 18],
          [355, 97, 30],
          [370, 94, 23],
          [390, 85, 36],
        ].map(([x, y, h]) => (
          <path
            key={x}
            transform={`translate(${x} ${y}) scale(${h / 30})`}
            d="M0-30l-6 14h3l-6 10h7V3h4v-9h7L4-16h2Z"
          />
        ))}
      </g>
      <path
        stroke={near}
        fill="none"
        strokeWidth="1.8"
        strokeLinecap="round"
        d="M227 26q7 0 10 6 2-5 9-7m6 13q5 0 7 4 1-5 7-6M105 52q5-1 8 3 1-4 6-5"
      />
    </svg>
  );
}
