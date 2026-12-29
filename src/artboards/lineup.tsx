import { Artboard } from '../components/Artboard'
import { Doodle } from '../components/Doodle'
import { Stars } from '../components/Stars'
import { Label, stickerShadow, Text } from '../components/Text'
import { colors } from '../tokens'

const pinkSticker = stickerShadow({ radius: 12, drop: 14, color: 'hotPink' })

export function GoalPost() {
  return (
    <Artboard background={colors.ballet}>
      <Stars
        items={[
          ['white', -70, 60, 250, -12],
          ['hotPink', 900, 90, 250, 12],
          ['hotPink', -60, 1130, 200, 10],
          ['white', 940, 1080, 220, -10],
        ]}
      />
      <Doodle name="bowClassic" fill="hotPink" ink="black" left={430} top={80} width={220} height={198} />
      <Text variant="bubble" left={0} top={300} width={1080} size={184} lineHeight={1.06} color="bubblegum" shadow={pinkSticker} nowrap>
        i will do a
        <br />
        triathlon
        <br />
        in 2027!
      </Text>
      <Text variant="hand" left={60} top={970} width={960} size={100} lineHeight={1.12} color="black">
        posting to hold myself
        <br />
        accountable
      </Text>
      <Label left={462} bottom={60} color="black" />
    </Artboard>
  )
}
