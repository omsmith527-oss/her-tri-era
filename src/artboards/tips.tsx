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

/** Picture in a white frame, like a sticker. */
function Scene({ id, left, top, rotate, sky, children }: { id: string; left: number; top: number; rotate: number; sky: BrandColor; children: ReactNode }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 440 440" style={{ position: 'absolute', left, top, width: 460, height: 460, transform: `rotate(${rotate}deg)` }}>
      <clipPath id={id}><rect x={14} y={14} width={412} height={412} rx={52} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect width={440} height={440} fill={colors[sky]} />
        {children}
      </g>
      <rect x={9} y={9} width={422} height={422} rx={57} fill="none" stroke={colors.white} strokeWidth={16} />
    </svg>
  )
}

function MusicNote({ x, y, scale = 1, rotate = 0 }: { x: number; y: number; scale?: number; rotate?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path fill="none" stroke={colors.black} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" d="M12 34 V-26 L52 -36 V24" />
      <path fill="none" stroke={colors.black} strokeWidth={14} d="M12 -21 L52 -31" />
      <ellipse cx={0} cy={36} rx={16} ry={12} fill={colors.black} transform="rotate(-18 0 36)" />
      <ellipse cx={40} cy={26} rx={16} ry={12} fill={colors.black} transform="rotate(-18 40 26)" />
    </g>
  )
}

function Flower({ x, y, scale = 1, color }: { x: number; y: number; scale?: number; color: BrandColor }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path {...outline} fill="none" d="M0 20 C4 50 -2 74 0 104" />
      <path {...outline} strokeWidth={7} fill={colors.white} d="M0 82 C22 82 36 68 38 50 C18 50 2 62 0 82 Z" />
      {[0, 72, 144, 216, 288].map((turn) => (
        <ellipse key={turn} {...outline} strokeWidth={7} cx={0} cy={-27} rx={18} ry={21} fill={colors[color]} transform={`rotate(${turn})`} />
      ))}
      <circle {...outline} strokeWidth={7} r={14} fill={colors.ballet} />
    </g>
  )
}

export function DrawnFun() {
  return (
    <DrawnTip
      number={4} background="black" titleSize={170} title={<>have fun<br />with it</>}
      note={<>treadmill: music videos.<br />outside: nature.</>}
      stars={[['hotPink', -80, 150, 240, -12], ['ballet', 910, 140, 230, 12], ['bubblegum', 120, 330, 110, 10], ['hotPink', 850, 370, 110, -10]]}
    >
      {/* A treadmill facing a TV with a music video on. */}
      <Scene id="treadmill" left={62} top={532} rotate={-4} sky="ballet">
        <path {...outline} fill={colors.bubblegum} d="M-10 352 H450 V450 H-10 Z" />
        <rect {...outline} x={46} y={46} width={262} height={168} rx={26} fill={colors.white} />
        <rect x={66} y={66} width={222} height={128} rx={14} fill={colors.hotPink} />
        <path fill={colors.bubblegum} d="M106 66 H140 L190 194 H104 Z M248 66 H214 L164 194 H250 Z" opacity={0.65} />
        <path {...outline} strokeWidth={8} fill={colors.white} d="M156 98 V162 L212 130 Z" />
        <MusicNote x={344} y={92} rotate={8} />
        <MusicNote x={66} y={266} scale={0.8} rotate={-10} />
        <path {...outline} fill={colors.black} d="M78 384 h30 v14 h-30 Z M322 384 h30 v14 h-30 Z" />
        <path fill="none" stroke={colors.black} strokeWidth={42} strokeLinecap="round" d="M330 350 L362 222" />
        <path fill="none" stroke={colors.white} strokeWidth={24} strokeLinecap="round" d="M330 350 L362 222" />
        <path fill="none" stroke={colors.black} strokeWidth={32} strokeLinecap="round" d="M346 262 H254" />
        <path fill="none" stroke={colors.hotPink} strokeWidth={14} strokeLinecap="round" d="M346 262 H254" />
        <rect {...outline} x={-46} y={-20} width={92} height={40} rx={16} fill={colors.hotPink} transform="translate(362 208) rotate(-62)" />
        <rect {...outline} x={42} y={340} width={346} height={48} rx={24} fill={colors.hotPink} />
        <rect {...outline} x={62} y={328} width={262} height={20} rx={10} fill={colors.white} />
        <path fill={colors.white} transform="translate(214 370) scale(.26)" d={drawingHeart} />
      </Scene>
      {/* A path by the water in the sun. */}
      <Scene id="outside" left={558} top={540} rotate={4} sky="bubblegum">
        <g transform="translate(318 112)">
          {Array.from({ length: 10 }, (_, i) => (
            <path key={i} {...outline} d="M0 -68 V-86" transform={`rotate(${i * 36})`} />
          ))}
          <circle {...outline} r={50} fill={colors.white} />
          <circle cx={-15} cy={-8} r={5.500} fill={colors.black} />
          <circle cx={15} cy={-8} r={5.500} fill={colors.black} />
          <path fill="none" stroke={colors.black} strokeWidth={7} strokeLinecap="round" d="M-20 10 Q0 30 20 10" />
        </g>
        <path {...outline} fill={colors.white} d="M52 122 C30 122 26 92 50 90 C52 62 92 58 100 80 C120 68 144 82 138 102 C156 108 150 122 138 122 Z" />
        <path {...outline} fill={colors.hotPink} d="M-10 262 C60 176 130 172 214 250 C280 200 360 196 450 258 V450 H-10 Z" />
        <path {...outline} fill={colors.ballet} d="M-10 296 C90 246 190 268 260 284 C330 298 390 284 450 270 V450 H-10 Z" />
        <path {...outline} fill={colors.white} d="M244 281 C300 312 150 330 158 366 C162 396 130 420 108 450 H300 C312 410 226 392 238 360 C250 332 340 318 268 285 Z" />
        <path fill="none" stroke={colors.bubblegum} strokeWidth={9} strokeLinecap="round" strokeDasharray="20 22" d="M266 306 C262 324 196 336 198 366 C200 394 206 410 206 440" />
        <Flower x={74} y={312} scale={0.95} color="hotPink" />
        <Flower x={358} y={326} scale={0.85} color="bubblegum" />
      </Scene>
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
