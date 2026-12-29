import type { ReactNode } from 'react'

type Props = {
  background: string
  width?: number
  height?: number
  children: ReactNode
}

/** Fixed-size canvas. Defaults to a 4:5 Instagram post. */
export function Artboard({ background, width = 1080, height = 1350, children }: Props) {
  return (
    <div style={{ position: 'relative', width, height, overflow: 'hidden', background }}>
      {children}
    </div>
  )
}
