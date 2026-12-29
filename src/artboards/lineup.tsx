import { Artboard } from '../components/Artboard'
import { Doodle } from '../components/Doodle'
import { Leopard } from '../components/Leopard'
import { Photo, Shade } from '../components/Photo'
import { Stars } from '../components/Stars'
import { Label, stickerShadow, Text } from '../components/Text'
import { colors, type BrandColor } from '../tokens'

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

const distances = [
  ['sprint', '0.5', '12.4', '3.1'],
  ['olympic', '0.9', '24.8', '6.2'],
  ['half', '1.2', '56', '13.1'],
  ['full', '2.4', '112', '26.2'],
]
const distanceColumns = { display: 'grid', gridTemplateColumns: '326px repeat(3, 1fr)', alignItems: 'center', padding: '0 14px 0 36px' }

export function DistancesPost() {
  return (
    <Artboard background={colors.hotPink}>
      <Stars
        items={[
          ['ballet', -70, 20, 170, -12],
          ['white', 965, 20, 170, 12],
          ['bubblegum', -50, 1195, 190, 10],
          ['ballet', 930, 1190, 200, -10],
        ]}
      />
      <Text variant="bubble" left={0} top={62} width={1080} size={154} lineHeight={1.06} color="bubblegum" shadow={stickerShadow({ radius: 13, drop: 16, color: 'black' })} nowrap>
        how long is
        <br />
        a triathlon?
      </Text>
      <div
        style={{
          position: 'absolute', left: 50, top: 448, width: 980, height: 790, boxSizing: 'border-box', padding: '22px 24px 0',
          borderRadius: 64, background: colors.white, color: colors.black, textAlign: 'center',
        }}
      >
        <div className="hand" style={{ ...distanceColumns, height: 104, fontSize: 78 }}>
          <span />
          <span>swim</span>
          <span>bike</span>
          <span>run</span>
        </div>
        {distances.map(([name, ...miles], i) => (
          <div key={name} style={{ ...distanceColumns, height: 134, marginBottom: 10, borderRadius: 48, background: i % 2 ? colors.blush : colors.ballet }}>
            <span className="bubble" style={{ fontSize: 80, lineHeight: '134px', textAlign: 'left', color: colors.hotPink }}>{name}</span>
            {miles.map((mile) => <span key={mile} className="label" style={{ fontSize: 62 }}>{mile}</span>)}
          </div>
        ))}
        <div className="label" style={{ marginTop: 12, fontSize: 30, fontWeight: 500 }}>All in miles. Sprint distances can vary by race.</div>
      </div>
      <Label left={462} bottom={44} color="white" />
    </Artboard>
  )
}

const firstHalf: { number: string; label: string; background: BrandColor; color: BrandColor; labelColor: BrandColor }[] = [
  { number: '13.1', label: 'miles', background: 'white', color: 'hotPink', labelColor: 'black' },
  { number: '2:11', label: 'start to finish', background: 'hotPink', color: 'white', labelColor: 'white' },
  { number: '10:00', label: 'a mile', background: 'white', color: 'hotPink', labelColor: 'black' },
]

export function FirstHalfPost() {
  return (
    <Artboard background={colors.black}>
      <Photo src="hydrangeas.jpg" alt="Pink hydrangeas in bloom" left={-160} top={-430} width={1400} height={1867} />
      <Shade top={0.45} bottom={0.8} />
      <Stars
        items={[
          ['ballet', 60, 285, 180, -12],
          ['white', 840, 290, 180, 12],
        ]}
      />
      <Text variant="bubble" left={0} top={48} width={1080} size={214} lineHeight={1.04} color="hotPink" shadow={stickerShadow({ radius: 13, drop: 16, color: 'black' })} nowrap>
        my first
        <br />
        half
      </Text>
      <div style={{ position: 'absolute', left: 50, right: 50, top: 520, display: 'flex', flexDirection: 'column', gap: 22 }}>
        {firstHalf.map(({ number, label, background, color, labelColor }) => (
          <div
            key={number}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 214, padding: '0 56px',
              borderRadius: 107, background: colors[background],
            }}
          >
            <div className="bubble" style={{ position: 'relative', top: 11, fontSize: 146, lineHeight: '214px', color: colors[color] }}>{number}</div>
            <div className="hand" style={{ fontSize: 74, color: colors[labelColor] }}>{label}</div>
          </div>
        ))}
      </div>
      <Label left={462} bottom={44} color="white" />
    </Artboard>
  )
}

const triWords = [
  ['brick', 'two workouts in a row, like bike then run'],
  ['t1', 'changing from the swim to the bike'],
  ['t2', 'changing from the bike to the run'],
  ['open water', 'swimming in a lake or ocean, not a pool'],
  ['tri suit', 'one outfit for all three'],
]

export function TriWordsPost() {
  return (
    <Artboard background={colors.ballet}>
      <Stars
        items={[
          ['white', 60, 235, 180, -12],
          ['bubblegum', 840, 230, 180, 12],
        ]}
      />
      <Text variant="bubble" left={0} top={40} width={1080} size={184} lineHeight={1.04} color="hotPink" shadow={stickerShadow({ radius: 13, drop: 16, color: 'black' })} nowrap>
        triathlon
        <br />
        words
      </Text>
      <dl style={{ position: 'absolute', left: 50, right: 50, top: 446, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {triWords.map(([word, meaning]) => (
          <div key={word} style={{ height: 148, boxSizing: 'border-box', padding: '15px 44px 0', borderRadius: 48, background: colors.white }}>
            <dt className="bubble" style={{ fontSize: 72, lineHeight: '70px', color: colors.hotPink }}>{word}</dt>
            <dd className="label" style={{ margin: 0, fontSize: 42, lineHeight: '52px', fontWeight: 500, color: colors.black }}>{meaning}</dd>
          </div>
        ))}
      </dl>
      <Label left={462} bottom={44} color="black" />
    </Artboard>
  )
}

export function MySwimmingEraPost() {
  return (
    <Artboard background="#0E8C9A">
      <Photo src="turquoise-water.jpg" alt="Clear turquoise water" top={-45} />
      <Shade top={0.1} bottom={0.35} />
      <Stars
        items={[
          ['hotPink', -70, 70, 270, -12],
          ['ballet', 880, 60, 270, 12],
          ['white', 110, 790, 150, -10],
          ['white', 820, 790, 150, 10],
          ['ballet', -60, 1050, 250, 10],
          ['hotPink', 880, 1040, 260, -10],
        ]}
      />
      <Text variant="hand" left={0} top={360} width={1080} size={150} lineHeight={1.2} color="white" shadow="0 3px 18px rgba(0,30,40,.7)" nowrap>
        currently in my
      </Text>
      <Text variant="bubble" left={0} top={548} width={1080} size={195} lineHeight={1.04} color="hotPink" shadow={stickerShadow({ radius: 13, drop: 16, color: 'black' })} nowrap>
        swimming
        <br />
        era
      </Text>
      <Label left={462} bottom={56} color="white" />
    </Artboard>
  )
}

export function WhatDoYouEatPost() {
  return (
    <Artboard background={colors.black}>
      <Photo src="running-path.jpg" alt="Running path by the water under a blue sky" left={-135} top={-450} width={1350} height={1800} />
      <Shade top={0.2} bottom={0.5} />
      <Stars
        items={[
          ['hotPink', -70, 850, 250, -12],
          ['bubblegum', 890, 830, 250, 12],
          ['white', 150, 1100, 130, 10],
          ['ballet', 790, 1110, 140, -10],
        ]}
      />
      <Text variant="bubble" left={0} top={60} width={1080} size={240} lineHeight={1.04} color="hotPink" shadow={stickerShadow({ radius: 13, drop: 16, color: 'black' })} nowrap>
        what do
        <br />
        you eat
      </Text>
      <Text variant="hand" left={0} top={583} width={1080} size={126} lineHeight={1.2} color="white" shadow="0 3px 18px rgba(0,0,0,.6)" nowrap>
        before a long run?
      </Text>
      <Label left={462} bottom={44} color="white" />
    </Artboard>
  )
}

export function RanAHalfPost() {
  return (
    <Artboard background={colors.black}>
      <Photo src="pink-skyline.jpg" alt="Pink sky over a city skyline, bridge and river" top={-90} />
      <Shade top={0.3} bottom={0.5} />
      <Stars
        items={[
          ['hotPink', -60, 10, 200, -12],
          ['bubblegum', 920, 5, 200, 12],
          ['ballet', -60, 1100, 210, 10],
          ['hotPink', 910, 1090, 220, -10],
        ]}
      />
      <Text variant="hand" left={0} top={238} width={1080} size={94} lineHeight={1.2} color="white" shadow="0 3px 18px rgba(0,0,0,.65)" nowrap>
        started running in 2026.
      </Text>
      <Text variant="bubble" left={0} top={363} width={1080} size={230} lineHeight={1.04} color="hotPink" shadow={stickerShadow({ radius: 13, drop: 16, color: 'black' })} nowrap>
        ran a
        <br />
        half
        <br />
        in 2026.
      </Text>
      <Label left={462} bottom={44} color="white" />
    </Artboard>
  )
}
