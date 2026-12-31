/** Nhánh hoa trang trí hai bên lề, chỉ hiện khi màn hình đủ rộng. */

type Point = [number, number];

const PETAL =
  "M0 0C-15-10-36-38-31-64C-28-80-12-88-3-81C0-79 2-79 5-82C16-88 29-78 31-62C35-37 14-10 0 0Z";
const LEAF = "M0 0C15-17 21-52 0-94C-19-54-15-18 0 0Z";

/** Hình gốc dùng chung, chỉ cần đặt một lần trong trang. */
export function FloralDefs() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <defs>
        <radialGradient
          id="petal-wine"
          gradientUnits="userSpaceOnUse"
          cx="0"
          cy="0"
          r="88"
        >
          <stop offset="0" stopColor="#3a0916" />
          <stop offset="0.55" stopColor="#7a1832" />
          <stop offset="1" stopColor="#a63a55" />
        </radialGradient>
        <radialGradient
          id="petal-blush"
          gradientUnits="userSpaceOnUse"
          cx="0"
          cy="0"
          r="88"
        >
          <stop offset="0" stopColor="#c9858a" />
          <stop offset="0.5" stopColor="#ecc9c3" />
          <stop offset="1" stopColor="#f9e9e2" />
        </radialGradient>
        <linearGradient id="leaf-gold" x1="0" y1="1" x2="0.4" y2="0">
          <stop offset="0" stopColor="#a67c40" />
          <stop offset="1" stopColor="#e3c791" />
        </linearGradient>
        {(["wine", "blush"] as const).map((tone) => {
          const edge = tone === "wine" ? "#d9909c" : "#c98f8c";
          return (
            <symbol
              key={tone}
              id={`flower-${tone}`}
              viewBox="-90 -90 180 180"
              overflow="visible"
            >
              {[
                { scale: 1, turn: 0, count: 6 },
                { scale: 0.76, turn: 30, count: 6 },
                { scale: 0.5, turn: 8, count: 5 },
              ].map((ring) =>
                Array.from({ length: ring.count }, (_, index) => (
                  <g
                    key={`${ring.scale}-${index}`}
                    transform={`rotate(${ring.turn + (index * 360) / ring.count}) scale(${ring.scale})`}
                  >
                    <path
                      d={PETAL}
                      fill={`url(#petal-${tone})`}
                      stroke={edge}
                      strokeWidth="1"
                      strokeOpacity="0.7"
                    />
                    <path
                      d="M0-14C-3-34-8-50-12-64M0-14C1-36 0-52 1-70M0-14C4-34 9-48 14-62"
                      fill="none"
                      stroke={edge}
                      strokeWidth="0.8"
                      strokeOpacity="0.45"
                    />
                  </g>
                )),
              )}
              {Array.from({ length: 12 }, (_, index) => (
                <g key={index} transform={`rotate(${index * 30 + 6})`}>
                  <path d="M0 0V-17" stroke="#e7cfa3" strokeWidth="1.1" />
                  <circle
                    cy={index % 2 ? -19 : -15}
                    r="2.4"
                    fill="#e7cfa3"
                    stroke="#a67c40"
                    strokeWidth="0.6"
                  />
                </g>
              ))}
              <circle r="5" fill="#c9a063" />
            </symbol>
          );
        })}
        <symbol id="leaf" viewBox="-24 -96 48 96" overflow="visible">
          <path d={LEAF} fill="url(#leaf-gold)" />
          <path
            d="M0 0C2-30 2-60 0-88M1-24L10-38M1-24L-9-36M2-44L11-58M2-44L-9-57"
            fill="none"
            stroke="#8d6530"
            strokeWidth="0.9"
            strokeOpacity="0.6"
          />
        </symbol>
      </defs>
    </svg>
  );
}

function bezier([a, b, c, d]: Point[], t: number) {
  const u = 1 - t;
  const at = (i: 0 | 1) =>
    u ** 3 * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t ** 3 * d[i];
  const slope = (i: 0 | 1) =>
    3 * u * u * (b[i] - a[i]) +
    6 * u * t * (c[i] - b[i]) +
    3 * t * t * (d[i] - c[i]);
  return {
    x: at(0),
    y: at(1),
    angle: (Math.atan2(slope(1), slope(0)) * 180) / Math.PI + 90,
  };
}

// Mỗi cành đi từ mép màn hình (x = 0) vào trong.
const stems: { points: Point[]; leaves: number; size: number }[] = [
  {
    points: [
      [-50, 700],
      [90, 520],
      [10, 260],
      [205, 70],
    ],
    leaves: 9,
    size: 1,
  },
  {
    points: [
      [38, 470],
      [110, 430],
      [180, 400],
      [262, 300],
    ],
    leaves: 6,
    size: 0.74,
  },
  {
    points: [
      [20, 560],
      [80, 590],
      [150, 610],
      [205, 700],
    ],
    leaves: 6,
    size: 0.7,
  },
  {
    points: [
      [62, 300],
      [40, 220],
      [30, 150],
      [60, 60],
    ],
    leaves: 5,
    size: 0.66,
  },
];

const round = (value: number) => Math.round(value * 10) / 10;

function Sprig({ swap = false }: { swap?: boolean }) {
  const main = swap ? "blush" : "wine";
  const second = swap ? "wine" : "blush";
  const flowers: [number, number, number, string][] = [
    [66, 400, 176, main],
    [118, 520, 122, second],
    [96, 258, 104, second],
    [212, 62, 62, main],
    [264, 294, 54, main],
    [208, 704, 48, second],
  ];

  return (
    <svg viewBox="0 0 300 760" className="floral-sway block h-auto w-full overflow-visible">
      {stems.map(({ points, leaves, size }, stem) => (
        <g key={stem}>
          <path
            d={`M${points[0]}C${points.slice(1).join(" ")}`}
            fill="none"
            stroke="#a67c40"
            strokeWidth={2.2 * size}
            strokeLinecap="round"
          />
          {Array.from({ length: leaves }, (_, index) => {
            const { x, y, angle } = bezier(
              points,
              0.14 + (index * 0.8) / leaves,
            );
            const side = index % 2 ? 1 : -1;
            const scale = size * (1 - index * 0.045);
            return (
              <use
                key={index}
                href="#leaf"
                x="-24"
                y="-96"
                width="48"
                height="96"
                transform={`translate(${round(x)} ${round(y)}) rotate(${round(angle + side * 52)}) scale(${round(scale * 10) / 10})`}
              />
            );
          })}
        </g>
      ))}
      {flowers.map(([x, y, size, tone], index) => (
        <use
          key={index}
          href={`#flower-${tone}`}
          x={-size / 2}
          y={-size / 2}
          width={size}
          height={size}
          transform={`translate(${x} ${y}) rotate(${index * 23})`}
        />
      ))}
    </svg>
  );
}

const petals = [
  { left: "22%", delay: 0, time: 19 },
  { left: "58%", delay: -7, time: 23 },
  { left: "78%", delay: -13, time: 27 },
  { left: "40%", delay: -18, time: 21 },
];

/** `rows` là vị trí dọc của từng nhánh hoa, tính theo chiều cao của phần chứa. */
export function FloralSides({ rows }: { rows: string[] }) {
  return (
    <div aria-hidden className="floral-sides">
      {(["left", "right"] as const).map((side) => (
        <div key={side} className={`floral-side floral-${side}`}>
          {rows.map((top, index) => (
            <div key={top} className="absolute left-0 w-full" style={{ top }}>
              <Sprig swap={(index + (side === "right" ? 1 : 0)) % 2 === 1} />
            </div>
          ))}
          {petals.map((petal, index) => (
            <svg
              key={petal.left}
              viewBox="-36 -90 72 92"
              className="falling-petal"
              style={{
                left: petal.left,
                animationDelay: `${petal.delay - (side === "right" ? 5 : 0)}s`,
                animationDuration: `${petal.time}s`,
              }}
            >
              <path
                d={PETAL}
                fill={`url(#petal-${index % 2 ? "wine" : "blush"})`}
              />
            </svg>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Vài cánh hoa rơi trong phần đầu trang. */
export function HeroPetals() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 opacity-50">
      {["12%", "31%", "67%", "88%"].map((left, index) => (
        <svg
          key={left}
          viewBox="-36 -90 72 92"
          className="falling-petal"
          style={{
            left,
            animationDelay: `${-5 * index}s`,
            animationDuration: `${17 + index * 3}s`,
          }}
        >
          <path d={PETAL} fill="url(#petal-blush)" />
        </svg>
      ))}
    </div>
  );
}
