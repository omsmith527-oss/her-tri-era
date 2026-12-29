import leopard from '../doodles/leopard.json'
import { colors } from '../tokens'

/** Full-bleed leopard print for a 1080 x 1350 post. */
export function Leopard() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1080 1350"
      style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: 1350 }}
    >
      {leopard.spots.map(([cx, cy, rx, ry], i) => (
        <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill={colors.bubblegum} />
      ))}
      <g fill="none" stroke={colors.black} strokeLinecap="round">
        {leopard.strokes.map(([width, d], i) => (
          <path key={i} d={String(d)} strokeWidth={width} />
        ))}
      </g>
    </svg>
  )
}
