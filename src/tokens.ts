export const colors = {
  hotPink: '#E0107A',
  bubblegum: '#FF8CC6',
  ballet: '#FFD0E5',
  blush: '#FFF1F7',
  white: '#FFFFFF',
  black: '#161214',
} as const

export type BrandColor = keyof typeof colors
