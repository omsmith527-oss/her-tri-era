import { Artboard } from '../components/Artboard'
import { Doodle } from '../components/Doodle'
import { Photo, Shade } from '../components/Photo'
import { Cookie, EnergyGel, WaterBottle } from '../components/Snacks'
import { Stars } from '../components/Stars'
import { Label, photoShadow, stickerShadow, Text } from '../components/Text'
import { TipSlide } from '../components/TipSlide'
import { colors } from '../tokens'

export function CarouselCover() {
  return (
    <Artboard background={colors.black}>
      <Photo src="waterside-runner.jpg" alt="Runner in a pink headband by the water, face turned away" top={-20} />
      <Shade top={0.1} bottom={0.75} />
      <Stars
        items={[
          ['hotPink', 880, 470, 260, 12],
          ['bubblegum', -80, 430, 230, -12],
          ['white', 960, 740, 170, -8],
          ['ballet', -50, 690, 140, 10],
          ['bubblegum', 800, 800, 110, 14],
        ]}
      />
      <Text
        variant="bubble" left={50} top={70} width={980} size={198} lineHeight={1.06} color="bubblegum"
        shadow={stickerShadow({ radius: 9, drop: 12, color: 'hotPink' })}
      >
        0 to 2:11
      </Text>
      <Doodle name="bowTilted" fill="bubblegum" ink="black" weight={0.2} left={50} top={853} width={200} height={207} />
      <Text variant="hand" left={60} top={1130} width={960} size={88} lineHeight={1.1} color="white" shadow={photoShadow(0.7)} nowrap>
        5 tips for your first half
      </Text>
      <Label left={462} bottom={44} color="ballet" />
    </Artboard>
  )
}

export function TipPace() {
  return (
    <TipSlide
      number={1}
      photo={
        <>
          <Photo src="running-path.jpg" alt="Empty running path beside the water under a bright sun" top={-90} />
          <Shade top={0.25} bottom={0.72} />
        </>
      }
      stars={[
        ['bubblegum', -70, 470, 240, -12],
        ['hotPink', 900, 520, 260, 12],
        ['white', 100, 730, 110, 10],
        ['ballet', 820, 800, 130, -8],
      ]}
      title={<>run your<br />normal pace</>}
      titleSize={149}
      body="The one from your training runs."
      note="that’s it"
      noteSize={104}
    />
  )
}

export function TipOverthink() {
  return (
    <TipSlide
      number={2}
      photo={
        <>
          <Photo src="rose-sunset.jpg" alt="Low sun over the ocean behind a single pink rose" top={-60} />
          <Shade top={0.25} bottom={0.72} />
        </>
      }
      stars={[
        ['hotPink', -60, 480, 220, -12],
        ['bubblegum', 910, 440, 250, 12],
        ['white', 930, 780, 150, -10],
        ['ballet', 60, 790, 120, 10],
      ]}
      title={<>don’t<br />overthink it</>}
      titleSize={153}
      body="It’s just a couple of 5Ks."
      note="your body can handle it"
      noteSize={96}
    />
  )
}

export function TipFuel() {
  return (
    <TipSlide
      number={3}
      art={
        <>
          <WaterBottle left={330} top={165} width={190} height={370} />
          <EnergyGel left={570} top={165} width={200} height={380} rotate={10} />
        </>
      }
      stars={[
        ['white', -60, 150, 250, -12],
        ['hotPink', 900, 190, 260, 12],
        ['bubblegum', 150, 430, 110, 8],
        ['hotPink', -50, 1130, 190, 10],
        ['white', 930, 1080, 220, -10],
      ]}
      title={<>eat. drink<br />electrolytes.</>}
      titleSize={147}
      body="Water counts too."
      note="hydrate!"
      noteSize={112}
    />
  )
}

export function TipFun() {
  return (
    <TipSlide
      number={4}
      photo={
        <>
          <Photo src="hydrangeas.jpg" alt="A wall of pink hydrangeas" top={-330} width={1350} height={1800} />
          {/* The flowers are busy, so this photo gets extra shading behind the text. */}
          <Shade top={0.35} bottom={0.8} />
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 900,
              width: 1080,
              height: 450,
              background: 'linear-gradient(180deg,rgba(22,18,20,0),rgba(22,18,20,.6) 35%)',
            }}
          />
          <Shade top={0.25} bottom={0.72} />
        </>
      }
      stars={[
        ['ballet', -70, 480, 240, -12],
        ['hotPink', 900, 500, 250, 12],
        ['bubblegum', 70, 740, 120, 10],
        ['white', 860, 790, 120, -8],
      ]}
      title={<>have fun<br />with it</>}
      titleSize={174}
      body={<>On the treadmill: music videos.<br />Outside: nature.</>}
      note="that’s what i do"
      noteSize={96}
    />
  )
}

export function TipTreat() {
  return (
    <TipSlide
      number={5}
      art={
        <>
          <Cookie left={270} top={170} width={360} height={360} rotate={-8} />
          <Cookie left={500} top={250} width={300} height={300} rotate={24} />
          <Doodle name="bowTilted" fill="hotPink" ink="black" weight={3.1} left={400} top={113} width={170} height={176} />
        </>
      }
      stars={[
        ['hotPink', -60, 230, 240, -12],
        ['white', 880, 140, 260, 12],
        ['bubblegum', 900, 430, 120, -8],
        ['white', -40, 1080, 200, 10],
        ['hotPink', 920, 1110, 210, -10],
      ]}
      title={<>treat yourself<br />after!!!</>}
      titleSize={128}
      body="I get chocolate chip cookies."
      note="yum"
      noteSize={112}
    />
  )
}

export function CarouselEnd() {
  return (
    <Artboard background={colors.black}>
      <Stars
        items={[
          ['hotPink', -70, 60, 280, -12],
          ['ballet', 880, 30, 270, 12],
          ['white', 210, 230, 120, 8],
          ['hotPink', 930, 860, 220, -10],
          ['bubblegum', -60, 900, 210, 12],
        ]}
      />
      <Doodle name="bowClassic" fill="ballet" ink="black" left={400} top={95} width={280} height={251} />
      <Text variant="bubble" left={60} top={470} width={960} size={108} lineHeight={1.06} color="bubblegum">
        send this to
        <br />
        someone running
        <br />
        their first half
      </Text>
      <Text variant="serif" left={100} top={1035} width={880} size={72} lineHeight={1.12} color="white">
        Or save it for later
        <br />
        if that’s you.
      </Text>
      <Label left={462} bottom={60} color="ballet" />
    </Artboard>
  )
}
