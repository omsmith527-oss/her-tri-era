import type { Place } from './place'

type Props = { src: string; alt: string } & Place

export function Photo({ src, alt, left = 0, top = 0, width = 1080, height = 1440 }: Props) {
  return (
    <img src={`/photos/${src}`} alt={alt} style={{ position: 'absolute', left, top, width, height }} />
  )
}

/** Darkens the top and bottom of a photo so text stays readable. */
export function Shade({ top = 0, bottom }: { top?: number; bottom: number }) {
  const ink = (alpha: number) => `rgba(22,18,20,${alpha})`
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: `linear-gradient(180deg,${ink(top)} 0%,${ink(0)} 38%,${ink(0)} 52%,${ink(bottom)} 100%)`,
      }}
    />
  )
}
