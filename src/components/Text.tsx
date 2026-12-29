import type { CSSProperties, ReactNode } from 'react'
import { colors, type BrandColor } from '../tokens'
import type { Place } from './place'

export type Outline = { radius: number; drop: number; color: BrandColor }

/** White sticker border plus a solid drop edge, drawn as rings of text shadows. */
export function stickerShadow({ radius, drop, color }: Outline) {
  const ring = (dy: number, ringColor: string) =>
    Array.from({ length: 16 }, (_, i) => {
      const angle = (i * Math.PI) / 8
      const x = (radius * Math.cos(angle)).toFixed(1)
      const y = (radius * Math.sin(angle) + dy).toFixed(1)
      return `${x}px ${y}px 0 ${ringColor}`
    })
  return [...ring(0, colors.white), ...ring(drop, colors[color])].join(',')
}

/** Soft shadow for light text on a photo. */
export const photoShadow = (alpha = 0.65) => `0 2px 14px rgba(0,0,0,${alpha})`

const styles = {
  bubble: { tag: 'h2', className: 'bubble' },
  hand: { tag: 'p', className: 'hand' },
  handTitle: { tag: 'h2', className: 'hand' },
  serif: { tag: 'p', className: 'serif' },
} as const

type Props = {
  variant: keyof typeof styles
  size: number
  color: BrandColor
  lineHeight: number
  align?: CSSProperties['textAlign']
  shadow?: string
  nowrap?: boolean
  wordSpacing?: number
  children: ReactNode
} & Place

/** Positioned copy in one of the brand's display typefaces. */
export function Text({
  variant, size, color, lineHeight, align = 'center', shadow, nowrap, wordSpacing, children, ...place
}: Props) {
  const { tag: Tag, className } = styles[variant]
  return (
    <Tag
      className={className}
      style={{
        position: 'absolute',
        ...place,
        color: colors[color],
        fontSize: size,
        lineHeight,
        textAlign: align,
        textShadow: shadow,
        whiteSpace: nowrap ? 'nowrap' : undefined,
        wordSpacing,
      }}
    >
      {children}
    </Tag>
  )
}

type LabelProps = { color: BrandColor; size?: number; shadow?: string; children?: ReactNode } & Place

/** Small sans label: the account name by default. */
export function Label({ color, size, shadow, children = 'her tri era', ...place }: LabelProps) {
  return (
    <div className="label" style={{ position: 'absolute', ...place, color: colors[color], fontSize: size, textShadow: shadow }}>
      {children}
    </div>
  )
}
