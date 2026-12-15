import type { Colorway, Product, Shape, Size } from "@/lib/products";
import { sky, skyOf } from "@/lib/wind";
import { Kite } from "./Kite";

export const VIEWS = ["Front", "In the air", "Close up", "Size"] as const;
export type View = (typeof VIEWS)[number];

const CLOSE: Record<Shape, string> = {
  delta: "118 120 130 130", diamond: "138 66 130 130", rokkaku: "130 186 140 140", box: "120 60 140 140", sport: "128 148 140 140",
  train: "214 48 136 136", sled: "128 46 140 140", wing: "130 130 140 140", foil: "150 46 130 130",
};
// Where the cloth starts and ends inside the 400 × 400 drawing, for the dimension lines.
const EXTENT: Record<Shape, [number, number, number, number]> = {
  delta: [22, 72, 378, 262], diamond: [78, 34, 322, 300], rokkaku: [94, 22, 306, 374], box: [84, 22, 316, 378], sport: [14, 92, 386, 292],
  train: [296, 20, 380, 120], sled: [78, 64, 322, 248], wing: [16, 148, 384, 262], foil: [16, 56, 384, 214],
};

export function ProductView({ view, product: p, color, size, small = false }: { view: View; product: Product; color: Colorway; size: Size; small?: boolean }) {
  const s = skyOf(p);
  const label = small ? undefined : `${p.name} in ${color.name}, ${view.toLowerCase()}`;
  const back = { background: `linear-gradient(${s.top}, ${s.low})` };

  if (view === "Front") return <div className="size-full" style={back}><Kite shape={p.shape} sail={color.sail} label={label} className="size-full p-[8%]" /></div>;
  if (view === "Close up") return <div className="size-full" style={back}><Kite shape={p.shape} sail={color.sail} label={label} viewBox={CLOSE[p.shape]} className="size-full" /></div>;

  if (view === "In the air") {
    const two = p.kind === "two-line", air = sky(p.wind[0] + 6);
    return (
      <svg viewBox="0 0 400 400" className="size-full" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} style={{ background: `linear-gradient(${air.top}, ${air.low})` }}>
        <path d="M0,338C80,318 150,322 230,336S350,352 400,336V400H0Z" fill="#ead9b2" />
        <path d="M0,362C110,348 190,372 280,368S370,362 400,366V400H0Z" fill="#d6c090" />
        <path d="M86,322Q190,250 268,112" fill="none" stroke="#16283a" strokeWidth="1" />
        {two && <path d="M90,323Q200,256 276,112" fill="none" stroke="#16283a" strokeWidth="1" />}
        <g transform="translate(76 346)" fill="none" stroke="#16283a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-4,8L-1,-11L5,8M0,-10V-25M0,-22L10,-24M0,-21L11,-21" />
          <path d="M0,-12V-23" stroke={color.sail[0]} strokeWidth="7" />
          <circle cy="-31" r="4" fill="#16283a" stroke="none" />
        </g>
        <svg x="196" y="28" width="150" height="150" viewBox="0 0 400 400"><g transform="rotate(8 200 200)"><KiteArt p={p} color={color} /></g></svg>
      </svg>
    );
  }

  const [x0, y0, x1, y1] = EXTENT[p.shape];
  const dim = "fill-none stroke-[#f5b82e] [stroke-width:1.4]";
  return (
    <svg viewBox="-34 -16 480 480" className="size-full bg-[#1c3b57]" role={label ? "img" : undefined} aria-label={label ? `${p.name}, ${size.span} cm wide and ${size.height} cm tall` : undefined} aria-hidden={label ? undefined : true}>
      <g className="plan"><KiteArt p={p} color={color} /></g>
      <path className={dim} d={`M${x0},412H${x1}M${x0},404v16M${x1},404v16M${x0},${y1 + 8}V400M${x1},${y1 + 8}V400`} strokeOpacity=".9" />
      <path className={dim} d={`M408,${y0}V${y1}M400,${y0}h16M400,${y1}h16`} />
      <text x={(x0 + x1) / 2} y="440" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="600">{size.span} cm</text>
      <text transform={`translate(436 ${(y0 + y1) / 2}) rotate(-90)`} textAnchor="middle" fill="#fff" fontSize="20" fontWeight="600">{size.height} cm</text>
    </svg>
  );
}

const KiteArt = ({ p, color }: { p: Product; color: Colorway }) => <Kite shape={p.shape} sail={color.sail} size={400} />;

/** A tiny kite in the three sail colours. */
export function Swatch({ sail }: { sail: Colorway["sail"] }) {
  return (
    <svg viewBox="0 0 30 38" className="h-9" aria-hidden="true">
      <path d="M15 0V15H0Z" fill={sail[0]} /><path d="M15 0V15H30Z" fill={sail[1]} />
      <path d="M0 15H15V38Z" fill={sail[2]} /><path d="M30 15H15V38Z" fill={sail[0]} />
      <path d="M15 0L30 15L15 38L0 15Z" fill="none" stroke="#16283a" strokeOpacity=".5" />
    </svg>
  );
}
