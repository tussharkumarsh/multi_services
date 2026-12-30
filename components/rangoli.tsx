import { Art } from "./art";

/* Each ring turns on its own (outer group) and opens when the drawing changes (inner group). */
const spin = (n: number, shape: (key: number, turn: string) => React.ReactNode, off = 0) =>
  Array.from({ length: n }, (_, i) => shape(i, `rotate(${(360 / n) * (i + off)})`));
const petal = (from: number, to: number, w: number) => {
  const mid = (from + to) / 2;
  return `M0 ${-from}C${-w} ${-mid} ${-w} ${-to + 14} 0 ${-to}C${w} ${-to + 14} ${w} ${-mid} 0 ${-from}Z`;
};
const lotus = petal(110, 196, 34), leaf = petal(150, 226, 20), bud = petal(100, 150, 17);

/** The doorstep pattern behind the chosen job's picture. Its colours come from the tone around it. */
export function Rangoli({ slug }: { slug: string }) {
  return (
    <div className="rangoli" aria-hidden="true">
      <svg viewBox="-260 -260 520 520" key={slug}>
        <g className="r-slow"><g className="r-open r4">
          {spin(48, (i, t) => <circle key={i} cy="-246" r={i % 2 ? 4 : 7} transform={t} fill={i % 2 ? "var(--art-c)" : "var(--art-b)"} />)}
        </g></g>
        <g className="r-back"><g className="r-open r3">
          {spin(12, (i, t) => <path key={i} d={leaf} transform={t} fill="var(--art-b)" />, .5)}
        </g></g>
        <g className="r-slow"><g className="r-open r2">
          {spin(12, (i, t) => <g key={i} transform={t}><path d={lotus} fill="var(--art-a)" /><path d={petal(118, 176, 15)} fill="#fff" /></g>)}
        </g></g>
        <g className="r-back"><g className="r-open r1">
          {spin(24, (i, t) => <path key={i} d={bud} transform={t} fill="var(--art-c)" />)}
        </g></g>
        <circle r="124" fill="#fff" /><circle r="112" fill="var(--bg)" />
        <circle r="104" fill="none" stroke="var(--art-b)" strokeWidth="3" strokeDasharray="1 9" strokeLinecap="round" />
      </svg>
      <Art key={slug} slug={slug} />
    </div>
  );
}
