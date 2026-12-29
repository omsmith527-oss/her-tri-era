import { Artboard } from '../components/Artboard'
import { Doodle } from '../components/Doodle'
import { Leopard } from '../components/Leopard'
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

const goals = ['start swimming', 'start road biking', 'start lifting', 'keep running', 'do a triathlon', 'treat myself']

export function ToDoPost() {
  return (
    <Artboard background={colors.ballet}>
      <Stars
        items={[
          ['hotPink', -80, 45, 240, -12],
          ['white', 920, 40, 240, 12],
        ]}
      />
      <Text variant="bubble" left={0} top={48} width={1080} size={176} lineHeight={1.06} color="bubblegum" shadow={pinkSticker} nowrap>
        2027
        <br />
        to do list
      </Text>
      <ul
        style={{
          position: 'absolute',
          left: 90,
          top: 462,
          width: 900,
          height: 764,
          boxSizing: 'border-box',
          margin: 0,
          padding: '0 56px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          borderRadius: 64,
          background: colors.white,
          color: colors.black,
          listStyle: 'none',
        }}
      >
        {goals.map((goal) => (
          <li key={goal} className="hand" style={{ display: 'flex', alignItems: 'center', gap: 34, height: 115, fontSize: 88 }}>
            <span
              style={{ boxSizing: 'border-box', width: 56, height: 56, border: `6px solid ${colors.hotPink}`, borderRadius: 16 }}
            />
            {goal}
          </li>
        ))}
      </ul>
      <Stars
        items={[
          ['bubblegum', -70, 1110, 200, 10],
          ['hotPink', 890, 1100, 220, -10],
        ]}
      />
      <Doodle name="bowTilted" fill="bubblegum" ink="black" left={772} top={815} width={180} height={186} rotate={24} />
      <Label left={462} bottom={56} color="black" />
    </Artboard>
  )
}

export function CoupleOf5ksPost() {
  return (
    <Artboard background={colors.ballet}>
      <Leopard />
      <div style={{ position: 'absolute', left: 120, top: 190, width: 840, height: 970, borderRadius: 64, background: colors.white }} />
      <Doodle name="bowClassic" fill="hotPink" ink="black" left={390} top={54} width={300} height={269} />
      <Text variant="bubble" left={120} top={330} width={840} size={174} lineHeight={1.04} color="hotPink" nowrap>
        it’s just
        <br />
        a couple
        <br />
        of 5ks
      </Text>
      <Text variant="hand" left={120} top={905} width={840} size={104} lineHeight={1.1} color="black" nowrap>
        me about a half
      </Text>
      <Stars
        items={[
          ['bubblegum', 35, 1010, 210, -12],
          ['hotPink', 845, 1015, 200, 12],
        ]}
      />
      <Label left={462} bottom={230} color="black" />
    </Artboard>
  )
}
