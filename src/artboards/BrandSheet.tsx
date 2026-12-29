import type { CSSProperties, ReactNode } from 'react'
import { Doodle } from '../components/Doodle'
import { Logo } from '../components/Logo'
import { Stars } from '../components/Stars'
import { stickerShadow } from '../components/Text'
import { colors, type BrandColor } from '../tokens'

const swatches: { name: string; color: BrandColor; text: BrandColor; grow?: number; outlined?: boolean }[] = [
  { name: 'Hot pink', color: 'hotPink', text: 'white' },
  { name: 'Bubblegum', color: 'bubblegum', text: 'black' },
  { name: 'Ballet', color: 'ballet', text: 'black', grow: 2 },
  { name: 'Blush', color: 'blush', text: 'black', outlined: true },
  { name: 'White', color: 'white', text: 'black', outlined: true },
  { name: 'Black', color: 'black', text: 'white' },
]

function Swatch({ name, color, text, grow = 1, outlined }: (typeof swatches)[number]) {
  return (
    <div
      style={{
        flex: `${grow} 1 0`,
        boxSizing: 'border-box',
        height: 190,
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        borderRadius: 36,
        border: outlined ? `3px solid ${colors.ballet}` : undefined,
        background: colors[color],
        color: colors[text],
      }}
    >
      <div style={{ fontWeight: 700, fontSize: 24 }}>{name}</div>
      <div style={{ fontSize: 19 }}>{colors[color]}</div>
    </div>
  )
}

type TypeSampleProps = { font: string; use: string; className?: string; style: CSSProperties; children: ReactNode }

function TypeSample({ font, use, className, style, children }: TypeSampleProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className={className} style={style}>{children}</div>
      <div style={{ fontSize: 22, lineHeight: 1.45 }}>
        <b>{font}</b>
        <br />
        {use}
      </div>
    </div>
  )
}

function Strip({ background, height, children }: { background: BrandColor; height: number; children: ReactNode }) {
  return (
    <div
      style={{
        position: 'relative',
        flex: `0 0 ${height}px`,
        borderRadius: 36,
        overflow: 'hidden',
        background: colors[background],
      }}
    >
      {children}
    </div>
  )
}

export function BrandSheet() {
  return (
    <div
      style={{
        position: 'relative',
        boxSizing: 'border-box',
        width: 1440,
        height: 1590,
        padding: 80,
        display: 'flex',
        flexDirection: 'column',
        gap: 52,
        background: colors.blush,
        color: colors.black,
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <div style={{ display: 'flex', gap: 80, alignItems: 'center' }}>
        <div
          style={{
            position: 'relative',
            flex: '0 0 440px',
            height: 440,
            borderRadius: '50%',
            background: colors.ballet,
            overflow: 'hidden',
          }}
        >
          <Stars
            items={[
              ['bubblegum', -40, -10, 190, -14],
              ['white', 310, 20, 150, 12],
              ['white', -30, 290, 170, 10],
              ['hotPink', 290, 270, 200, -10],
            ]}
          />
          <Logo top={52} width={440} size={134} lineHeight={115} radius={6} drop={7} />
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 22 }}>
          <h2
            className="bubble"
            style={{
              color: colors.hotPink,
              fontSize: 122,
              lineHeight: 1.1,
              whiteSpace: 'nowrap',
              textShadow: stickerShadow({ radius: 6, drop: 7, color: 'black' }),
            }}
          >
            Her Tri Era
          </h2>
          <p style={{ margin: 0, fontSize: 36, lineHeight: 1.35, fontWeight: 500 }}>
            Ran a half marathon. Now training for a triathlon.
          </p>
          <p style={{ margin: 0, fontSize: 24, lineHeight: 1.5 }}>
            Write big over photos. Light pink does most of the work, black and white keep it sharp, and stars run off
            the edges.
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 16 }}>
        {swatches.map((swatch) => <Swatch key={swatch.name} {...swatch} />)}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 40 }}>
        <TypeSample
          font="Her Tri Era Bubble"
          use="Your bubble letters, for headlines"
          className="bubble"
          style={{ fontSize: 84, lineHeight: 1.3, color: colors.hotPink }}
        >
          cookies
        </TypeSample>
        <TypeSample
          font="Her Tri Era Hand"
          use="Your own handwriting, for little notes"
          className="hand"
          style={{ fontSize: 88, lineHeight: 1.24 }}
        >
          day one!
        </TypeSample>
        <TypeSample font="DM Sans" use="Tips, lists and captions" style={{ fontWeight: 700, fontSize: 58, lineHeight: 1.88 }}>
          Here’s how
        </TypeSample>
      </div>

      <Strip background="ballet" height={210}>
        <Stars
          items={[
            ['hotPink', -30, -30, 190, -12],
            ['white', 130, 70, 130, 10],
            ['black', 240, -20, 120, 16],
            ['bubblegum', 340, 60, 190, -8],
          ]}
        />
        <Doodle name="bowClassic" fill="hotPink" ink="black" left={600} top={29} width={180} height={161} />
        <Doodle name="bowTilted" fill="white" ink="hotPink" weight={4.3} left={830} top={23} width={160} height={166} />
        <Doodle name="bowLoose" fill="bubblegum" ink="black" left={1050} top={11} width={150} height={182} />
      </Strip>

      <Strip background="hotPink" height={208}>
        <Doodle name="sun" ink="ballet" left={36} top={28} width={190} height={163} />
        <Doodle name="heart" ink="white" left={262} top={54} width={104} height={103} />
        <Doodle name="asterisk" ink="ballet" left={400} top={58} width={96} height={95} />
        <Doodle name="xoxo" ink="white" left={532} top={54} width={212} height={101} />
        <Doodle name="smile" ink="ballet" left={784} top={58} width={118} height={93} />
        <Doodle name="star" ink="white" left={940} top={48} width={84} height={113} />
        <Doodle name="squiggle" ink="ballet" weight={4} left={1056} top={62} width={190} height={94} />
      </Strip>
    </div>
  )
}
