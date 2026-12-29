import { Artboard } from '../components/Artboard'
import { Stars, type StarSpec } from '../components/Stars'
import { Label, stickerShadow, Text } from '../components/Text'
import { colors, type BrandColor } from '../tokens'

type Props = {
  number?: number
  background: BrandColor
  title: string[]
  titleSize: number
  note: string[]
  noteSize?: number
  stars: StarSpec[]
}

const lines = (text: string[]) => text.map((line) => <span key={line} style={{ display: 'block' }}>{line}</span>)

/** A tip told with words only: a big headline and a handwritten note, centered together. */
function WordTip({ number, background, title, titleSize, note, noteSize = 100, stars }: Props) {
  const ink = background === 'ballet' ? 'black' : 'white'
  const titleHeight = title.length * titleSize * 1.06
  const gap = 80
  const top = 690 - (titleHeight + gap + note.length * noteSize * 1.14) / 2
  return (
    <Artboard background={colors[background]}>
      <Stars items={stars} />
      {number && <Label left={60} top={48} size={38} color={ink}>0 to 2:11</Label>}
      {number && <Label right={60} top={48} size={38} color={ink}>{number} of 5</Label>}
      <Text
        variant="bubble" left={0} top={top} width={1080} size={titleSize} lineHeight={1.06} nowrap
        color={background === 'hotPink' ? 'bubblegum' : 'hotPink'}
        shadow={stickerShadow({ radius: 13, drop: 16, color: background === 'black' ? 'bubblegum' : 'black' })}
      >
        {lines(title)}
      </Text>
      <Text variant="hand" left={0} top={top + titleHeight + gap} width={1080} size={noteSize} lineHeight={1.14} color={ink} nowrap>
        {lines(note)}
      </Text>
      <Label left={0} right={0} bottom={44} color={ink}><div style={{ textAlign: 'center' }}>her tri era</div></Label>
    </Artboard>
  )
}

export const WordPace = () => (
  <WordTip
    number={1} background="ballet" title={['run your', 'normal', 'pace']} titleSize={212}
    note={['the one from your', 'training runs. that’s it']}
    stars={[['bubblegum', -80, 640, 230, -12], ['white', 890, 610, 230, 12], ['white', -60, 1165, 190, 10], ['hotPink', 940, 1165, 190, -10]]}
  />
)

export const WordOverthink = () => (
  <WordTip
    number={2} background="hotPink" title={['don’t', 'overthink', 'it']} titleSize={206}
    note={['it’s just a couple of 5ks.', 'your body can handle it']} noteSize={94}
    stars={[['ballet', 30, 180, 210, -12], ['bubblegum', 850, 170, 200, 12], ['bubblegum', 110, 640, 200, 10], ['white', 790, 650, 190, -10]]}
  />
)

export const WordFuel = () => (
  <WordTip
    number={3} background="ballet" title={['eat. drink', 'electrolytes.']} titleSize={156}
    note={['make sure you hydrate', 'before, during and after']} noteSize={96}
    stars={[['white', -60, 170, 250, -12], ['hotPink', 880, 160, 260, 12], ['hotPink', -50, 1060, 210, 10], ['white', 880, 1040, 240, -10]]}
  />
)

export const WordFun = () => (
  <WordTip
    number={4} background="black" title={['have fun', 'with it']} titleSize={220}
    note={['treadmill: music videos.', 'outside: nature.']}
    stars={[['hotPink', -60, 115, 190, -12], ['ballet', 930, 115, 190, 12], ['bubblegum', -50, 1080, 210, 10], ['hotPink', 890, 1070, 230, -10]]}
  />
)

export const WordTreat = () => (
  <WordTip
    number={5} background="ballet" title={['treat', 'yourself', 'after!!!']} titleSize={214}
    note={['you just ran 13.1 miles.', 'get the treat']}
    stars={[['hotPink', -50, 190, 240, -12], ['white', 880, 200, 240, 12], ['white', -40, 1090, 210, 10], ['bubblegum', 900, 1080, 210, -10]]}
  />
)

export const WordEnd = () => (
  <WordTip
    background="hotPink" title={['send this to', 'someone', 'running their', 'first half']} titleSize={148}
    note={['or save it for later', 'if that’s you']}
    stars={[['ballet', -60, 40, 200, -12], ['bubblegum', 940, 50, 190, 12], ['bubblegum', -50, 1080, 210, 10], ['white', 890, 1070, 220, -10]]}
  />
)
