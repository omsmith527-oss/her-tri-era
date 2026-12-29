import type { ReactNode } from 'react'
import { Artboard } from '../components/Artboard'
import { Doodle } from '../components/Doodle'
import { EnergyGel, WaterBottle } from '../components/Snacks'
import { Stars, type StarSpec } from '../components/Stars'
import { Label, stickerShadow, Text } from '../components/Text'
import { colors, type BrandColor } from '../tokens'

const outline = { stroke: colors.black, strokeWidth: 9, strokeLinejoin: 'round', strokeLinecap: 'round' } as const
const drawingHeart = 'M0 36 C-30 12 -44 -2 -44 -20 C-44 -36 -32 -44 -21 -44 C-11 -44 -3 -38 0 -29 C3 -38 11 -44 21 -44 C32 -44 44 -36 44 -20 C44 -2 30 12 0 36 Z'

type Props = {
  number: number
  background: BrandColor
  title: ReactNode
  titleSize: number
  titleColor?: BrandColor
  note: ReactNode
  noteSize?: number
  stars: StarSpec[]
  children: ReactNode
}

/** A tip told with a drawing, in the style of the hot pink cover. */
function DrawnTip({ number, background, title, titleSize, titleColor = 'hotPink', note, noteSize = 100, stars, children }: Props) {
  const ink = background === 'ballet' ? 'black' : 'white'
  return (
    <Artboard background={colors[background]}>
      <Stars items={stars} />
      <Label left={60} top={48} size={38} color={ink}>0 to 2:11</Label>
      <Label right={60} top={48} size={38} color={ink}>{number} of 5</Label>
      <Text variant="bubble" left={0} top={128} width={1080} size={titleSize} lineHeight={1.08} color={titleColor} shadow={stickerShadow({ radius: 12, drop: 14, color: background === 'black' ? 'bubblegum' : 'black' })} nowrap>
        {title}
      </Text>
      {children}
      <Text variant="hand" left={0} top={1018} width={1080} size={noteSize} lineHeight={1.12} color={ink} nowrap>
        {note}
      </Text>
      <Label left={0} right={0} bottom={44} color={ink}><div style={{ textAlign: 'center' }}>her tri era</div></Label>
    </Artboard>
  )
}

export function DrawnPace() {
  return (
    <DrawnTip
      number={1} background="ballet" titleSize={156} title={<>run your<br />normal pace</>}
      note={<>the one from your<br />training runs. that’s it</>}
      stars={[['bubblegum', -70, 560, 250, -12], ['hotPink', 890, 590, 260, 12], ['white', 160, 800, 120, 10], ['white', 800, 850, 110, -8]]}
    >
      <svg aria-hidden="true" viewBox="0 0 360 480" style={{ position: 'absolute', left: 365, top: 520, width: 350, height: 467 }}>
        <path {...outline} fill={colors.hotPink} d="M112 116 L126 14 Q128 6 138 6 L222 6 Q232 6 234 14 L248 116 Z M112 364 L126 466 Q128 474 138 474 L222 474 Q232 474 234 466 L248 364 Z" />
        <rect {...outline} x={316} y={214} width={26} height={54} rx={10} fill={colors.hotPink} />
        <rect {...outline} x={42} y={102} width={276} height={276} rx={78} fill={colors.white} />
        <rect x={72} y={132} width={216} height={216} rx={54} fill={colors.bubblegum} />
      </svg>
      <Doodle name="smile" ink="black" left={468} top={690} width={144} height={116} />
    </DrawnTip>
  )
}

function Bib({ left, top, rotate }: { left: number; top: number; rotate: number }) {
  return (
    <div style={{ position: 'absolute', left, top, width: 370, height: 300, transform: `rotate(${rotate}deg)` }}>
      <svg aria-hidden="true" viewBox="0 0 370 300" style={{ position: 'absolute', inset: 0 }}>
        <rect {...outline} x={6} y={6} width={358} height={288} rx={30} fill={colors.white} />
        <path fill={colors.bubblegum} d="M10.500 66 L10.500 36 Q10.500 10.500 36 10.500 L334 10.500 Q359.500 10.500 359.500 36 L359.500 66 Z" />
        {[[38, 38], [332, 38], [38, 264], [332, 264]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={9} fill={colors.black} />)}
      </svg>
      <Text variant="bubble" left={0} top={66} width={370} size={186} lineHeight={1.05} color="hotPink">5k</Text>
    </div>
  )
}

export function DrawnOverthink() {
  return (
    <DrawnTip
      number={2} background="hotPink" titleSize={160} titleColor="bubblegum" title={<>don’t<br />overthink it</>}
      note={<>it’s just a couple of 5ks.<br />your body can handle it</>}
      noteSize={94}
      stars={[['ballet', 90, 135, 170, -12], ['bubblegum', 830, 130, 160, 12], ['bubblegum', -80, 640, 210, 10], ['white', 950, 520, 180, -10]]}
    >
      <Bib left={150} top={570} rotate={-7} />
      <Bib left={560} top={605} rotate={6} />
    </DrawnTip>
  )
}

export function DrawnFuel() {
  return (
    <DrawnTip
      number={3} background="ballet" titleSize={154} title={<>eat. drink<br />electrolytes.</>}
      note={<>make sure you hydrate<br />before, during and after</>}
      noteSize={96}
      stars={[['white', -60, 540, 250, -12], ['hotPink', 890, 560, 260, 12], ['hotPink', 130, 830, 120, 10], ['white', 820, 860, 120, -8]]}
    >
      <WaterBottle outlined left={310} top={530} width={228} height={440} rotate={-6} />
      <EnergyGel outlined left={570} top={560} width={210} height={399} rotate={9} />
    </DrawnTip>
  )
}

export function DrawnFun() {
  return (
    <DrawnTip
      number={4} background="black" titleSize={176} title={<>have fun<br />with it</>}
      note={<>treadmill: music videos.<br />outside: nature.</>}
      stars={[['hotPink', -80, 150, 240, -12], ['ballet', 910, 140, 230, 12], ['bubblegum', -60, 830, 170, 10], ['hotPink', 960, 810, 180, -10]]}
    >
      <svg aria-hidden="true" viewBox="0 0 800 420" style={{ position: 'absolute', left: 140, top: 550, width: 800, height: 420 }}>
        {/* A music video, propped up on the treadmill. */}
        <rect x={0} y={40} width={380} height={300} rx={44} fill={colors.white} />
        <rect x={24} y={64} width={332} height={208} rx={26} fill={colors.bubblegum} />
        <path fill={colors.white} stroke={colors.white} strokeWidth={16} strokeLinejoin="round" d="M160 122 L160 214 L236 168 Z" />
        <rect x={32} y={298} width={316} height={14} rx={7} fill={colors.ballet} />
        <rect x={32} y={298} width={150} height={14} rx={7} fill={colors.hotPink} />
        <circle cx={182} cy={305} r={15} fill={colors.hotPink} />
        {/* A flower. */}
        <path fill="none" stroke={colors.white} strokeWidth={14} strokeLinecap="round" d="M610 210 C616 280 606 330 612 400 M611 350 C650 350 676 326 684 292 C646 290 618 312 611 350" />
        <g transform="translate(610 150)">
          {[0, 72, 144, 216, 288].map((turn) => <ellipse key={turn} cx={0} cy={-76} rx={52} ry={62} fill={colors.hotPink} transform={`rotate(${turn})`} />)}
          <circle r={44} fill={colors.ballet} />
        </g>
      </svg>
    </DrawnTip>
  )
}

export function DrawnTreat() {
  return (
    <DrawnTip
      number={5} background="ballet" titleSize={142} title={<>treat yourself<br />after!!!</>}
      note={<>you just ran 13.1 miles.<br />get the treat</>}
      stars={[['hotPink', -70, 570, 250, -12], ['white', 890, 560, 260, 12], ['white', 130, 840, 120, 10], ['bubblegum', 830, 860, 120, -8]]}
    >
      <svg aria-hidden="true" viewBox="0 0 440 290" style={{ position: 'absolute', left: 320, top: 690, width: 440, height: 290 }}>
        <rect {...outline} x={34} y={70} width={372} height={212} rx={22} fill={colors.white} />
        <rect {...outline} x={10} y={10} width={420} height={84} rx={22} fill={colors.bubblegum} />
        <path fill={colors.hotPink} d="M190 14.500 H250 V89.500 H190 Z M190 98.500 H250 V277.500 H190 Z" />
        <path fill={colors.bubblegum} transform="translate(112 188) scale(.8)" d={drawingHeart} />
        <path fill={colors.bubblegum} transform="translate(328 188) scale(.8)" d={drawingHeart} />
      </svg>
      <Doodle name="bowClassic" fill="hotPink" ink="black" left={420} top={515} width={240} height={215} />
    </DrawnTip>
  )
}

export function DrawnEnd() {
  return (
    <Artboard background={colors.hotPink}>
      <Stars
        items={[
          ['ballet', -80, 640, 240, -12],
          ['bubblegum', 920, 700, 230, 12],
          ['bubblegum', 130, 870, 120, 10],
          ['white', 800, 660, 110, -8],
        ]}
      />
      <Text
        variant="bubble" left={0} top={56} width={1080} size={142} lineHeight={1.06} color="bubblegum" nowrap
        shadow={stickerShadow({ radius: 12, drop: 14, color: 'black' })}
      >
        send this to<br />someone<br />running their<br />first half
      </Text>
      {/* A love letter to a running friend. */}
      <svg aria-hidden="true" viewBox="0 0 420 290" style={{ position: 'absolute', left: 340, top: 705, width: 400, height: 276, transform: 'rotate(-5deg)' }}>
        <rect {...outline} x={8} y={8} width={404} height={274} rx={30} fill={colors.white} />
        <path {...outline} fill="none" d="M20 268 L160 148 M400 268 L260 148" />
        <path {...outline} fill={colors.ballet} d="M18 20 Q26 8 42 8 L378 8 Q394 8 402 20 L228 166 Q210 180 192 166 Z" />
        <path {...outline} fill={colors.hotPink} transform="translate(210 160) scale(1.15)" strokeWidth={7.8} d={drawingHeart} />
      </svg>
      <Text variant="hand" left={0} top={1022} width={1080} size={94} lineHeight={1.12} color="white" nowrap>
        or save it for later<br />if that’s you
      </Text>
      <Label left={0} right={0} bottom={44} color="white"><div style={{ textAlign: 'center' }}>her tri era</div></Label>
    </Artboard>
  )
}
