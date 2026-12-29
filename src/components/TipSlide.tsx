import type { ReactNode } from 'react'
import { colors } from '../tokens'
import { Artboard } from './Artboard'
import { Stars, type StarSpec } from './Stars'
import { Label, photoShadow, stickerShadow, Text } from './Text'

type Props = {
  number: number
  title: ReactNode
  titleSize: number
  body: ReactNode
  note: string
  noteSize: number
  stars: StarSpec[]
  /** Photo and shading. Given one, the slide uses light text on the photo. */
  photo?: ReactNode
  /** Drawing above the title, for slides without a photo. */
  art?: ReactNode
}

/** One tip in the "0 to 2:11" carousel. */
export function TipSlide({ number, title, titleSize, body, note, noteSize, stars, photo, art }: Props) {
  const onPhoto = photo !== undefined
  const text = onPhoto ? 'white' : 'black'
  const shadow = onPhoto ? photoShadow() : undefined
  return (
    <Artboard background={onPhoto ? colors.black : colors.ballet}>
      {photo}
      <Stars items={stars} />
      <Label left={60} top={48} size={38} color={text} shadow={shadow}>0 to 2:11</Label>
      <Label right={60} top={48} size={38} color={text} shadow={shadow}>{number} of 5</Label>
      {art}
      <Text
        variant="bubble"
        left={50}
        top={onPhoto ? 130 : 590}
        width={980}
        size={titleSize}
        lineHeight={onPhoto ? 1.06 : 1.04}
        color={onPhoto ? 'bubblegum' : 'hotPink'}
        shadow={onPhoto ? stickerShadow({ radius: 12, drop: 14, color: 'hotPink' }) : undefined}
      >
        {title}
      </Text>
      <Text variant="serif" left={50} bottom={onPhoto ? 256 : 306} width={980} size={76} lineHeight={1.12} color={text} shadow={shadow}>
        {body}
      </Text>
      <Text
        variant="hand"
        left={70}
        top={onPhoto ? 1150 : 1110}
        width={940}
        size={noteSize}
        lineHeight={1.2}
        color={onPhoto ? 'ballet' : 'black'}
        shadow={shadow}
      >
        {note}
      </Text>
    </Artboard>
  )
}
