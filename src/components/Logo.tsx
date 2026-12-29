import { colors } from '../tokens'
import { stickerShadow } from './Text'

type Props = { top: number; width: number; size: number; lineHeight: number; radius: number; drop: number }

/** Stacked "her / tri / era" sticker logo. */
export function Logo({ top, width, size, lineHeight, radius, drop }: Props) {
  const textShadow = stickerShadow({ radius, drop, color: 'black' })
  return (
    <div role="img" aria-label="her tri era" style={{ position: 'absolute', left: 0, top, width }}>
      {([['her', -4], ['tri', 3], ['era', -3]] as const).map(([word, rotate]) => (
        <div
          key={word}
          className="bubble"
          style={{
            color: colors.hotPink,
            fontSize: size,
            lineHeight: `${lineHeight}px`,
            textAlign: 'center',
            whiteSpace: 'nowrap',
            textShadow,
            transform: `rotate(${rotate}deg)`,
          }}
        >
          {word}
        </div>
      ))}
    </div>
  )
}
