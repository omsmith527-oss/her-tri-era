import type { CSSProperties } from 'react'

/** Absolute position on an artboard, in artboard pixels. */
export type Place = Pick<CSSProperties, 'left' | 'top' | 'right' | 'bottom' | 'width' | 'height'>
