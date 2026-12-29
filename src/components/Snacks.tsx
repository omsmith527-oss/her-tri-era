import { colors } from '../tokens'
import type { Place } from './place'

type Props = {
  rotate?: number
  /** Adds a black line around the drawing. */
  outlined?: boolean
} & Place

const line = (width: number) => ({ fill: 'none', stroke: colors.black, strokeWidth: width, strokeLinejoin: 'round' }) as const

/** Bottle half full of pink drink. */
export function WaterBottle({ rotate = 0, outlined, ...place }: Props) {
  return (
    <svg aria-hidden="true" viewBox="0 0 140 270" style={{ position: 'absolute', overflow: 'visible', ...place, transform: `rotate(${rotate}deg)` }}>
      <rect x={46} y={6} width={48} height={34} rx={12} fill={colors.black} />
      <rect x={32} y={34} width={76} height={26} rx={12} fill={colors.hotPink} />
      <rect x={16} y={56} width={108} height={206} rx={34} fill={colors.white} />
      <path fill={colors.bubblegum} d="M16 140 C38 126 58 154 80 140 C98 128 112 136 124 142 L124 228 C124 250 110 262 90 262 L50 262 C30 262 16 250 16 228 Z" />
      {outlined && <path {...line(5.5)} d="M50 56 H90 A34 34 0 0 1 124 90 V228 A34 34 0 0 1 90 262 H50 A34 34 0 0 1 16 228 V90 A34 34 0 0 1 50 56 Z M44 34 H96 A12 12 0 0 1 108 46 V48 A12 12 0 0 1 96 60 H44 A12 12 0 0 1 32 48 V46 A12 12 0 0 1 44 34 Z" />}
    </svg>
  )
}

/** Gel packet with a heart. */
export function EnergyGel({ rotate = 0, outlined, ...place }: Props) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 190" style={{ position: 'absolute', overflow: 'visible', ...place, transform: `rotate(${rotate}deg)` }}>
      <path fill={colors.bubblegum} d="M18 34 L82 34 C92 80 94 130 88 176 C86 184 80 186 74 186 L26 186 C20 186 14 184 12 176 C6 130 8 80 18 34 Z" />
      <path fill={colors.black} d="M22 12 L78 12 C82 12 84 15 84 18 L82 34 L18 34 L16 18 C16 15 18 12 22 12 Z" />
      <path fill={colors.white} d="M50 136 C32 121 24 112 24 100 C24 90 31 85 38 85 C44 85 48 88 50 93 C52 88 56 85 62 85 C69 85 76 90 76 100 C76 112 68 121 50 136 Z" />
      {outlined && <path {...line(4.5)} d="M18 34 L82 34 C92 80 94 130 88 176 C86 184 80 186 74 186 L26 186 C20 186 14 184 12 176 C6 130 8 80 18 34 Z" />}
    </svg>
  )
}
