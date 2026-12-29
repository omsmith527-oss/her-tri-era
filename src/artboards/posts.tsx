import { Artboard } from '../components/Artboard'
import { Doodle } from '../components/Doodle'
import { Leopard } from '../components/Leopard'
import { Photo, Shade } from '../components/Photo'
import { Stars } from '../components/Stars'
import { Label, photoShadow, stickerShadow, Text } from '../components/Text'
import { colors, type BrandColor } from '../tokens'

const pinkSticker = stickerShadow({ radius: 9, drop: 12, color: 'hotPink' })
const blackSticker = stickerShadow({ radius: 9, drop: 12, color: 'black' })

export function LaunchPost() {
  return (
    <Artboard background={colors.black}>
      <Photo src="lake-runner.jpg" alt="Runner in a pink headband looking out over a lake, face turned away" top={-45} />
      <Text variant="bubble" left={0} top={140} width={1080} size={280} lineHeight={1.2} color="bubblegum" shadow={stickerShadow({ radius: 13, drop: 16, color: 'hotPink' })} nowrap wordSpacing={26}>
        tri era
      </Text>
      {/* The runner again, cut out, so the title sits behind the head. */}
      <Photo src="lake-runner-cutout.png" alt="" top={-45} height={680} />
      <Shade bottom={0.85} />
      <Stars
        items={[
          ['hotPink', 880, 520, 250, 12],
          ['white', 790, 700, 120, -10],
          ['bubblegum', 960, 800, 170, 8],
          ['ballet', -70, 560, 210, -12],
          ['hotPink', -52, 745, 110, 14],
        ]}
      />
      <Doodle name="bowTilted" fill="bubblegum" ink="hotPink" weight={1.1} left={50} top={850} width={180} height={186} />
      <Text variant="hand" left={40} top={1040} width={1000} size={94} lineHeight={1.16} color="white" shadow={photoShadow(0.8)} nowrap>
        half marathon: done.
        <br />
        swim + road bike: help.
      </Text>
      <Label left={462} bottom={44} color="ballet" />
    </Artboard>
  )
}

export function QuotePost() {
  return (
    <Artboard background={colors.ballet}>
      <Leopard />
      <div style={{ position: 'absolute', left: 120, top: 190, width: 840, height: 970, borderRadius: 64, background: colors.white }} />
      <Doodle name="bowClassic" fill="hotPink" ink="black" left={390} top={54} width={300} height={269} />
      <Text variant="bubble" left={120} top={338} width={840} size={146} lineHeight={1.12} color="hotPink">
        will run
        <br />
        for cookies
      </Text>
      <Text variant="hand" left={120} top={840} width={840} size={124} lineHeight={1.1} color="black">
        chocolate chip
      </Text>
      <Stars
        items={[
          ['bubblegum', 60, 960, 220, -12],
          ['hotPink', 830, 1000, 200, 12],
        ]}
      />
      <Label left={462} bottom={236} color="black" />
    </Artboard>
  )
}

export function RestPost() {
  return (
    <Artboard background="#B9C6DA">
      <Photo src="christmas-boat.jpg" alt="Still water at dusk with a small boat carrying a Christmas tree" top={-60} />
      <Text variant="bubble" left={50} top={270} width={980} size={215} lineHeight={1.06} color="hotPink" shadow={blackSticker}>
        rest day
      </Text>
      <Stars
        items={[
          ['ballet', -60, 60, 230, -12],
          ['hotPink', 890, 30, 250, 12],
          ['white', 940, 640, 190, -8],
          ['bubblegum', -50, 640, 170, 10],
        ]}
      />
      <Doodle name="xoxo" ink="black" weight={3} left={420} top={640} width={240} height={114} rotate={-3} />
      <Label left={64} bottom={56} color="white" />
    </Artboard>
  )
}

const progress: { sport: string; status: string; background: BrandColor; color: BrandColor }[] = [
  { sport: 'Swim', status: 'Up next', background: 'ballet', color: 'black' },
  { sport: 'Bike', status: 'Up next', background: 'white', color: 'black' },
  { sport: 'Run', status: 'Half in 2:11', background: 'hotPink', color: 'white' },
  { sport: 'Lift', status: 'Up next', background: 'ballet', color: 'black' },
]

export function TrackerPost() {
  return (
    <Artboard background={colors.black}>
      <Photo src="autumn-road.jpg" alt="Road curving past a rock wall in autumn" top={-45} />
      <Shade bottom={0.35} />
      <Stars
        items={[
          ['bubblegum', 900, 250, 240, 12],
          ['white', 560, 275, 110, -10],
          ['hotPink', 710, 330, 90, 8],
        ]}
      />
      <Text variant="bubble" left={50} top={70} width={980} size={136} lineHeight={1.06} color="bubblegum" shadow={pinkSticker}>
        the era so far
      </Text>
      <Doodle name="arrow1" ink="white" weight={4} left={120} top={262} width={42} height={173} />
      <Doodle name="arrow2" ink="white" weight={4} left={205} top={285} width={46} height={146} />
      <Doodle name="arrow3" ink="white" weight={4} left={300} top={248} width={42} height={202} />
      <div style={{ position: 'absolute', left: 60, right: 60, top: 440, display: 'flex', flexDirection: 'column', gap: 22 }}>
        {progress.map(({ sport, status, background, color }) => (
          <div
            key={sport}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              height: 172,
              padding: '0 60px',
              borderRadius: 88,
              background: colors[background],
              color: colors[color],
            }}
          >
            <div className="bubble" style={{ fontSize: 92, lineHeight: '172px' }}>{sport}</div>
            <div className="label" style={{ fontSize: 44 }}>{status}</div>
          </div>
        ))}
      </div>
      <Label left={64} bottom={34} color="white" />
    </Artboard>
  )
}

export function SwimmingEraPost() {
  return (
    <Artboard background="#0E8C9A">
      <Photo src="turquoise-water.jpg" alt="Clear turquoise water" top={-45} />
      <Shade top={0.1} bottom={0.35} />
      <Stars
        items={[
          ['hotPink', -70, 70, 290, -12],
          ['ballet', 860, 60, 290, 12],
          ['white', 210, 190, 110, 8],
          ['ballet', -60, 1040, 250, 10],
          ['hotPink', 870, 1030, 280, -10],
          ['white', 760, 1150, 100, 12],
        ]}
      />
      <Text variant="handTitle" left={60} top={300} width={960} size={160} lineHeight={1.2} color="white" shadow="0 3px 18px rgba(0,30,40,.7)">
        currently
        <br />
        in my
        <br />
        swimming
        <br />
        era
      </Text>
      <Label left={462} bottom={84} color="white" />
    </Artboard>
  )
}

export function FirstYearPost() {
  return (
    <Artboard background={colors.black}>
      <Photo src="pink-skyline.jpg" alt="Pink sky over a city skyline, bridge and river" top={-90} />
      <Shade top={0.3} bottom={0.5} />
      <Stars
        items={[
          ['hotPink', -70, 50, 260, -12],
          ['bubblegum', 880, 40, 270, 12],
          ['ballet', -60, 960, 220, 10],
          ['hotPink', 890, 1010, 260, -10],
        ]}
      />
      <Text variant="handTitle" left={60} top={310} width={960} size={136} lineHeight={1.2} color="white" shadow="0 3px 18px rgba(0,0,0,.65)">
        started running
        <br />
        in 2026.
        <br />
        ran a half
        <br />
        in 2026.
      </Text>
      <Doodle name="xoxo" ink="ballet" left={410} top={1100} width={260} height={124} rotate={-2} />
      <Label left={462} bottom={60} color="white" />
    </Artboard>
  )
}
