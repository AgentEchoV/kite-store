// Typed mock data. Swap this file for an API client and nothing else has to change.

export type Shape =
  | "delta" | "diamond" | "box" | "rokkaku" | "sport" | "train" | "sled" | "wing" | "foil";

export type Kind = "first" | "show" | "two-line";
export type Skill = "Easy" | "Some practice" | "Takes time";

export interface Colorway { id: string; name: string; sail: [string, string, string] }
export interface Size { id: string; name: string; price: number; span: number; height: number }

export interface Product {
  slug: string;
  name: string;
  shape: Shape;
  kind: Kind;
  skill: Skill;
  /** Wind the kite flies in, km/h */
  wind: [number, number];
  line: string;
  story: string;
  colors: Colorway[];
  sizes: Size[];
  inTheBag: string[];
  frame: string;
  sailcloth: string;
}

export const KINDS: Record<Kind, string> = {
  first: "First kites",
  show: "Showpieces",
  "two-line": "Two-line",
};

export const SKILLS: Skill[] = ["Easy", "Some practice", "Takes time"];

export const products: Product[] = [
  {
    slug: "petrel", name: "Petrel", shape: "delta", kind: "first", skill: "Easy", wind: [8, 30],
    line: "The delta that takes off from your hand.",
    story: "Hold it by the keel, face away from the wind and let go. Petrel comes ready to fly, with no knots to adjust, so a six-year-old can fly it on the first afternoon.",
    colors: [
      { id: "lifeguard", name: "Lifeguard", sail: ["#e2402a", "#f7f4ea", "#f5b82e"] },
      { id: "lagoon", name: "Lagoon", sail: ["#12707c", "#f5b82e", "#8fd0c9"] },
      { id: "plum", name: "Plum", sail: ["#6b2c6f", "#f08a6a", "#f6d9c4"] },
    ],
    sizes: [
      { id: "160", name: "160 cm", price: 48, span: 160, height: 80 },
      { id: "220", name: "220 cm", price: 66, span: 220, height: 110 },
    ],
    inTheBag: ["Kite, ready to fly", "50 m of line on a hoop winder", "Two streamers", "Cotton sleeve"],
    frame: "Fibreglass tube, 5 mm", sailcloth: "Ripstop nylon, 42 g/m²",
  },
  {
    slug: "brambling", name: "Brambling", shape: "diamond", kind: "first", skill: "Easy", wind: [10, 28],
    line: "The kite you drew as a child.",
    story: "Two spars, four panels and a long tail with bows. The cross spar bends in a gust, so the kite settles down instead of diving.",
    colors: [
      { id: "harlequin", name: "Harlequin", sail: ["#2348c4", "#f5b82e", "#e2402a"] },
      { id: "orchard", name: "Orchard", sail: ["#3c7d46", "#f3e9c9", "#e8694a"] },
      { id: "liquorice", name: "Liquorice", sail: ["#1d2733", "#f29bb4", "#f7f4ea"] },
    ],
    sizes: [{ id: "70", name: "70 cm", price: 32, span: 70, height: 85 }],
    inTheBag: ["Kite and two spars", "Tail with nine bows", "40 m of line on a hoop winder"],
    frame: "Birch dowel, 6 mm", sailcloth: "Ripstop nylon, 42 g/m²",
  },
  {
    slug: "skua", name: "Skua", shape: "sled", kind: "first", skill: "Easy", wind: [14, 42],
    line: "No sticks. Lives in a coat pocket.",
    story: "The wind fills five open cells and holds the shape, so there is nothing to snap and nothing to put together. Pull it out, shake it once, let the line run.",
    colors: [
      { id: "deckchair", name: "Deckchair", sail: ["#2b8fb8", "#fbfaf4", "#e2402a"] },
      { id: "sherbet", name: "Sherbet", sail: ["#f08a6a", "#fbe3a2", "#c8437a"] },
    ],
    sizes: [{ id: "90", name: "90 cm", price: 39, span: 90, height: 70 }],
    inTheBag: ["Kite", "60 m of line on a hoop winder", "Pouch, 14 × 9 cm"],
    frame: "None", sailcloth: "Ripstop nylon, 31 g/m²",
  },
  {
    slug: "wren", name: "Wren", shape: "wing", kind: "show", skill: "Some practice", wind: [2, 14],
    line: "For the days when nothing else flies.",
    story: "The whole kite weighs 68 grams. Walk backwards across a field on a still evening and it climbs behind you.",
    colors: [
      { id: "dusk", name: "Dusk", sail: ["#e77a5b", "#f6c98b", "#7d5a9b"] },
      { id: "glass", name: "Glass", sail: ["#58aeb9", "#d7eff0", "#2d6f9e"] },
    ],
    sizes: [{ id: "210", name: "210 cm", price: 112, span: 210, height: 62 }],
    inTheBag: ["Kite and carbon spars", "25 m of light line", "Two streamers", "Card tube"],
    frame: "Carbon rod, 2 mm", sailcloth: "Polyester film, 18 g/m²",
  },
  {
    slug: "rook", name: "Rook", shape: "rokkaku", kind: "show", skill: "Some practice", wind: [6, 26],
    line: "Six corners and a painted sun.",
    story: "The rokkaku comes from Niigata in Japan, where teams still fly them in battles. It stands almost still in the sky, which makes it the best kite for looking at.",
    colors: [
      { id: "noon", name: "Noon", sail: ["#f7f0dc", "#e2402a", "#1d3557"] },
      { id: "midnight", name: "Midnight", sail: ["#1e2f55", "#f5b82e", "#86b8d6"] },
      { id: "moss", name: "Moss", sail: ["#dfe6c8", "#2f6b4f", "#e59a3c"] },
    ],
    sizes: [
      { id: "120", name: "120 cm", price: 96, span: 96, height: 120 },
      { id: "180", name: "180 cm", price: 138, span: 144, height: 180 },
    ],
    inTheBag: ["Kite and three spars", "Four-point bridle, already tied", "80 m of line on a wooden reel", "Cotton sleeve"],
    frame: "Carbon tube, 6 mm", sailcloth: "Ripstop nylon, 42 g/m²",
  },
  {
    slug: "fulmar", name: "Fulmar", shape: "box", kind: "show", skill: "Takes time", wind: [18, 45],
    line: "A box that should not fly, and does.",
    story: "Two open cells on four long spars. Fulmar wants a proper wind, and then it pulls like a dog on a lead. Wear gloves.",
    colors: [
      { id: "signal", name: "Signal", sail: ["#f5b82e", "#1d2733", "#e2402a"] },
      { id: "harbour", name: "Harbour", sail: ["#2348c4", "#f7f4ea", "#e2402a"] },
    ],
    sizes: [{ id: "100", name: "100 cm", price: 74, span: 45, height: 100 }],
    inTheBag: ["Two sail cells", "Four long spars and four struts", "100 m of line on a wooden reel", "Building guide with drawings"],
    frame: "Spruce, 8 mm", sailcloth: "Ripstop nylon, 50 g/m²",
  },
  {
    slug: "dunlin", name: "Dunlin", shape: "train", kind: "show", skill: "Some practice", wind: [12, 32],
    line: "Seven small kites on one line.",
    story: "Each one lifts the next. Launch the top kite, walk back, and the others leave the ground in turn.",
    colors: [
      { id: "flags", name: "Flags", sail: ["#e2402a", "#f5b82e", "#2348c4"] },
      { id: "shells", name: "Shells", sail: ["#f29bb4", "#f7f0dc", "#12707c"] },
    ],
    sizes: [{ id: "7", name: "Seven kites, 30 cm each", price: 68, span: 30, height: 36 }],
    inTheBag: ["Seven kites, already on the line", "60 m of line on a hoop winder", "Folding box"],
    frame: "Fibreglass rod, 2 mm", sailcloth: "Ripstop nylon, 31 g/m²",
  },
  {
    slug: "plover", name: "Plover", shape: "foil", kind: "two-line", skill: "Some practice", wind: [12, 35],
    line: "Learn to steer without breaking anything.",
    story: "Pull left, it turns left. Plover is a soft wing, so when you fly it into the sand (you will), you shake it out and start again.",
    colors: [
      { id: "regatta", name: "Regatta", sail: ["#2348c4", "#fbfaf4", "#f5b82e"] },
      { id: "melon", name: "Melon", sail: ["#e8694a", "#fbe3a2", "#3c7d46"] },
    ],
    sizes: [
      { id: "130", name: "130 cm", price: 59, span: 130, height: 55 },
      { id: "180", name: "180 cm", price: 84, span: 180, height: 75 },
    ],
    inTheBag: ["Kite with bridles attached", "Two 20 m lines, equal length", "Wrist straps", "Backpack bag"],
    frame: "None", sailcloth: "Ripstop nylon, 42 g/m²",
  },
  {
    slug: "swift", name: "Swift", shape: "sport", kind: "two-line", skill: "Takes time", wind: [12, 40],
    line: "Fast, flat turns and a hum you can hear.",
    story: "A swept wing on two lines. It crosses the sky in a second, stops on its nose and lands on its wingtips, once you have put in the hours.",
    colors: [
      { id: "ember", name: "Ember", sail: ["#1d2733", "#e2402a", "#f5b82e"] },
      { id: "ice", name: "Ice", sail: ["#16437e", "#58aeb9", "#eef6f7"] },
    ],
    sizes: [{ id: "185", name: "185 cm", price: 129, span: 185, height: 82 }],
    inTheBag: ["Kite with carbon frame", "Two 25 m lines, equal length", "Wrist straps", "Two spare connectors", "Long sleeve"],
    frame: "Wrapped carbon, 6 mm", sailcloth: "Ripstop polyester, 31 g/m²",
  },
];

export const findProduct = (slug: string) => products.find((p) => p.slug === slug);
export const priceFrom = (p: Product) => Math.min(...p.sizes.map((s) => s.price));
export const money = (n: number) => `$${n}`;
