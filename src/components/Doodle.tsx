import arrow1 from '../doodles/arrow-1.json'
import arrow2 from '../doodles/arrow-2.json'
import arrow3 from '../doodles/arrow-3.json'
import asterisk from '../doodles/asterisk.json'
import bowClassic from '../doodles/bow-classic.json'
import bowLoose from '../doodles/bow-loose.json'
import bowTilted from '../doodles/bow-tilted.json'
import heart from '../doodles/heart.json'
import smile from '../doodles/smile.json'
import squiggle from '../doodles/squiggle.json'
import star from '../doodles/star.json'
import sun from '../doodles/sun.json'
import xoxo from '../doodles/xoxo.json'
import { colors, type BrandColor } from '../tokens'
import type { Place } from './place'

export type Drawing = { viewBox: string; ink: string; fill?: string }

export const drawings = {
  arrow1, arrow2, arrow3, asterisk, bowClassic, bowLoose, bowTilted,
  heart, smile, squiggle, star, sun, xoxo,
} satisfies Record<string, Drawing>

type Props = {
  name: keyof typeof drawings
  /** Line color. */
  ink: BrandColor
  /** Inside color. Only the bows have one. */
  fill?: BrandColor
  /** Thickens the drawn line, in drawing units. */
  weight?: number
  rotate?: number
} & Place

/** A scanned hand drawing. */
export function Doodle({ name, ink, fill, weight = 0, rotate = 0, ...place }: Props) {
  const drawing: Drawing = drawings[name]
  return (
    <svg
      aria-hidden="true"
      viewBox={drawing.viewBox}
      style={{ position: 'absolute', ...place, transform: `rotate(${rotate}deg)` }}
    >
      {drawing.fill && fill && <path fill={colors[fill]} d={drawing.fill} />}
      <path
        fill={colors[ink]}
        fillRule="evenodd"
        stroke={colors[ink]}
        strokeWidth={weight}
        strokeLinejoin="round"
        d={drawing.ink}
      />
    </svg>
  )
}
