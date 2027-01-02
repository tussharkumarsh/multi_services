import { ViewTransition, type ReactNode } from "react";

/* One drawing per service, on a 240 x 160 board. Plain shapes keep each under a kilobyte.
   a: light, b: accent, c: dark, taken from the tile's tone. */
const a = "var(--art-a)", b = "var(--art-b)", c = "var(--art-c)", w = "#fff";

const art: Record<string, ReactNode> = {
  "train-status": (
    <>
      <path d="M0 142h240" stroke={a} strokeWidth="5" />
      <path className="a-track" d="M-24 142v12M8 142v12M40 142v12M72 142v12M104 142v12M136 142v12M168 142v12M200 142v12M232 142v12" stroke={a} strokeWidth="6" opacity=".55" />
      <g className="a-ride">
      <path d="M0 48h148c40 0 68 34 78 66 4 12-4 20-16 20H0z" fill={w} />
      <path d="M0 98h217c5 6 8 11 9 16 4 12-4 20-16 20H0z" fill={b} />
      <path d="M150 60c25 1 43 17 54 34h-44c-6 0-10-4-10-10z" fill={c} />
      <path d="M14 62h26v24H14zM52 62h26v24H52zM90 62h26v24H90z" fill={c} />
      <path d="M0 110h200" stroke={w} strokeWidth="4" />
      <circle cx="207" cy="116" r="6" fill={w} />
      <path d="M22 134h40v8H22zM120 134h40v8h-40z" fill={c} />
      </g>
    </>
  ),
  weather: (
    <>
      <circle cx="158" cy="58" r="36" fill={b} />
      <path className="a-spin" d="M158 6v10M158 100v10M106 58h10M200 58h10M121 21l8 8M195 21l-8 8" stroke={b} strokeWidth="7" strokeLinecap="round" />
      <path className="a-drift" d="M66 118a30 30 0 0 1 4-60 42 42 0 0 1 80 8 27 27 0 0 1 4 52z" fill={w} />
      <g className="a-rain" stroke={c} strokeWidth="7" strokeLinecap="round"><path d="M76 130l-7 18" /><path d="M106 130l-7 18" /><path d="M136 130l-7 18" /></g>
    </>
  ),
  "pin-code": (
    <>
      <path d="M22 92l62-22 66 22 68-22v66l-68 22-66-22-62 22z" fill={w} />
      <path d="M84 70v66M150 92v66" stroke={a} strokeWidth="4" />
      <path className="a-dash" d="M36 124c30-22 50 10 78-8s56-6 88-22" fill="none" stroke={c} strokeWidth="5" strokeDasharray="2 12" strokeLinecap="round" />
      <g className="a-hop">
      <path d="M128 112C100 82 92 66 92 48a36 36 0 0 1 72 0c0 18-8 34-36 64z" fill={b} />
      <circle cx="128" cy="47" r="14" fill={w} />
      </g>
    </>
  ),
  "gold-silver-rate": (
    <>
      <path d="M22 148l14-42h78l14 42zM126 148l14-42h78l14 42z" fill={b} />
      <g className="a-drop">
        <path d="M74 100l14-42h78l14 42z" fill={b} />
        <path d="M88 58h78l-8 14H96z" fill={a} />
      </g>
      <path d="M36 106h78l-8 14H44zM140 106h78l-8 14h-62z" fill={a} />
      <path className="a-blink" d="M196 18l5 15 15 5-15 5-5 15-5-15-15-5 15-5z" fill={c} />
      <path className="a-blink late" d="M46 46l4 11 11 4-11 4-4 11-4-11-11-4 11-4z" fill={c} />
    </>
  ),
  currency: (
    <>
      <g className="a-flip">
      <circle cx="92" cy="88" r="58" fill={b} />
      <circle cx="92" cy="88" r="46" fill="none" stroke={c} strokeWidth="4" />
      <path d="M72 64h40M72 80h40M78 64c28 0 28 32 0 32h-6l32 26" fill="none" stroke={c} strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
      </g>
      <g className="a-flip late">
      <circle cx="176" cy="100" r="46" fill={w} />
      <circle cx="176" cy="100" r="36" fill="none" stroke={c} strokeWidth="4" />
      <path d="M190 88c-4-8-28-9-28 3s29 7 29 19-26 12-30 2M176 74v52" fill="none" stroke={c} strokeWidth="7" strokeLinecap="round" />
      </g>
    </>
  ),
  "ifsc-code": (
    <>
      <path d="M120 24l92 38H28z" fill={c} />
      <g className="a-coin"><circle cx="120" cy="12" r="11" fill={b} /><path d="M120 6v12" stroke={c} strokeWidth="3" /></g>
      <path d="M36 66h168v12H36zM28 136h184v14H28z" fill={c} />
      <path d="M48 82h20v50H48zM90 82h20v50H90zM130 82h20v50h-20zM172 82h20v50h-20z" fill={w} />
    </>
  ),
  translate: (
    <>
      <g className="a-talk">
      <path d="M34 14h84a16 16 0 0 1 16 16v48a16 16 0 0 1-16 16H66l-26 22V94h-6a16 16 0 0 1-16-16V30a16 16 0 0 1 16-16z" fill={w} />
      <text x="76" y="74" textAnchor="middle" fontSize="54" fontWeight="800" fill={c} style={{ fontFamily: "var(--deva)" }}>अ</text>
      </g>
      <g className="a-talk late">
      <path d="M126 58h78a16 16 0 0 1 16 16v44a16 16 0 0 1-16 16h-4v20l-26-20h-48a16 16 0 0 1-16-16V74a16 16 0 0 1 16-16z" fill={b} />
      <text x="165" y="114" textAnchor="middle" fontSize="50" fontWeight="800" fill={c}>A</text>
      </g>
    </>
  ),
  wikipedia: (
    <>
      <circle cx="120" cy="76" r="60" fill={w} />
      <path d="M60 76h120M120 16v120M72 42c30 16 66 16 96 0M72 110c30-16 66-16 96 0" fill="none" stroke={c} strokeWidth="4" />
      <ellipse className="a-globe" cx="120" cy="76" rx="28" ry="60" fill="none" stroke={c} strokeWidth="4" />
      <path d="M176 22a78 78 0 0 1 0 108" fill="none" stroke={b} strokeWidth="8" strokeLinecap="round" />
      <path d="M120 142v10M86 154h68" stroke={b} strokeWidth="8" strokeLinecap="round" />
    </>
  ),
  dictionary: (
    <>
      <path d="M120 44C96 24 58 22 22 30v98c36-8 74-6 98 14 24-20 62-22 98-14V30c-36-8-74-6-98 14z" fill={w} />
      <path d="M120 44v98" stroke={a} strokeWidth="5" />
      <path className="a-page" d="M120 44c24-20 62-22 98-14v98c-36-8-74-6-98 14z" fill={a} />
      <path d="M42 54c18-3 38-1 58 8M42 76c18-3 38-1 58 8M42 98c18-3 38-1 58 8M140 84c20-9 40-11 58-8M140 106c20-9 40-11 58-8" fill="none" stroke={c} strokeWidth="5" strokeLinecap="round" />
      <path className="a-flap" d="M160 22h28v46l-14-12-14 12z" fill={b} />
    </>
  ),
  holidays: (
    <>
      <g className="a-flame">
      <path d="M120 12c20 24 28 38 28 52a28 28 0 0 1-56 0c0-14 8-28 28-52z" fill={b} />
      <path d="M120 44c9 11 12 17 12 24a12 12 0 0 1-24 0c0-7 3-13 12-24z" fill={w} />
      </g>
      <path d="M30 88h180c-6 36-42 58-90 58S36 124 30 88z" fill={c} />
      <path d="M44 106h152" stroke={b} strokeWidth="7" strokeDasharray="1 17" strokeLinecap="round" />
      <path d="M92 146h56l8 10H84z" fill={c} />
      <path className="a-blink" d="M28 40l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" fill={b} />
      <path className="a-blink late" d="M206 26l4 11 11 4-11 4-4 11-4-11-11-4 11-4z" fill={b} />
    </>
  ),
  radio: (
    <>
      <path d="M66 46L172 8" stroke={c} strokeWidth="6" strokeLinecap="round" />
      <path className="a-blink" d="M188 2a18 18 0 0 1 4 22M202-4a32 32 0 0 1 6 36" fill="none" stroke={b} strokeWidth="5" strokeLinecap="round" />
      <rect x="24" y="44" width="192" height="106" rx="16" fill={w} />
      <circle cx="80" cy="97" r="36" fill={c} />
      <circle className="a-beat" cx="80" cy="97" r="20" fill={b} />
      <circle cx="80" cy="97" r="7" fill={w} />
      <rect x="132" y="62" width="68" height="30" rx="5" fill={a} />
      <path className="a-tune" d="M166 62v30" stroke={b} strokeWidth="5" />
      <circle cx="146" cy="120" r="12" fill={b} /><circle cx="186" cy="120" r="12" fill={b} />
    </>
  ),
  earthquakes: (
    <>
      <path className="a-pulse" pathLength="100" d="M0 74h52l12-22 14 54 16-92 18 124 16-90 14 40 10-14h88" fill="none" stroke={b} strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
      <path className="a-shake" d="M0 132l70-6 16 12 22-20 20 18 24-10 88 6v28H0z" fill={w} />
    </>
  ),
  "qr-code": (
    <>
      <rect x="66" y="4" width="108" height="170" rx="16" fill={c} />
      <rect x="76" y="20" width="88" height="130" rx="4" fill={w} />
      <path d="M84 34h28v28H84zM128 34h28v28h-28zM84 78h28v28H84z" fill={c} />
      <path d="M92 42h12v12H92zM136 42h12v12h-12zM92 86h12v12H92z" fill={w} />
      <path d="M118 34h6v14h-6zM118 56h6v12h-6zM128 70h10v10h-10zM146 70h10v18h-10zM128 88h10v18h-10zM144 96h12v10h-12zM118 78h6v10h-6zM84 68h14v6H84z" fill={c} />
      <path className="a-scan" d="M54 84h132" stroke={b} strokeWidth="7" strokeLinecap="round" />
    </>
  ),
  "live-score": (
    <>
      <path d="M164 52h9v98h-9zM183 52h9v98h-9zM202 52h9v98h-9z" fill={w} />
      <path className="a-hop" d="M162 40h24v9h-24zM188 40h24v9h-24z" fill={c} />
      <g className="a-swing">
        <path d="M98 6l14 6-16 38-14-6z" fill={c} />
        <path d="M80 40l24 10-34 92c-4 9-30-1-26-11z" fill={b} />
        <path d="M89 52L55 134" stroke={w} strokeWidth="4" strokeLinecap="round" opacity=".7" />
      </g>
      <g className="a-ball"><circle cx="128" cy="112" r="15" fill={c} /><path d="M118 102c7 6 7 14 0 20" fill="none" stroke={w} strokeWidth="3" /></g>
    </>
  ),
  quiz: (
    <>
      <path d="M40 60l96-26 26 96-96 26z" fill={a} />
      <g className="a-talk">
      <rect x="78" y="14" width="104" height="126" rx="14" fill={w} />
      <path d="M112 58c0-26 38-24 36 0-1 15-18 14-18 32" fill="none" stroke={c} strokeWidth="12" strokeLinecap="round" />
      <circle cx="130" cy="112" r="8" fill={c} />
      </g>
      <path className="a-blink" d="M206 20l5 14 14 5-14 5-5 14-5-14-14-5 14-5z" fill={b} />
      <path className="a-blink late" d="M36 14l4 11 11 4-11 4-4 11-4-11-11-4 11-4z" fill={b} />
    </>
  ),
  "ev-charging": (
    <>
      <path d="M0 148h240" stroke={a} strokeWidth="6" />
      <path d="M22 26a10 10 0 0 1 10-10h40a10 10 0 0 1 10 10v119H22z" fill={c} />
      <path d="M32 28h40v28H32z" fill={w} />
      <path className="a-blink" d="M56 68L38 98h13l-5 24 21-32H53z" fill={b} />
      <path d="M82 60c26 0 14 56 40 54" fill="none" stroke={c} strokeWidth="6" strokeLinecap="round" />
      <path className="a-dash" d="M82 60c26 0 14 56 40 54" fill="none" stroke={b} strokeWidth="4" strokeDasharray="2 12" strokeLinecap="round" />
      <g className="a-ride">
        <path d="M116 104l16-30c3-5 7-8 13-8h38c6 0 10 2 14 7l20 27 12 4c5 2 7 5 7 10v20H116z" fill={w} />
        <path d="M134 100l11-20c1-2 3-3 5-3h12v23zM170 77h12c3 0 5 1 7 4l13 19h-32z" fill={c} />
      </g>
      <circle cx="144" cy="134" r="14" fill={c} /><circle cx="208" cy="134" r="14" fill={c} />
      <circle cx="144" cy="134" r="5" fill={w} /><circle cx="208" cy="134" r="5" fill={w} />
    </>
  ),
  "mandi-bhav": (
    <>
      <g className="a-hop"><circle cx="86" cy="70" r="26" fill="#d9402b" /><path d="M86 48l-12-7M86 48l12-7M86 48V36" stroke="#2f7d3b" strokeWidth="6" strokeLinecap="round" /></g>
      <g className="a-hop late"><circle cx="152" cy="68" r="27" fill="#a8447c" /><path d="M152 41c-14 14-14 40 0 54M152 41c14 14 14 40 0 54M152 41V26" fill="none" stroke={w} strokeWidth="3" /></g>
      <path d="M103 88c-6-22 6-44 18-54 12 10 22 32 16 54z" fill="#4f9d4a" />
      <path d="M34 82h172l-10 70H44z" fill={b} />
      <path d="M38 98h164M41 118h158M44 138h152" stroke={c} strokeWidth="4" />
      <path d="M30 78h180v12H30z" fill={c} />
    </>
  ),
  msp: (
    <>
      <g className="a-sway"><path d="M70 156C72 116 70 80 64 40" fill="none" stroke={c} strokeWidth="5" strokeLinecap="round" />
        <path d="M64 42c-10-12-8-24 0-34 8 10 10 22 0 34zM66 62c-18-2-24-12-26-24 14 2 24 10 26 24zM66 62c14-6 18-16 16-28-12 6-18 16-16 28zM68 86c-18-2-26-12-28-24 16 2 26 10 28 24zM68 86c14-6 20-16 18-28-14 6-20 16-18 28zM70 110c-18-2-26-12-28-24 16 2 26 10 28 24zM70 110c14-6 20-16 18-28-14 6-20 16-18 28z" fill={b} /></g>
      <g className="a-flip">
      <circle cx="160" cy="88" r="56" fill={w} />
      <circle cx="160" cy="88" r="45" fill="none" stroke={c} strokeWidth="4" />
      <path d="M141 65h38M141 80h38M147 65c27 0 27 31 0 31h-6l31 25" fill="none" stroke={c} strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
      </g>
    </>
  ),
  calculator: (
    <>
      <rect x="62" y="6" width="98" height="146" rx="14" fill={c} />
      <rect x="74" y="20" width="74" height="30" rx="5" fill={w} />
      <path className="a-tune" d="M112 28v14" stroke={b} strokeWidth="5" strokeLinecap="round" />
      <path d="M76 62h18v18H76zM102 62h18v18h-18zM76 88h18v18H76zM102 88h18v18h-18zM76 114h18v24H76zM102 114h18v24h-18z" fill={a} />
      <path className="a-blink" d="M128 62h18v44h-18z" fill={b} />
      <path d="M128 114h18v24h-18z" fill={w} />
      <g className="a-flip"><circle cx="182" cy="112" r="34" fill={b} /><path d="M170 98h24M170 107h24M174 98c16 0 16 19 0 19h-4l19 15" fill="none" stroke={c} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" /></g>
    </>
  ),
  "photo-resize": (
    <>
      <path d="M40 34V14h20M200 34V14h-20M40 126v20h20M200 126v20h-20" fill="none" stroke={c} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <g className="a-shrink">
        <rect x="62" y="24" width="116" height="112" rx="10" fill={w} />
        <rect x="72" y="34" width="96" height="78" rx="4" fill={a} />
        <circle cx="120" cy="64" r="17" fill={c} />
        <path d="M88 112c0-20 14-28 32-28s32 8 32 28z" fill={c} />
        <path d="M96 124h48" stroke={b} strokeWidth="7" strokeLinecap="round" />
      </g>
    </>
  ),
  "pdf-tools": (
    <>
      <g className="a-join"><path d="M34 22h56l22 22v92H34z" fill={w} /><path d="M90 22l22 22H90z" fill={a} /><path d="M48 62h46M48 78h50M48 94h36" stroke={a} strokeWidth="6" strokeLinecap="round" /></g>
      <g className="a-join back"><path d="M128 34h56l22 22v92h-78z" fill={c} /><path d="M184 34l22 22h-22z" fill={b} /><path d="M142 76h48M142 92h50M142 108h34" stroke={w} strokeWidth="6" strokeLinecap="round" /></g>
      <g className="a-blink"><circle cx="120" cy="84" r="19" fill={b} /><path d="M120 75v18M111 84h18" stroke={w} strokeWidth="5" strokeLinecap="round" /></g>
    </>
  ),
  "land-area": (
    <>
      <path d="M18 98l66-28 64 22 74-30v66l-74 30-64-24-66 24z" fill="#8fce86" />
      <path d="M84 70l64 22v66l-64-24z" fill="#5fae5c" />
      <path d="M32 104l38-16M32 120l38-15M32 135l38-15M162 100l46-18M162 118l46-19M162 135l46-18" stroke={w} strokeWidth="4" strokeLinecap="round" opacity=".75" />
      <path className="a-dash" d="M84 70l64 22v66l-64-24z" fill="none" stroke={c} strokeWidth="5" strokeDasharray="8 6" />
      <g className="a-hop"><path d="M116 98V34" stroke={c} strokeWidth="6" strokeLinecap="round" /><path d="M118 32l38 13-38 14z" fill={b} /></g>
    </>
  ),
  panchang: (
    <>
      <rect x="44" y="24" width="122" height="124" rx="14" fill={w} />
      <path d="M58 24h94a14 14 0 0 1 14 14v18H44V38a14 14 0 0 1 14-14z" fill={c} />
      <path d="M74 12v24M136 12v24" stroke={b} strokeWidth="9" strokeLinecap="round" />
      <path className="a-beat" d="M116 72a32 32 0 1 0 14 50 27 27 0 0 1-14-50z" fill={c} />
      <path className="a-spin" d="M186 52v12M186 120v12M146 92h12M214 92h12M158 64l8 8M206 112l8 8M214 64l-8 8M166 112l-8 8" stroke={b} strokeWidth="7" strokeLinecap="round" />
      <circle cx="186" cy="92" r="20" fill={b} />
    </>
  ),
  sunrise: (
    <>
      <path className="a-beat" d="M120 14v16M62 36l11 12M178 36l-11 12M36 88h16M188 88h16" stroke={b} strokeWidth="8" strokeLinecap="round" />
      <path d="M72 104a48 48 0 0 1 96 0z" fill={b} />
      <path d="M14 104h212v12H14z" fill={c} />
      <path className="a-drift" d="M52 128h60M134 128h44M84 144h72" stroke={a} strokeWidth="7" strokeLinecap="round" />
      <path className="a-drift" d="M22 76a13 13 0 0 1 24-7 11 11 0 0 1 16 10v3H22z" fill={w} />
      <path d="M190 62q8-9 15 0 7-9 15 0" fill="none" stroke={c} strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  "on-this-day": (
    <>
      <path d="M26 44q46-20 94 6 48-26 94-6v92q-46-18-94 8-48-26-94-8z" fill={w} />
      <path d="M120 50v94" stroke={c} strokeWidth="6" strokeLinecap="round" />
      <path d="M46 66q28-8 54 4M46 86q28-8 54 4M46 106q28-8 54 4" fill="none" stroke={a} strokeWidth="7" strokeLinecap="round" />
      <circle cx="172" cy="84" r="36" fill={c} />
      <circle cx="172" cy="84" r="26" fill={w} />
      <path className="a-blink" d="M172 68v17l-11 8" fill="none" stroke={c} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path className="a-hop" d="M140 22l-14 12 16 9" fill="none" stroke={b} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M130 34q34-18 64 4" fill="none" stroke={b} strokeWidth="8" strokeLinecap="round" />
    </>
  ),
  "mutual-fund": (
    <>
      <path d="M24 108h30v42H24zM70 86h30v64H70zM116 62h30v88h-30z" fill={w} />
      <path d="M162 92h30v58h-30z" fill={a} />
      <path d="M14 150h200" stroke={c} strokeWidth="7" strokeLinecap="round" />
      <path className="a-pulse" pathLength="100" d="M26 80l46-26 30 12 54-46" fill="none" stroke={c} strokeWidth="8" strokeLinejoin="round" strokeLinecap="round" />
      <g className="a-flip"><circle cx="188" cy="48" r="36" fill={b} /><path d="M175 33h26M175 43h26M179 33c18 0 18 20 0 20h-4l21 17" fill="none" stroke={c} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" /></g>
    </>
  ),
  "hsn-code": (
    <>
      <g className="a-sway">
        <path d="M40 74l46-50h112a12 12 0 0 1 12 12v76a12 12 0 0 1-12 12H86z" fill={w} />
        <circle cx="76" cy="74" r="9" fill={c} />
        <path d="M108 44v44M120 44v44M128 44v44M142 44v44M150 44v44M164 44v44M172 44v44M186 44v44" stroke={c} strokeWidth="5" />
        <path d="M106 104h82" stroke={a} strokeWidth="8" strokeLinecap="round" />
      </g>
      <path d="M68 74C40 74 28 92 30 120" fill="none" stroke={c} strokeWidth="5" strokeLinecap="round" />
      <g className="a-hop"><circle cx="184" cy="124" r="28" fill={b} /><path d="M173 135l22-22" stroke={c} strokeWidth="6" strokeLinecap="round" /><circle cx="174" cy="115" r="5" fill={c} /><circle cx="194" cy="133" r="5" fill={c} /></g>
    </>
  ),
  nearby: (
    <>
      <ellipse cx="120" cy="132" rx="96" ry="22" fill={w} />
      <ellipse className="a-beat" cx="120" cy="132" rx="58" ry="13" fill={a} />
      <path d="M26 74h44v56H26zM170 62h44v68h-44z" fill={a} />
      <path d="M36 86h8v10h-8zM52 86h8v10h-8zM36 106h8v10h-8zM52 106h8v10h-8zM180 74h8v10h-8zM196 74h8v10h-8zM180 94h8v10h-8zM196 94h8v10h-8z" fill={w} />
      <g className="a-hop">
        <path d="M120 130C88 96 78 78 78 56a42 42 0 0 1 84 0c0 22-10 40-42 74z" fill={c} />
        <circle cx="120" cy="56" r="28" fill={w} />
        <path d="M120 40v32M104 56h32" stroke={b} strokeWidth="11" strokeLinecap="round" />
      </g>
    </>
  ),
  restaurants: (
    <>
      <path className="a-steam" d="M92 34c-10-10 10-16 0-28M120 34c-10-10 10-16 0-28M148 34c-10-10 10-16 0-28" fill="none" stroke={b} strokeWidth="6" strokeLinecap="round" />
      <g className="a-lid"><path d="M52 108c0-40 30-62 68-62s68 22 68 62z" fill={w} /><circle cx="120" cy="42" r="9" fill={c} /><path d="M72 96c4-20 16-30 32-34" fill="none" stroke={a} strokeWidth="6" strokeLinecap="round" /></g>
      <path d="M34 112h172c-4 22-20 32-40 32H74c-20 0-36-10-40-32z" fill={c} />
      <path d="M30 106h180v10H30z" fill={b} />
    </>
  ),
};

export const Icon = ({ slug }: { slug: string }) => <svg className="art" viewBox="0 0 240 160" aria-hidden="true">{art[slug]}</svg>;

/** The drawing that flies from the home board to the service page. Only one per service on a page. */
export const Art = ({ slug }: { slug: string }) => (
  <ViewTransition name={`art-${slug}`} share="morph" default="none"><Icon slug={slug} /></ViewTransition>
);
