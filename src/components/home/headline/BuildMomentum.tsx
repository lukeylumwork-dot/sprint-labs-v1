import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BOX, BUILD, MOMENTUM } from "./shapes";

export const FPS = 60;
export const DURATION = 98;

const CREAM = "#f0ece4";
const ORANGE = "#ff5e00";
const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* The beats, in frames at 60 per second. */
const FALL = 8; // one block's drop
const POLISH = 8; // blocks become finished letters
const SWOOP_START = 31;
const STOP = 46; // "momentum." stops dead here

/* 1. BUILD is stacked from blocks, bottom row first. */
const LETTERS = BUILD.map(({ path, blocks }, l) => {
  const left = Math.min(...blocks.map((b) => b[0]));
  const placed = blocks.map(([x, y, w, h], i) => {
    const row = Math.round((1490 - y - h) / 298);
    const column = (x - left) / 400;
    const wobble = ((l * 7 + i * 5) % 4) * 0.4;
    return {
      x,
      y,
      w,
      h,
      start: 1 + l * 2.1 + row * 2.4 + column * 0.9 + wobble,
      tone: (i * 3 + l) % 4,
    };
  });
  return { path, placed, polishAt: Math.max(...placed.map((b) => b.start)) + FALL + 1 };
});

function BuildLetter({ letter, id }: { letter: (typeof LETTERS)[number]; id: string }) {
  const frame = useCurrentFrame();
  const { path, placed, polishAt } = letter;
  const polish = interpolate(frame, [polishAt, polishAt + POLISH], [0, 1], {
    ...CLAMP,
    easing: Easing.bezier(0.3, 0, 0.2, 1),
  });
  if (polish === 1) return <path d={path} fill={CREAM} />;
  return (
    <>
      {/* Shrinking this outline shaves the square corners down to the real letter. */}
      <mask id={id} maskUnits="userSpaceOnUse" x={-600} y={-600} width={BOX.width} height={2700}>
        <path d={path} fill="#fff" stroke="#fff" strokeWidth={700 * (1 - polish)} />
      </mask>
      <g mask={polish > 0 ? `url(#${id})` : undefined}>
        {placed.map((b) => {
          const t = frame - b.start;
          if (t < 0) return null;
          const drop = interpolate(t, [0, FALL], [-1900, 0], {
            ...CLAMP,
            easing: Easing.in(Easing.quad),
          });
          const squash = interpolate(t, [FALL, FALL + 1, FALL + 5], [1, 0.82, 1], CLAMP);
          const seam = interpolate(polish, [0, 0.6], [15, -1], CLAMP);
          const shade = interpolate(polish, [0, 0.8], [1 - b.tone * 0.085, 1], CLAMP);
          const h = (b.h - seam * 2) * squash;
          return (
            <rect
              key={`${b.x},${b.y}`}
              x={b.x + seam}
              y={b.y + b.h - seam - h + drop}
              width={b.w - seam * 2}
              height={h}
              fill={CREAM}
              opacity={interpolate(t, [0, 3], [0, 1], CLAMP) * shade}
            />
          );
        })}
      </g>
      <path d={path} fill={CREAM} opacity={interpolate(polish, [0.55, 1], [0, 1], CLAMP)} />
    </>
  );
}

/* 2. "momentum." swoops in from the left, leaning into it. */
const swoop = (frame: number) => {
  const p = interpolate(frame, [SWOOP_START, STOP], [0, 1], {
    ...CLAMP,
    easing: Easing.bezier(0.2, 0.62, 0.35, 1),
  });
  const x = -19500 * (1 - p);
  const y = 1000 * (1 - p) ** 0.8;
  const lean = interpolate(frame, [STOP - 7, STOP, STOP + 5, STOP + 13], [-17, -11, 3.5, 0], {
    ...CLAMP,
    easing: Easing.inOut(Easing.quad),
  });
  return `translate(${x} ${y}) rotate(${-3.5 * (1 - p)}) translate(0 3292) skewX(${lean}) translate(0 -3292)`;
};

/* 3. The bars catch up and fold into the first stem of the m, nearest and heaviest first. */
const X_HEIGHT = { y: 3292 - 1118, height: 1118 };
const BARS = [
  { gap: 92, width: 276, hit: STOP + 5, push: 1 },
  { gap: 522, width: 174, hit: STOP + 7.5, push: 0.6 },
  { gap: 880, width: 98, hit: STOP + 10, push: 0.36 },
  { gap: 1198, width: 45, hit: STOP + 12.5, push: 0.2 },
];

function Bars() {
  const frame = useCurrentFrame();
  return BARS.map((b, i) => {
    const stretch = interpolate(frame, [STOP - 8, STOP], [2.6, 1], {
      ...CLAMP,
      easing: Easing.out(Easing.quad),
    });
    const merge = interpolate(frame, [b.hit - 6, b.hit], [0, 1], {
      ...CLAMP,
      easing: Easing.in(Easing.cubic),
    });
    if (merge === 1) return null;
    const rest = -(b.gap * stretch + b.width);
    return (
      <rect key={i} x={rest + (60 - rest) * merge} width={b.width} {...X_HEIGHT} fill={ORANGE} />
    );
  });
}

/* The stem bulges as it swallows each bar, then draws back in. */
function Stem() {
  const frame = useCurrentFrame();
  const bulge = Math.max(
    0,
    ...BARS.map((b) => (frame < b.hit ? 0 : 230 * b.push * Math.exp(-(frame - b.hit) / 3))),
  );
  if (bulge < 1) return null;
  return <rect x={-bulge} width={bulge + 200} {...X_HEIGHT} fill={ORANGE} />;
}

/* 4. Each hit travels through the letters and out of the full stop, then everything settles. */
const ring = (t: number) => (t <= 0 ? 0 : Math.sin((t * Math.PI) / 7) * Math.exp(-t / 6.5));

function Momentum() {
  const frame = useCurrentFrame();
  const relax = interpolate(frame, [STOP, STOP + 34], [1, 0], {
    ...CLAMP,
    easing: Easing.bezier(0.2, 0.9, 0.2, 1),
  });
  const calm = interpolate(frame, [DURATION - 16, DURATION - 4], [1, 0], CLAMP);
  return MOMENTUM.map((d, i) => {
    const isStop = i === MOMENTUM.length - 1;
    const wave = BARS.reduce((sum, b) => sum + b.push * ring(frame - b.hit - i * 1.35), 0) * calm;
    const x = wave * (isStop ? 420 : 150) - i * 34 * relax;
    const hop = isStop
      ? -Math.max(0, BARS[0].push * ring(frame - BARS[0].hit - i * 1.35)) * 520 * calm
      : 0;
    return <path key={i} d={d} fill={ORANGE} transform={`translate(${x} ${hop})`} />;
  });
}

export function BuildMomentum() {
  const frame = useCurrentFrame();
  const moving = frame > SWOOP_START && frame < STOP;
  return (
    <svg
      viewBox={`0 0 ${BOX.width} ${BOX.height}`}
      width="100%"
      height="100%"
      style={{ display: "block", overflow: "visible" }}
    >
      {LETTERS.map((letter, i) => (
        <BuildLetter key={i} letter={letter} id={`hm-letter-${i}`} />
      ))}
      {moving &&
        [1.5, 0.75].map((ago, i) => (
          <g key={ago} transform={swoop(frame - ago)} opacity={0.14 + i * 0.14}>
            <Momentum />
          </g>
        ))}
      {frame > SWOOP_START && (
        <g transform={swoop(frame)}>
          <Bars />
          <Stem />
          <Momentum />
        </g>
      )}
    </svg>
  );
}
