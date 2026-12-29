import { colors, type BrandColor } from '../tokens'

/** Hand-cut star outlines, each slightly different. */
export const starShapes = [
  '48.3,6.1 62.1,34.6 90.1,39.7 71.4,57.4 76.6,86.2 48.6,72.6 21.6,87.4 31.4,57.7 4.1,36.1 37.3,34.4',
  '48.4,9.8 61.2,36.1 91.6,35.6 70.4,60.0 74.1,87.9 49.9,71.9 26.7,87.3 29.0,59.8 5.0,35.1 39.1,35.6',
  '50.8,4.5 63.9,34.4 97.1,38.4 70.0,57.1 75.1,91.5 48.9,71.3 24.6,87.3 29.9,58.4 8.1,41.5 36.3,34.3',
  '52.0,3.8 61.7,35.9 93.5,34.4 70.7,58.6 78.8,90.1 50.7,73.9 22.5,87.4 29.5,58.5 5.7,39.7 39.0,35.4',
  '48.9,9.4 61.6,36.7 92.3,38.5 70.2,57.2 78.7,86.6 51.2,71.2 22.1,91.3 31.6,59.1 3.4,35.9 38.2,35.4',
  '48.1,2.7 61.7,33.9 90.5,36.2 68.3,59.4 75.8,89.1 50.1,72.8 23.3,92.2 31.6,59.2 7.7,41.3 36.7,34.1',
]

/** [color, left, top, size, rotation in degrees] */
export type StarSpec = [color: BrandColor, left: number, top: number, size: number, rotate: number]

/** Scatters stars, using a different outline for each one in turn. */
export function Stars({ items }: { items: StarSpec[] }) {
  return items.map(([color, left, top, size, rotate], i) => (
    <svg
      key={i}
      aria-hidden="true"
      viewBox="0 0 100 100"
      style={{ position: 'absolute', left, top, width: size, height: size, transform: `rotate(${rotate}deg)` }}
    >
      <polygon
        fill={colors[color]}
        stroke={colors[color]}
        strokeWidth={5}
        strokeLinejoin="round"
        points={starShapes[i % starShapes.length]}
      />
    </svg>
  ))
}
