import type { ReactNode } from "react";

/**
 * Hand-drawn burger layers. Each one is centred on x = 0 and sits on y = 0,
 * growing upwards, so layers can simply be piled on top of each other.
 */

/** How much each kind of layer raises the stack. */
export function layerHeight(id: string) {
  if (id.startsWith("patty")) return 32;
  if (id.startsWith("cheese")) return 10;
  if (id.startsWith("sauce")) return 8;
  const heights: Record<string, number> = {
    "veg-lettuce": 15,
    "veg-tomato": 17,
    "veg-onion": 11,
    "veg-pickles": 11,
    "veg-jalapenos": 11,
    "veg-mushrooms": 15,
    "add-crispy": 17,
    "add-egg": 16,
    "add-bacon": 15,
    "add-avocado": 17,
  };
  return heights[id] ?? 12;
}

export const BOTTOM_BUN_HEIGHT = 40;
export const TOP_BUN_HEIGHT = 92;

const buns: Record<string, { crust: string; crumb: string; shade: string }> = {
  "bun-classic": { crust: "#e9a23b", crumb: "#f8d58c", shade: "#c97d22" },
  "bun-sesame": { crust: "#e29431", crumb: "#f8d58c", shade: "#bd721c" },
  "bun-wheat": { crust: "#a9672f", crumb: "#d9a96b", shade: "#824a1e" },
  "bun-brioche": { crust: "#d9761c", crumb: "#ffdc8a", shade: "#a94f0e" },
  "bun-pretzel": { crust: "#8a4418", crumb: "#e6b678", shade: "#602b0c" },
};

const seeds = [
  [-92, -46], [-66, -66], [-38, -54], [-14, -76], [14, -62], [40, -74],
  [68, -58], [94, -42], [-110, -28], [-52, -34], [2, -42], [54, -36],
  [108, -24], [-80, -22], [26, -26], [80, -18], [-24, -22],
];

export function TopBun({ id }: { id: string }) {
  const bun = buns[id] ?? buns["bun-classic"];
  return (
    <>
      <path
        d="M-138-12C-138-62-78-92 0-92S138-62 138-12Q138 0 122 0H-122Q-138 0-138-12Z"
        fill={bun.crust}
      />
      <path d="M-137-12Q0 4 137-12Q138 0 122 0H-122Q-138 0-137-12Z" fill={bun.shade} />
      <path
        d="M-104-48C-84-70-46-82-8-82"
        fill="none"
        stroke="#fff"
        strokeWidth={id === "bun-brioche" ? 11 : 7}
        strokeLinecap="round"
        opacity={id === "bun-brioche" ? 0.45 : 0.25}
      />
      {id === "bun-sesame" &&
        seeds.map(([x, y], i) => (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx="5"
            ry="2.8"
            fill="#fff3da"
            transform={`rotate(${(i % 5) * 18 - 36} ${x} ${y})`}
          />
        ))}
      {id === "bun-wheat" &&
        seeds.map(([x, y], i) => (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx="6"
            ry="3.5"
            fill={i % 2 ? "#e7c48e" : "#6b3a15"}
            transform={`rotate(${(i % 7) * 24} ${x} ${y})`}
          />
        ))}
      {id === "bun-pretzel" && (
        <>
          <path
            d="M-70-62Q-52-40-62-20M0-80Q16-52 4-24M68-66Q86-44 76-20"
            fill="none"
            stroke="#e6b678"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {seeds.slice(0, 12).map(([x, y], i) => (
            <rect
              key={i}
              x={x}
              y={y}
              width="5"
              height="5"
              fill="#fff"
              transform={`rotate(${i * 31} ${x + 2.5} ${y + 2.5})`}
            />
          ))}
        </>
      )}
    </>
  );
}

export function BottomBun({ id }: { id: string }) {
  const bun = buns[id] ?? buns["bun-classic"];
  return (
    <>
      <path
        d="M-132-40H132Q138-40 137-32C133-10 116 4 90 4H-90C-116 4-133-10-137-32Q-138-40-132-40Z"
        fill={bun.crust}
      />
      <rect x="-134" y="-42" width="268" height="12" rx="6" fill={bun.crumb} />
      <path d="M-122-8Q-108 2-88 2H88Q108 2 122-8Q60 -2 0-2T-122-8Z" fill={bun.shade} />
    </>
  );
}

const patties: Record<string, { body: string; edge: string; bits: string[] }> = {
  "patty-beef": { body: "#5f2c18", edge: "#3d190d", bits: ["#8a4a2b", "#2c1108"] },
  "patty-lamb": { body: "#74332a", edge: "#4d1d18", bits: ["#7f9a3a", "#a65b45"] },
  "patty-plant": { body: "#8b4430", edge: "#5f2a1d", bits: ["#c9784f", "#4f2015"] },
  "patty-veggie": { body: "#8a8a34", edge: "#626220", bits: ["#e8842a", "#c6d46a", "#b9462f"] },
  "patty-chicken": { body: "#e09a30", edge: "#b36d16", bits: ["#f7c968", "#c47a1c"] },
  "patty-paneer": { body: "#f6e7bd", edge: "#dcc085", bits: ["#fffaf0"] },
};

const specks = [
  [-112, -18], [-92, -9], [-74, -24], [-55, -13], [-33, -22], [-15, -8],
  [5, -20], [24, -11], [43, -24], [61, -9], [80, -19], [99, -10], [114, -21],
];

function Patty({ id }: { id: string }) {
  const patty = patties[id] ?? patties["patty-beef"];
  const crispy = id === "patty-chicken";
  return (
    <>
      <path
        d={
          crispy
            ? "M-134-18Q-140-34-112-32Q-96-42-68-34Q-44-42-16-35Q14-44 42-34Q72-42 98-33Q132-38 134-20Q144-4 116-1Q94 8 66 1Q36 9 8 2Q-22 9-52 2Q-82 9-108 1Q-142 0-134-18Z"
            : "M-130-30Q-100-36-60-32T20-34T90-32Q132-36 136-18Q140 0 116 1Q80 5 40 2T-50 3T-116 1Q-140-2-136-18Q-136-28-130-30Z"
        }
        fill={patty.body}
        stroke={patty.edge}
        strokeWidth="3"
      />
      {specks.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={2 + (i % 3)}
          fill={patty.bits[i % patty.bits.length]}
        />
      ))}
      {(id === "patty-paneer" || id === "patty-beef") && (
        <path
          d="M-96-28l22 24M-40-29l22 24M16-29l22 24M72-28l22 24"
          stroke={id === "patty-paneer" ? "#a86a26" : "#240d05"}
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.75"
        />
      )}
    </>
  );
}

const cheeses: Record<string, { fill: string; edge: string; flecks?: string[] }> = {
  "cheese-american": { fill: "#ffc928", edge: "#e5a60d" },
  "cheese-cheddar": { fill: "#f79a16", edge: "#d57a04" },
  "cheese-mozzarella": { fill: "#fdf6de", edge: "#e3d6a8" },
  "cheese-pepperjack": { fill: "#f8e6a0", edge: "#dcc468", flecks: ["#d8342a", "#5d8c2a"] },
  "cheese-blue": { fill: "#efebd3", edge: "#cbc6a4", flecks: ["#44709a", "#6e8f88"] },
};

function Cheese({ id }: { id: string }) {
  const cheese = cheeses[id] ?? cheeses["cheese-cheddar"];
  return (
    <>
      <path
        d="M-136-12H136L134-3L116-2L104 18Q99 24 94 17L82-1L24 0L12 10Q7 14 2 9L-8-1L-72 0L-86 22Q-92 29-98 20L-108-2L-134-3Z"
        fill={cheese.fill}
        stroke={cheese.edge}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {cheese.flecks &&
        specks.map(([x], i) => (
          <circle
            key={i}
            cx={x + 4}
            cy={-7 + (i % 3) * 2}
            r={2.6}
            fill={cheese.flecks![i % cheese.flecks!.length]}
          />
        ))}
    </>
  );
}

const sauces: Record<string, string> = {
  "sauce-ketchup": "#cf2318",
  "sauce-mustard": "#e8b400",
  "sauce-mayo": "#fbf4d8",
  "sauce-bbq": "#6e2410",
  "sauce-chipotle": "#d4632a",
  "sauce-spicy": "#f59a6c",
};

function Sauce({ id }: { id: string }) {
  return (
    <path
      d="M-126-9Q-96-15-62-9T6-10T72-9T126-9Q134-2 122 0L104 0Q102 14 95 14T88 0L36 1Q34 9 28 9T22 1L-48 0Q-50 17-58 17T-66 0L-122 0Q-134-2-126-9Z"
      fill={sauces[id] ?? "#cf2318"}
      stroke="rgb(0 0 0 / 0.14)"
      strokeWidth="1.5"
    />
  );
}

const onionCurls = [
  [-108, -6, 20], [-88, -14, -35], [-70, -4, 50], [-50, -15, 10],
  [-30, -7, -50], [-8, -16, 35], [12, -5, -15], [34, -14, 55],
  [54, -6, -40], [76, -15, 15], [96, -6, -55], [112, -12, 30],
];

const art: Record<string, ReactNode> = {
  "veg-lettuce": (
    <>
      <path
        d="M-146-8Q-132-24-112-14Q-94-28-70-15Q-48-27-24-15Q0-28 26-15Q50-27 74-15Q96-28 116-14Q136-23 147-7Q136 14 118 3Q102 18 82 4Q62 15 42 3Q22 17 0 4Q-22 16-44 3Q-64 18-86 4Q-104 14-122 3Q-138 12-146-8Z"
        fill="#7cc232"
        stroke="#559318"
        strokeWidth="2.5"
      />
      <path
        d="M-120-8Q-96-18-72-8M-40-9Q-14-19 12-8M46-9Q72-19 100-8"
        fill="none"
        stroke="#b6e36b"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </>
  ),
  "veg-tomato": [-66, 66].map((x) => (
    <g key={x} transform={`translate(${x} 0)`}>
      <rect x="-62" y="-17" width="124" height="18" rx="9" fill="#e2332a" stroke="#ad1d17" strokeWidth="2" />
      {[-38, -13, 13, 38].map((seed) => (
        <ellipse key={seed} cx={seed} cy="-8" rx="9" ry="3.5" fill="#ff9a7c" />
      ))}
    </g>
  )),
  "veg-onion": [-80, -28, 30, 84].map((x, i) => (
    <g key={x} fill="none">
      <ellipse cx={x} cy={-6 - (i % 2) * 2} rx="40" ry="7.5" stroke="#8e3a86" strokeWidth="4.5" />
      <ellipse cx={x} cy={-6 - (i % 2) * 2} rx="25" ry="3.5" stroke="#f0d7ee" strokeWidth="2.5" />
    </g>
  )),
  "veg-pickles": [-84, -29, 28, 83].map((x, i) => (
    <g key={x}>
      <ellipse cx={x} cy={-5 - (i % 2) * 2} rx="33" ry="8" fill="#a9bd3f" stroke="#4f6a16" strokeWidth="4" />
      <path d={`M${x - 16} ${-5 - (i % 2) * 2}h6m8-2h6m8 3h5`} stroke="#e4ec9d" strokeWidth="3" strokeLinecap="round" />
    </g>
  )),
  "veg-jalapenos": [-100, -52, -2, 48, 98].map((x, i) => (
    <g key={x}>
      <ellipse cx={x} cy={-6 - (i % 2) * 2} rx="19" ry="8" fill="#d6e8a0" stroke="#2f7d22" strokeWidth="5" />
      <path d={`M${x - 7} ${-6 - (i % 2) * 2}h1m6-2h1m5 4h1`} stroke="#c99b1f" strokeWidth="4" strokeLinecap="round" />
    </g>
  )),
  "veg-mushrooms": [-92, -32, 30, 90].map((x, i) => (
    <g key={x} transform={`translate(${x} ${i % 2 ? -2 : 0}) rotate(${i % 2 ? 6 : -6})`}>
      <path d="M-30-5C-30-22 30-22 30-5Q20 0 9-4L11 4Q0 8-11 4L-9-4Q-20 0-30-5Z" fill="#c9a077" stroke="#7a5433" strokeWidth="2.5" />
    </g>
  )),
  "add-bacon": [-4, 5].map((offset, i) => (
    <g key={offset} transform={`translate(${offset * 2} ${i ? -6 : 0})`} fill="none" strokeLinecap="round">
      <path d="M-132-4Q-108-18-84-5T-36-5T12-5T60-5T108-5T132-6" stroke="#9e2f22" strokeWidth="11" />
      <path d="M-132-4Q-108-18-84-5T-36-5T12-5T60-5T108-5T132-6" stroke="#f3b39a" strokeWidth="3" />
    </g>
  )),
  "add-egg": (
    <>
      <path
        d="M-118-5Q-120-17-84-14Q-50-21-12-14Q30-22 66-13Q118-18 120-5Q124 8 90 4Q80 16 64 4Q20 8-20 3Q-36 14-52 3Q-116 9-118-5Z"
        fill="#fffdf4"
        stroke="#e8d9ae"
        strokeWidth="2"
      />
      <path d="M-34-11C-34-30 34-30 34-11Q20-5 0-5T-34-11Z" fill="#ffb515" />
      <ellipse cx="-12" cy="-19" rx="8" ry="3.5" fill="#fff" opacity="0.7" />
    </>
  ),
  "add-avocado": [-88, -44, 0, 44, 88].map((x) => (
    <g key={x} transform={`translate(${x} 0) rotate(-8)`}>
      <path d="M-34 0C-30-24 24-26 36-6C16-13-12-10-34 0Z" fill="#c8dc6c" stroke="#47701d" strokeWidth="4" strokeLinejoin="round" />
    </g>
  )),
  "add-crispy": onionCurls.map(([x, y, turn], i) => (
    <path
      key={i}
      d="M-17 4Q-8-12 3-3T18-5"
      transform={`translate(${x} ${y}) rotate(${turn})`}
      fill="none"
      stroke={i % 3 ? "#e8a02c" : "#bd7214"}
      strokeWidth="6"
      strokeLinecap="round"
    />
  )),
};

/** Any filling between the buns. */
export function Filling({ id }: { id: string }) {
  if (id.startsWith("patty")) return <Patty id={id} />;
  if (id.startsWith("cheese")) return <Cheese id={id} />;
  if (id.startsWith("sauce")) return <Sauce id={id} />;
  return <>{art[id]}</>;
}

/** Small picture of one ingredient for the menu cards. */
export function Thumbnail({ id }: { id: string }) {
  const bun = id.startsWith("bun");
  return (
    <svg viewBox={bun ? "-150 -104 300 120" : "-152 -58 304 88"} aria-hidden="true">
      {bun ? <TopBun id={id} /> : <Filling id={id} />}
    </svg>
  );
}
