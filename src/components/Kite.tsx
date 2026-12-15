import type { ReactNode } from "react";
import type { Shape } from "@/lib/products";

type Sail = [string, string, string];
type Pt = [number, number];

const INK = "#16283a";
const pts = (...p: Pt[]) => `M${p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join("L")}Z`;
const mix = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const flip = ([x, y]: Pt): Pt => [400 - x, y];

/** One sewn panel: cloth colour, ripstop weave, light, seam. */
function Panel({ d, fill, light = 0 }: { d: string; fill: string; light?: number }) {
  return (
    <>
      <path d={d} fill={fill} />
      <path d={d} fill="url(#ripstop)" />
      {light !== 0 && <path d={d} fill={light > 0 ? "#fff" : INK} opacity={Math.abs(light)} />}
      <path d={d} fill="none" stroke={INK} strokeOpacity=".38" strokeWidth="1.2" strokeLinejoin="round" />
    </>
  );
}

const Spar = ({ d, w = 3 }: { d: string; w?: number }) => (
  <path d={d} fill="none" stroke={INK} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
);

/** A ribbon tail cut into coloured lengths. */
function Ribbon({ d, sail, w = 7 }: { d: string; sail: Sail; w?: number }) {
  return (
    <>
      <path d={d} fill="none" stroke={sail[0]} strokeWidth={w} strokeLinecap="butt" />
      <path d={d} fill="none" stroke={sail[1]} strokeWidth={w} strokeDasharray="22 44" />
      <path d={d} fill="none" stroke={sail[2]} strokeWidth={w} strokeDasharray="22 44" strokeDashoffset="-22" />
    </>
  );
}

function Delta({ sail: [a, b, c], sail }: { sail: Sail }) {
  const N: Pt = [200, 72], L: Pt = [22, 258], T: Pt = [146, 236], C: Pt = [200, 262];
  const half = (m: (p: Pt) => Pt, shade: number) => {
    const e1 = mix(N, L, 0.42), e2 = mix(N, L, 0.6);
    const t2 = mix(T, L, 0.28);
    return (
      <>
        <Panel d={pts(m(N), m(e1), m(T))} fill={b} light={shade} />
        <Panel d={pts(m(e1), m(e2), m(t2), m(T))} fill={c} light={shade} />
        <Panel d={pts(m(e2), m(L), m(t2))} fill={a} light={shade} />
      </>
    );
  };
  return (
    <>
      <Ribbon d="M146,238 q-16,34 2,66 t-6,62" sail={sail} />
      <Ribbon d="M254,238 q-12,36 6,70 t-2,60" sail={sail} />
      {half((p) => p, 0.1)}
      {half(flip, -0.08)}
      <Panel d={pts(N, T, C)} fill={a} light={0.06} />
      <Panel d={pts(N, flip(T), C)} fill={a} light={-0.1} />
      <Spar d="M200,72L22,258M200,72L378,258" w={4} />
      <Spar d="M106,170H294" w={2.2} />
    </>
  );
}

function Diamond({ sail: [a, b, c], sail }: { sail: Sail }) {
  const top: Pt = [200, 34], right: Pt = [322, 142], bottom: Pt = [200, 300], left: Pt = [78, 142], mid: Pt = [200, 142];
  const inner = (p: Pt, q: Pt) => [mix(mid, p, 0.46), mix(mid, q, 0.46)] as const;
  const quarter = (p: Pt, q: Pt, outer: string, core: string, light: number) => {
    const [i, j] = inner(p, q);
    return (
      <>
        <Panel d={pts(p, q, j, i)} fill={outer} light={light} />
        <Panel d={pts(mid, i, j)} fill={core} light={light} />
      </>
    );
  };
  return (
    <>
      <path d="M200,300c-30,22 22,38 0,62s-26,20 -10,36" fill="none" stroke={INK} strokeWidth="1.6" />
      {([[186, 320, -14], [206, 346, 18], [190, 372, -10]] as const).map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          <path d="M0,0L-17,-8V8Z" fill={sail[i % 3]} />
          <path d="M0,0L17,-8V8Z" fill={sail[(i + 1) % 3]} />
        </g>
      ))}
      {quarter(top, right, a, b, -0.04)}
      {quarter(right, bottom, c, b, -0.1)}
      {quarter(bottom, left, a, b, 0.02)}
      {quarter(left, top, c, b, 0.1)}
      <Spar d="M200,34V300" w={3} />
      <Spar d="M78,142Q200,132 322,142" w={3} />
    </>
  );
}

function Rokkaku({ sail: [a, b, c] }: { sail: Sail }) {
  const hex = pts([200, 22], [306, 100], [306, 296], [200, 374], [94, 296], [94, 100]);
  return (
    <>
      <clipPath id={`rook-${a.slice(1)}`}><path d={hex} /></clipPath>
      <g clipPath={`url(#rook-${a.slice(1)})`}>
        <rect width="400" height="400" fill={a} />
        <circle cx="200" cy="166" r="74" fill={b} />
        {/* Three swells under the sun */}
        {[236, 274, 312].map((y, i) => (
          <g key={y}>
            <path d={`M60,${y + 22}C110,${y - 26} 150,${y - 26} 200,${y + 4}S300,${y + 34} 350,${y - 8}V420H60Z`} fill={i % 2 ? a : c} />
            <path d={`M60,${y + 22}C110,${y - 26} 150,${y - 26} 200,${y + 4}S300,${y + 34} 350,${y - 8}`} fill="none" stroke={INK} strokeOpacity=".3" strokeWidth="1.2" />
          </g>
        ))}
        <rect width="400" height="400" fill="url(#ripstop)" />
        <rect x="200" width="200" height="400" fill={INK} opacity=".07" />
      </g>
      <path d={hex} fill="none" stroke={INK} strokeOpacity=".5" strokeWidth="2" strokeLinejoin="round" />
      <Spar d="M200,18V378" w={4} />
      <Spar d="M90,100Q200,90 310,100M90,296Q200,286 310,296" w={3} />
    </>
  );
}

function Box({ sail: [a, b, c] }: { sail: Sail }) {
  // A real box, turned and projected, so the open cells show their inside.
  const yaw = 0.62, pitch = 0.5, roll = -0.3, r = 62;
  const at = (x: number, y: number, z: number) => {
    const x1 = x * Math.cos(yaw) + z * Math.sin(yaw), z1 = -x * Math.sin(yaw) + z * Math.cos(yaw);
    const y2 = y * Math.cos(pitch) - z1 * Math.sin(pitch), z2 = y * Math.sin(pitch) + z1 * Math.cos(pitch);
    return { p: [200 + x1 * Math.cos(roll) - y2 * Math.sin(roll), 200 + x1 * Math.sin(roll) + y2 * Math.cos(roll)] as Pt, z: z2 };
  };
  const ring: Pt[] = [[-r, -r], [r, -r], [r, r], [-r, r]];
  const faces = [[-168, -62], [62, 168]].flatMap(([y0, y1], cell) =>
    ring.map(([x, z], i) => {
      const [x2, z2] = ring[(i + 1) % 4];
      const q = [at(x, y0, z), at(x2, y0, z2), at(x2, y1, z2), at(x, y1, z)];
      const ym = (y0 + y1) / 2, band = 20;
      const s = [at(x, ym - band, z), at(x2, ym - band, z2), at(x2, ym + band, z2), at(x, ym + band, z)];
      // Signed area on screen: negative means we look at the inside of this wall.
      const area = q.reduce((n, v, k) => n + v.p[0] * q[(k + 1) % 4].p[1] - q[(k + 1) % 4].p[0] * v.p[1], 0);
      return { key: `${cell}${i}`, q: pts(...q.map((v) => v.p)), s: pts(...s.map((v) => v.p)), outside: area > 0, i };
    }),
  );
  const back = faces.filter((f) => !f.outside), front = faces.filter((f) => f.outside);
  const draw = (f: (typeof faces)[number], inside: boolean) => {
    const light = inside ? -0.42 : f.i % 2 ? -0.14 : 0.08;
    return (
      <g key={f.key}>
        <Panel d={f.q} fill={a} light={light} />
        <Panel d={f.s} fill={f.i % 2 ? b : c} light={light} />
      </g>
    );
  };
  const rod = ([x, z]: Pt) => {
    const s = at(x, -184, z).p, e = at(x, 184, z).p;
    return `M${s.join()}L${e.join()}`;
  };
  const near = ring.toSorted((m, n) => at(m[0], 0, m[1]).z - at(n[0], 0, n[1]).z);
  return (
    <>
      <Spar d={rod(near[0])} w={4} />
      {back.map((f) => draw(f, true))}
      <Spar d={rod(near[1]) + rod(near[2])} w={4} />
      {front.map((f) => draw(f, false))}
      <Spar d={rod(near[1]) + rod(near[2]) + rod(near[3])} w={4} />
    </>
  );
}

function Sport({ sail: [a, b, c] }: { sail: Sail }) {
  const N: Pt = [200, 92], L: Pt = [14, 292], C: Pt = [200, 268];
  const trail: Pt[] = [C, [160, 290], [112, 276], [62, 290], L];
  const side = (m: (p: Pt) => Pt, shade: number) => {
    const edge = [0, 0.3, 0.55, 0.78, 1].map((t) => mix(N, L, t));
    const cut = edge.map((p, i) => mix(p, trail[i], i === 4 ? 0 : 0.34));
    const fills = [b, c, b, c];
    return (
      <>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <Panel d={pts(m(edge[i]), m(edge[i + 1]), m(cut[i + 1]), m(cut[i]))} fill={a} light={shade} />
            <Panel d={pts(m(cut[i]), m(cut[i + 1]), m(trail[i + 1]), m(trail[i]))} fill={fills[i]} light={shade} />
          </g>
        ))}
      </>
    );
  };
  return (
    <>
      {side((p) => p, 0.08)}
      {side(flip, -0.1)}
      <Spar d="M200,92L14,292M200,92L386,292" w={5} />
      <Spar d="M200,96V270" w={3} />
      <Spar d="M96,204H304M152,143.5H248" w={3} />
      <path d="M112,276L128,204M288,276L272,204" stroke={INK} strokeWidth="1.6" />
      <path d="M170,96L200,84L230,96L200,118Z" fill={INK} />
    </>
  );
}

const TRAIN: [number, number, number][] = [[64, 338, 25], [104, 290, 29], [146, 243, 33], [190, 199, 37], [236, 157, 41], [286, 116, 46], [338, 70, 50]];
function Train({ sail: [a, b, c] }: { sail: Sail }) {
  return (
    <>
      <path d="M20,392C70,330 190,190 338,70" fill="none" stroke={INK} strokeWidth="1.4" />
      {TRAIN.map(([x, y, s], i) => {
        const o: Pt = [0, 0], t: Pt = [0, -s], r: Pt = [s * 0.84, 0], d: Pt = [0, s * 1.25], l: Pt = [-s * 0.84, 0];
        const main = [a, b, c][i % 3], alt = [b, c, a][i % 3];
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${16 + i * 2})`}>
            <path d={`M0,${s * 1.25}q-12,14 0,28t0,24`} fill="none" stroke={alt} strokeWidth="4" />
            <Panel d={pts(t, r, o)} fill={main} light={-0.06} />
            <Panel d={pts(r, d, o)} fill={alt} light={-0.12} />
            <Panel d={pts(d, l, o)} fill={main} light={0.02} />
            <Panel d={pts(l, t, o)} fill={alt} light={0.1} />
            <Spar d={`M0,${-s}V${s * 1.25}M${-s * 0.84},0H${s * 0.84}`} w={1.8} />
          </g>
        );
      })}
    </>
  );
}

function Sled({ sail: [a, b, c], sail }: { sail: Sail }) {
  const cells = 5, x0 = 78, w = 244 / cells;
  const top = (x: number) => 74 + ((x - 200) / 122) ** 2 * 26;
  const low = (x: number) => 248 - ((x - 200) / 122) ** 2 * 22;
  const fills = [a, b, c, b, a];
  return (
    <>
      <Ribbon d="M140,240q-14,40 4,74t-8,66" sail={sail} />
      <Ribbon d="M260,240q-10,42 8,78t-4,62" sail={sail} />
      {/* bridle */}
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${x0 + i * w},${low(x0 + i * w) - 70}L200,372`} stroke={INK} strokeOpacity=".5" strokeWidth="1" />)}
      {fills.map((f, i) => {
        const l = x0 + i * w, r = l + w, m = l + w / 2;
        return (
          <g key={i}>
            <Panel d={`M${l},${top(l)}Q${m},${top(m) - 20} ${r},${top(r)}L${r},${low(r)}Q${m},${low(m) + 12} ${l},${low(l)}Z`} fill={f} light={[0.1, 0.05, 0, -0.06, -0.12][i]} />
            <path d={`M${l + 3},${top(l) + 2}Q${m},${top(m) - 16} ${r - 3},${top(r) + 2}Q${m},${top(m) + 26} ${l + 3},${top(l) + 2}Z`} fill={INK} opacity=".72" />
            <path d={`M${m + w * 0.18},${top(m) + 26}L${m + w * 0.18},${low(m) - 12}`} stroke="#fff" strokeOpacity=".28" strokeWidth={w * 0.28} strokeLinecap="round" />
          </g>
        );
      })}
      {[x0, x0 + 244].map((x) => <path key={x} d={`M${x},${top(x) + 34}L${x + (x < 200 ? -26 : 26)},${top(x) + 110}L${x},${low(x) - 6}Z`} fill={c} stroke={INK} strokeOpacity=".4" />)}
    </>
  );
}

function Wing({ sail: [a, b, c], sail }: { sail: Sail }) {
  const n = 8;
  const lead = (x: number) => 148 + ((x - 200) / 184) ** 2 * 64;
  const trail = (x: number) => 214 + ((x - 200) / 184) ** 2 * 12 + Math.cos(((x - 16) / 368) * Math.PI * 8) * 5;
  const fills = [a, b, c, b, b, c, b, a];
  return (
    <>
      <Ribbon d="M108,220C96,262 128,288 108,330S116,372 104,392" sail={sail} w={5} />
      <Ribbon d="M292,220C284,262 314,288 294,330S302,372 290,392" sail={sail} w={5} />
      <g opacity=".9">
        {fills.map((f, i) => {
          const l = 16 + (368 / n) * i, r = l + 368 / n;
          return <Panel key={i} d={`M${l},${lead(l)}L${r},${lead(r)}L${r},${trail(r)}Q${(l + r) / 2},${trail(l) - 10} ${l},${trail(l)}Z`} fill={f} light={i < n / 2 ? 0.16 : 0} />;
        })}
      </g>
      <Panel d={pts([176, 176], [224, 176], [200, 262])} fill={a} light={0.05} />
      <Spar d={`M16,${lead(16)}Q200,${2 * lead(200) - lead(16)} 384,${lead(384)}`} w={2.6} />
      <Spar d="M200,148V262" w={2} />
    </>
  );
}

function Foil({ sail: [a, b, c] }: { sail: Sail }) {
  const cells = 11, from = Math.PI * 1.14, to = Math.PI * 1.86;
  const on = (rad: number, t: number): Pt => [200 + Math.cos(t) * rad * 1.02, 286 + Math.sin(t) * rad * 0.98];
  const fills = [a, a, c, b, a, b, a, b, c, a, a];
  // the wing narrows towards its tips
  const outer = (t: number) => 222 - Math.abs(t - Math.PI * 1.5) ** 2 * 18;
  const inner = (t: number) => 112 + Math.abs(t - Math.PI * 1.5) ** 2 * 26;
  return (
    <>
      {Array.from({ length: cells + 1 }, (_, i) => {
        const t = from + ((to - from) / cells) * i;
        const [x, y] = on(inner(t) + 4, t);
        return <path key={i} d={`M${x},${y}L${i <= cells / 2 ? 166 : 234},388`} stroke={INK} strokeOpacity=".45" strokeWidth="1" />;
      })}
      {fills.map((f, i) => {
        const t0 = from + ((to - from) / cells) * i, t1 = t0 + (to - from) / cells, tm = (t0 + t1) / 2;
        const [o0, o1, i0, i1] = [on(outer(t0), t0), on(outer(t1), t1), on(inner(t0), t0), on(inner(t1), t1)];
        const bulge = on(outer(tm) + 9, tm), dip = on(inner(tm) - 4, tm), slot = on(outer(tm) - 16, tm);
        return (
          <g key={i}>
            <Panel d={`M${o0}Q${bulge} ${o1}L${i1}Q${dip} ${i0}Z`} fill={f} light={0.14 - i * 0.026} />
            <path d={`M${o0}Q${bulge} ${o1}Q${slot} ${o0}Z`} fill={INK} opacity=".74" />
          </g>
        );
      })}
    </>
  );
}

const SHAPES: Record<Shape, (p: { sail: Sail }) => ReactNode> = {
  delta: Delta, diamond: Diamond, rokkaku: Rokkaku, box: Box, sport: Sport, train: Train, sled: Sled, wing: Wing, foil: Foil,
};

export function Kite({ shape, sail, label, className, viewBox = "0 0 400 400", size }: { shape: Shape; sail: Sail; label?: string; className?: string; viewBox?: string; size?: number }) {
  const Draw = SHAPES[shape];
  return (
    <svg viewBox={viewBox} width={size} height={size} className={className} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <Draw sail={sail} />
    </svg>
  );
}

/** Shared fabric pattern. Rendered once in the layout. */
export function Cloth() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <pattern id="ripstop" width="9" height="9" patternUnits="userSpaceOnUse">
        <path d="M9,0H0V9" fill="none" stroke="#16283a" strokeOpacity=".13" strokeWidth=".8" />
        <path d="M0,.8H9M.8,0V9" fill="none" stroke="#fff" strokeOpacity=".2" strokeWidth=".7" />
      </pattern>
    </svg>
  );
}
