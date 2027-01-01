import type { ReactNode } from "react";

/*
 * One illustration per idea, drawn in three flat inks:
 *   --a main shape, --b highlight, --c the ground it sits on. --d and --sun are optional accents.
 * The .tone-* classes set the inks, so the same drawing works on any card.
 */
const a = "var(--a)";
const b = "var(--b)";
const c = "var(--c)";
const d = "var(--d, var(--a))";
const sun = "var(--sun, var(--b))";
const line = (stroke: string, w: number) =>
  ({ fill: "none", stroke, strokeWidth: w, strokeLinecap: "round", strokeLinejoin: "round" }) as const;

/** The masala box: six bowls around the middle one, each drawn around its own centre. */
const bowls: [x: number, y: number, ground: string, spice: ReactNode][] = [
  [280, 150, b, <path key="chilli" d="M-20 8q18 14 38-14M-16-10q14 10 28-8" {...line(a, 7)} />],
  [
    240,
    219,
    c,
    <path
      key="seeds"
      d="M-14-12h0M0-14h0M14-12h0M-16 2h0M0 0h0M16 2h0M-14 16h0M0 14h0M14 16h0"
      {...line(a, 10)}
    />,
  ],
  [160, 219, b, <path key="powder" d="M-24 12q24-46 48 0z" fill={a} />],
  [120, 150, c, <path key="cloves" d="M-14-14l8 10M6-16L0-4M-14 14l10-8M8 6l10 8" {...line(a, 7)} />],
  [160, 81, b, <path key="anise" d="M0-22l6 14 15 2L10 4l3 15L0 11l-13 8 3-15-11-10 15-2z" fill={a} />],
  [240, 81, c, <path key="cardamom" d="M-16-4l10-6M8-8l10 8M-10 14h12" {...line(a, 11)} />],
];

const drawings: Record<string, ReactNode> = {
  "tiffin-service": (
    <>
      <path d="M142 262V66q0-32 32-32h52q32 0 32 32v196" {...line(b, 10)} />
      <rect x="184" y="20" width="32" height="26" rx="8" fill={a} />
      <path d="M122 92q0-34 34-34h88q34 0 34 34z" fill={b} />
      <rect x="118" y="96" width="164" height="52" rx="10" fill={a} />
      <rect x="118" y="154" width="164" height="52" rx="10" fill={a} />
      <rect x="118" y="212" width="164" height="56" rx="10" fill={a} />
      <path d="M136 112v20M136 170v20M136 228v22" {...line(c, 6)} />
      <rect x="250" y="138" width="22" height="26" rx="5" fill={b} />
      <rect x="250" y="196" width="22" height="26" rx="5" fill={b} />
      <path d="M306 232h84q0 36-28 36h-28q-28 0-28-36z" fill={a} />
      <path d="M314 232q8-26 34-26t34 26z" fill={b} />
      <path d="M334 192q-10-14 0-28t0-28M362 192q-10-14 0-28t0-28" {...line(a, 7)} />
      <ellipse cx="54" cy="256" rx="48" ry="12" fill={a} />
      <ellipse cx="54" cy="244" rx="42" ry="10" fill={b} />
      <ellipse cx="54" cy="234" rx="42" ry="10" fill={a} />
      <ellipse cx="54" cy="224" rx="42" ry="10" fill={b} />
      <circle cx="40" cy="223" r="3" fill={c} />
      <circle cx="60" cy="226" r="3" fill={c} />
      <circle cx="72" cy="221" r="2.5" fill={c} />
    </>
  ),
  "dairy-brand": (
    <>
      <path
        d="M166 60h68v32q0 14 14 27 20 18 20 44v97q0 20-20 20h-96q-20 0-20-20v-97q0-26 20-44 14-13 14-27z"
        fill={b}
      />
      <rect x="156" y="28" width="88" height="34" rx="8" fill={a} />
      <path d="M176 38v14M192 38v14M208 38v14M224 38v14" {...line(c, 4)} />
      <path d="M132 170h136v70H132z" fill={a} />
      <path d="M200 178q-20 26-20 38a20 20 0 0 0 40 0q0-12-20-38z" fill={b} />
      <ellipse cx="66" cy="192" rx="38" ry="14" fill={b} />
      <path d="M34 200q-26 18-26 42 0 38 58 38t58-38q0-24-26-42z" fill={a} />
      <rect x="24" y="190" width="84" height="16" rx="8" fill={a} />
      <path d="M14 236q52 20 104 0" {...line(c, 5)} />
      <path d="M284 234h50v46h-50zM340 234h50v46h-50zM312 182h50v46h-50z" fill={b} />
      <path d="M296 248h12M352 262h12M326 198h12" {...line(a, 5)} />
    </>
  ),
  "misal-brand": (
    <>
      <path d="M150 62q-12-13 0-26t0-26M186 50q-12-13 0-26t0-20M222 62q-12-13 0-26t0-26" {...line(b, 8)} />
      <path d="M84 138q4-22 26-22 8-24 34-20 16-20 42-10 24-12 40 8 26-4 34 20 24 2 28 24z" fill={b} />
      <path
        d="M104 128l24-6M134 106l12 18M164 92l20 10M156 126l22-10M196 98l-8 20M232 120l22-10M262 128l18-8M206 128l16-8"
        {...line(a, 5)}
      />
      <path
        d="M120 114l16 4M150 108l20 8M180 84l14 8M210 110l-6 14M248 126l14-2M178 126l12 2"
        {...line(c, 8)}
      />
      <path d="M206 96q36-4 58-44-2 50-44 66-14 2-14-22z" fill={d} />
      <path d="M262 54q4-12 14-16" {...line(a, 7)} />
      <path d="M66 138h242q0 96-70 122H136q-70-26-70-122z" fill={a} />
      <path d="M90 168q28 16 52 0t52 0 52 0 40 0" {...line(c, 6)} />
      <path d="M134 262h106v14H134z" fill={a} />
      <path d="M0 246q0-34 34-34 14 0 22 8 8-8 22-8 34 0 34 34z" fill={a} />
      <path d="M0 250h112v14q0 12-12 12H12q-12 0-12-12z" fill={b} />
      <path d="M56 228v40M16 236q4-10 14-10" {...line(c, 5)} />
      <path d="M322 196h64l-8 72q-1 8-9 8h-30q-8 0-9-8z" fill={b} />
      <ellipse cx="354" cy="196" rx="32" ry="9" fill={a} />
      <path d="M329 232h50" {...line(a, 5)} />
    </>
  ),
  vermicompost: (
    <>
      <path d="M200 140V66" {...line(a, 9)} />
      <path d="M200 92q-6-52-70-54 4 56 70 54z" fill={d} />
      <path d="M200 74q4-54 72-58-2 60-72 58z" fill={b} />
      <path d="M200 90q-26-26-48-38M200 72q24-26 48-40" {...line(c, 4)} />
      <path d="M10 156q48-22 96-10t94-4 96 4 94-2v146q0 10-10 10H20q-10 0-10-10z" fill={a} />
      <path d="M44 196q22-24 44 0t44 0 44 0" {...line(b, 17)} />
      <path d="M58 185v10M102 206v10M146 185v10" {...line(a, 3)} />
      <path d="M356 192q-26-20-44 4t-46 10-34-16" {...line(b, 17)} />
      <path d="M306 196l10 8M268 200v12" {...line(a, 3)} />
      <path d="M112 262q28 20 54 0t54 0 50-2" {...line(b, 17)} />
      <path d="M140 266v10M194 250v10M242 258v10" {...line(a, 3)} />
      <g fill={c}>
        <circle cx="40" cy="244" r="6" />
        <circle cx="72" cy="264" r="4" />
        <circle cx="206" cy="184" r="5" />
        <circle cx="320" cy="262" r="6" />
        <circle cx="352" cy="236" r="4" />
        <circle cx="222" cy="228" r="4" />
        <circle cx="92" cy="232" r="4" />
      </g>
    </>
  ),
  "oyster-mushroom": (
    <>
      <path
        d="M200 284q-34-60-92-96M200 284q-22-80-20-150M200 284q14-90 70-128M200 284q40-54 112-62M200 284q-50-30-116-20"
        {...line(b, 24)}
      />
      <g transform="translate(92 176) rotate(-28)">
        <path d="M-68 12Q-66-58 0-58T68 12Q0 36-68 12z" fill={a} />
        <path d="M-38 4l7 14M-13 10l3 15M13 10l-3 15M38 4l-7 14" {...line(c, 4)} />
      </g>
      <g transform="translate(316 206) rotate(24)">
        <path d="M-62 12Q-60-52 0-52T62 12Q0 34-62 12z" fill={a} />
        <path d="M-34 4l6 13M-12 9l3 14M12 9l-3 14M34 4l-6 13" {...line(c, 4)} />
      </g>
      <g transform="translate(276 124) rotate(14)">
        <path d="M-72 12Q-70-64 0-64T72 12Q0 38-72 12z" fill={b} stroke={c} strokeWidth="6" />
        <path d="M-40 5l7 15M-14 11l3 16M14 11l-3 16M40 5l-7 15" {...line(a, 4)} />
      </g>
      <g transform="translate(168 98) rotate(-8)">
        <path d="M-90 14Q-88-78 0-78T90 14Q0 46-90 14z" fill={a} stroke={c} strokeWidth="6" />
        <path d="M-60 6l9 16M-31 13l6 18M0 15v20M31 13l-6 18M60 6l-9 16" {...line(c, 4)} />
      </g>
      <g transform="translate(72 256) rotate(-18)">
        <path d="M-44 8Q-42-38 0-38T44 8Q0 24-44 8z" fill={b} stroke={c} strokeWidth="5" />
      </g>
      <path d="M120 300q80-50 160 0z" fill={a} />
    </>
  ),
  "solar-service": (
    <>
      <circle cx="318" cy="70" r="36" fill={sun} />
      <path
        d="M318 14v-10M318 136v-10M262 70h-10M384 70h-10M278 30l-7-7M358 30l7-7M278 110l-7 7M358 110l7 7"
        {...line(sun, 8)}
      />
      <path d="M96 268l28-44M286 268l-22-44" {...line(b, 12)} />
      <path d="M84 84h196q8 0 11 8l45 128q3 10-7 10H40q-10 0-8-10L74 92q2-8 10-8z" fill={a} />
      <path d="M62 130h242M46 178h275M138 84l-22 146M182 84l2 146M228 84l26 146" {...line(c, 5)} />
      <path d="M86 96h40l-5 28H76z" fill={b} />
      <path d="M10 272h380" {...line(a, 12)} />
    </>
  ),
  "masala-unit": (
    <>
      <circle cx="200" cy="150" r="140" fill={a} />
      <circle cx="200" cy="150" r="128" {...line(c, 4)} />
      {bowls.map(([x, y, ground, spice]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <circle r="37" fill={ground} />
          {spice}
        </g>
      ))}
      <circle cx="200" cy="150" r="37" fill={c} />
      <circle cx="200" cy="150" r="24" fill={a} />
      <path d="M186 146q14-14 28 0M190 158q10-8 20 0" {...line(c, 4)} />
    </>
  ),
  "goat-farming": (
    <>
      <path d="M168 84Q150 20 92 22q38 18 44 78zM232 84q18-64 76-62-38 18-44 78z" fill={b} />
      <path d="M112 38l14-8M126 58l16-10M288 38l-14-8M274 58l-16-10" {...line(c, 4)} />
      <path
        d="M146 100Q70 92 52 196q-2 26 18 22 48-14 82-76zM254 100q76-8 94 96 2 26-18 22-48-14-82-76z"
        fill={a}
      />
      <path d="M134 118q-44 14-58 78M266 118q44 14 58 78" {...line(c, 5)} />
      <path d="M136 108q6-44 64-44t64 44q4 50-22 108-10 34-42 34t-42-34q-26-58-22-108z" fill={a} />
      <path d="M188 66h24l8 74q-4 34-20 34t-20-34z" fill={b} />
      <path d="M186 64q14-26 28 0l-4 24-10-10-10 10z" fill={c} />
      <ellipse cx="160" cy="128" rx="14" ry="11" fill={b} />
      <ellipse cx="240" cy="128" rx="14" ry="11" fill={b} />
      <rect x="151" y="125" width="18" height="6" rx="3" fill={c} />
      <rect x="231" y="125" width="18" height="6" rx="3" fill={c} />
      <path
        d="M184 206q-6 2-8-4M216 206q6 2 8-4M200 216v12M200 228q-12 10-22 2M200 228q12 10 22 2"
        {...line(c, 5)}
      />
      <path d="M182 246q18 10 36 0-2 34-18 48-16-14-18-48z" fill={b} />
    </>
  ),
  "cold-pressed-oil": (
    <>
      <path d="M168 142L238 22" {...line(b, 22)} />
      <path d="M40 40h210" {...line(a, 16)} />
      <path d="M52 40v88" {...line(a, 8)} />
      <rect x="28" y="122" width="48" height="42" rx="6" fill={a} />
      <path d="M78 146h180l-24 96q-4 14-18 14h-96q-14 0-18-14z" fill={a} />
      <ellipse cx="168" cy="146" rx="90" ry="22" fill={b} />
      <ellipse cx="168" cy="146" rx="66" ry="13" fill={c} />
      <path d="M176 142l18-32" {...line(b, 22)} />
      <path d="M96 184h144M104 218h128" {...line(c, 5)} />
      <rect x="92" y="256" width="152" height="24" rx="6" fill={a} />
      <path d="M240 196h44q12 0 12 12" {...line(b, 12)} />
      <path d="M296 218q-11 15 0 20 11-5 0-20z" fill={b} />
      <path d="M314 160h34v26q24 10 24 34v50q0 12-12 12h-58" fill="none" />
      <path d="M318 246h-44v24q0 12 12 12h20q12 0 12-12z" fill={a} />
      <rect x="340" y="140" width="28" height="18" rx="4" fill={b} />
      <path d="M342 162h24v18q18 8 18 30v60q0 12-12 12h-36q-12 0-12-12v-60q0-22 18-30z" fill={a} />
      <path d="M336 218h36v44h-36z" fill={b} />
    </>
  ),
  "drone-spraying": (
    <>
      <g {...line(b, 7)} strokeDasharray="2 15">
        <path d="M112 128L88 222M136 128l-8 94M264 128l8 94M288 128l24 94" />
        <path d="M184 156l-6 66M216 156l6 66" />
      </g>
      <path d="M72 82h256" {...line(a, 12)} />
      <path d="M72 82V60M328 82V60M136 82V66M264 82V66" {...line(a, 10)} />
      <ellipse cx="72" cy="54" rx="58" ry="8" fill={b} />
      <ellipse cx="328" cy="54" rx="58" ry="8" fill={b} />
      <ellipse cx="200" cy="36" rx="58" ry="8" fill={b} />
      <path d="M200 60V40" {...line(a, 10)} />
      <path d="M150 74q0-20 20-20h60q20 0 20 20v22q0 14-14 14h-72q-14 0-14-14z" fill={a} />
      <circle cx="200" cy="82" r="13" fill={c} />
      <circle cx="200" cy="82" r="6" fill={b} />
      <path d="M168 114h64l-8 34h-48z" fill={b} />
      <path d="M96 118h208" {...line(a, 7)} />
      <path d="M96 118v8M304 118v8M136 118v8M264 118v8" {...line(a, 10)} />
      <path d="M0 300q200-86 400 0z" fill="var(--crop, var(--a))" />
      <g fill="var(--crop, var(--a))">
        {[40, 92, 146, 200, 254, 308, 360].map((x) => {
          const y = 252 + Math.abs(x - 200) * 0.14;
          return <path key={x} d={`M${x} ${y + 24}q-26-10-22-38 22 4 22 26 0-22 22-26 4 28-22 38z`} />;
        })}
      </g>
      <path d="M200 262v38M146 268l-34 32M254 268l34 32M92 276l-58 24M308 276l58 24" {...line(c, 5)} />
    </>
  ),
  "agri-tourism": (
    <>
      <circle cx="84" cy="80" r="44" fill={sun} />
      <path d="M4 262Q62 128 138 178 226 88 372 262z" fill={a} />
      <path d="M148 162h152v98H148z" fill={b} />
      <path d="M170 96h108l50 72H120z" fill={d} stroke={c} strokeWidth="6" strokeLinejoin="round" />
      <path d="M146 142h156M164 118h120M196 98l-14 68M224 98v68M252 98l14 68" {...line(c, 4)} />
      <path d="M208 260v-52q0-16 16-16t16 16v52z" fill={a} />
      <path d="M164 196h28v26h-28zM256 196h28v26h-28z" fill={a} />
      <circle cx="78" cy="220" r="40" fill={c} />
      <circle cx="78" cy="220" r="36" {...line(b, 8)} />
      <circle cx="78" cy="220" r="9" fill={b} />
      <path d="M78 186v68M44 220h68M54 196l48 48M102 196l-48 48" {...line(b, 5)} />
      <path d="M352 260q6-50-2-98" {...line(b, 9)} />
      <path
        d="M350 164q-30-22-46 6 26-6 46-6zM350 164q24-30 44-4-24-4-44 4zM350 164q-10-40-40-36 12 26 40 36zM350 164q6-42 34-40-8 30-34 40z"
        fill={b}
      />
      <path d="M10 266h380" {...line(a, 12)} />
    </>
  ),
};

/** `view` crops the drawing to part of its 400 by 300 canvas. */
export function Art({
  slug,
  className,
  view = "0 0 400 300",
}: {
  slug: string;
  className?: string;
  view?: string;
}) {
  return (
    <svg viewBox={view} className={className} aria-hidden="true" focusable="false">
      {drawings[slug]}
    </svg>
  );
}
