import { drawings, type Drawing } from '../components/Doodle'
import { starShapes, type StarSpec } from '../components/Stars'
import leopard from '../doodles/leopard.json'
import { colors, type BrandColor } from '../tokens'

export type Post = {
  format: 'post' | 'story'
  background: 'photo' | 'ballet' | 'black' | 'leopard'
  headline: string
  detail: string
  note: string
  look: 'pink' | 'hot' | 'plain'
  place: 'top' | 'middle'
  doodle: 'none' | 'bowTilted' | 'bowClassic' | 'xoxo' | 'heart' | 'sun' | 'smile'
  doodleSpot: 'left' | 'middle' | 'right'
  /** Index into starLayouts; -1 for no stars. */
  stars: number
  zoom: number
  /** Where the photo sits, -1 to 1 across the part that is cropped off. */
  panX: number
  panY: number
  shade: number
}

export const WIDTH = 1080
export const heightOf = (post: Post) => (post.format === 'story' ? 1920 : 1350)

/** Star arrangements from the original posts, for a 1080 x 1350 canvas. */
export const starLayouts: StarSpec[][] = [
  [['hotPink', -70, 70, 260, -12], ['ballet', 880, 60, 270, 12], ['ballet', -60, 1040, 230, 10], ['hotPink', 880, 1030, 260, -10], ['white', 760, 1170, 100, 12]],
  [['bubblegum', -70, 470, 240, -12], ['hotPink', 900, 520, 260, 12], ['white', 100, 730, 110, 10], ['ballet', 880, 830, 130, -8]],
  [['hotPink', 880, 520, 250, 12], ['white', 850, 740, 120, -10], ['bubblegum', 960, 860, 170, 8], ['ballet', -70, 560, 210, -12], ['hotPink', -40, 790, 120, 14]],
  [['white', -60, 150, 250, -12], ['hotPink', 900, 190, 260, 12], ['hotPink', -50, 1130, 190, 10], ['white', 930, 1080, 220, -10]],
]

const fonts = {
  bubble: `400 100px "Her Tri Era Bubble","Bagel Fat One",sans-serif`,
  hand: `400 100px "Her Tri Era Hand","Caveat",cursive`,
  serif: `italic 400 100px "Instrument Serif",Georgia,serif`,
  label: `700 100px "DM Sans",sans-serif`,
}
type Font = keyof typeof fonts
const fontAt = (font: Font, size: number) => fonts[font].replace('100px', `${size}px`)

/** Loads the fonts the post needs, fallbacks included. Canvas text doesn't trigger loading. */
export async function loadFonts(post: Post) {
  const text = `her tri era ${post.headline}${post.detail}${post.note}`
  // Caveat is only loaded at 700, so ask for each face by its own weight.
  const faces = [...Object.values(fonts), '700 100px "Caveat"']
  await Promise.all(faces.map((face) => document.fonts.load(face, text)))
}

type Block = { font: Font; lines: string[]; size: number; lineHeight: number; height: number }

/** Wraps text to a width. A word too wide for it is split, or if `split` is off, gives null. */
function wrap(ctx: CanvasRenderingContext2D, text: string, width: number, split: boolean): string[] | null {
  const lines: string[] = []
  const fits = (line: string) => ctx.measureText(line).width <= width
  for (const paragraph of text.trim().split('\n')) {
    let line = ''
    for (const word of paragraph.split(/\s+/)) {
      const next = line ? `${line} ${word}` : word
      if (fits(next)) {
        line = next
        continue
      }
      if (line) lines.push(line)
      line = word
      if (fits(word)) continue
      if (!split) return null
      line = ''
      for (const letter of word) {
        if (line && !fits(line + letter)) {
          lines.push(line)
          line = ''
        }
        line += letter
      }
    }
    lines.push(line)
  }
  return lines
}

/** Largest size, up to `max`, at which the text fits the box. Words are only split once they get small. */
function fit(
  ctx: CanvasRenderingContext2D, font: Font, text: string, max: number, width: number, height: number, lineHeight: number,
): Block | null {
  if (!text.trim()) return null
  let block: Block | null = null
  for (let size = max; size >= 16; size -= 2) {
    ctx.font = fontAt(font, size)
    const lines = wrap(ctx, text, width, size <= 80)
    if (!lines) continue
    block = { font, lines, size, lineHeight, height: lines.length * size * lineHeight }
    if (block.height <= height) break
  }
  return block
}

type Paint = { color: BrandColor; edge?: BrandColor; soft?: boolean }

function drawBlock(ctx: CanvasRenderingContext2D, block: Block, top: number, { color, edge, soft }: Paint) {
  ctx.save()
  ctx.font = fontAt(block.font, block.size)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  ctx.lineJoin = 'round'
  const step = block.size * block.lineHeight
  const metrics = ctx.measureText('x')
  const ascent = metrics.fontBoundingBoxAscent
  const baseline = (step - ascent - metrics.fontBoundingBoxDescent) / 2 + ascent
  const each = (paint: (line: string, y: number) => void) =>
    block.lines.forEach((line, i) => paint(line, top + i * step + baseline))

  if (edge) {
    // Same proportions as the sticker headlines, thinner on small text.
    const radius = Math.min(9, block.size * 0.07)
    const drop = radius * (4 / 3)
    ctx.lineWidth = radius * 2
    for (const [offset, name] of [[drop, edge], [0, 'white']] as const) {
      ctx.strokeStyle = ctx.fillStyle = colors[name]
      each((line, y) => {
        ctx.strokeText(line, WIDTH / 2, y + offset)
        ctx.fillText(line, WIDTH / 2, y + offset)
      })
    }
  }
  if (soft) {
    ctx.shadowColor = 'rgba(0,0,0,.65)'
    ctx.shadowBlur = 14
    ctx.shadowOffsetY = 2
  }
  ctx.fillStyle = ctx.strokeStyle = colors[color]
  each((line, y) => ctx.fillText(line, WIDTH / 2, y))
  if (block.font === 'hand') {
    ctx.shadowColor = 'transparent'
    ctx.lineWidth = block.size * 0.018
    each((line, y) => ctx.strokeText(line, WIDTH / 2, y))
  }
  ctx.restore()
}

/** How far the zoomed photo sticks out past the canvas on each axis. */
export function photoOverflow(post: Post, photo: HTMLCanvasElement) {
  const height = heightOf(post)
  const scale = Math.max(WIDTH / photo.width, height / photo.height) * post.zoom
  return { scale, x: photo.width * scale - WIDTH, y: photo.height * scale - height }
}

function drawPhoto(ctx: CanvasRenderingContext2D, post: Post, photo: HTMLCanvasElement) {
  const { scale, x, y } = photoOverflow(post, photo)
  ctx.drawImage(photo, (-x * (1 + post.panX)) / 2, (-y * (1 + post.panY)) / 2, photo.width * scale, photo.height * scale)

  const height = heightOf(post)
  const shade = ctx.createLinearGradient(0, 0, 0, height)
  const ink = (alpha: number) => `rgba(22,18,20,${alpha})`
  shade.addColorStop(0, ink(post.shade * 0.35))
  shade.addColorStop(0.38, ink(0))
  shade.addColorStop(0.52, ink(0))
  shade.addColorStop(1, ink(post.shade))
  ctx.fillStyle = shade
  ctx.fillRect(0, 0, WIDTH, height)
}

function drawLeopard(ctx: CanvasRenderingContext2D, height: number) {
  const scale = height / 1350
  ctx.save()
  ctx.translate((WIDTH - WIDTH * scale) / 2, 0)
  ctx.scale(scale, scale)
  ctx.fillStyle = colors.bubblegum
  for (const [cx, cy, rx, ry] of leopard.spots) {
    ctx.beginPath()
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.strokeStyle = colors.black
  ctx.lineCap = 'round'
  for (const [width, d] of leopard.strokes) {
    ctx.lineWidth = Number(width)
    ctx.stroke(new Path2D(String(d)))
  }
  ctx.restore()
}

type Box = { left: number; right: number; top: number; bottom: number }

/** One box per line of text, so stars can keep clear of the words. */
function textBoxes(ctx: CanvasRenderingContext2D, block: Block, top: number): Box[] {
  ctx.font = fontAt(block.font, block.size)
  const step = block.size * block.lineHeight
  return block.lines.map((line, i) => {
    const half = ctx.measureText(line).width / 2
    return { left: WIDTH / 2 - half, right: WIDTH / 2 + half, top: top + i * step, bottom: top + (i + 1) * step }
  })
}

function drawStars(ctx: CanvasRenderingContext2D, post: Post, avoid: Box[]) {
  const stretch = heightOf(post) / 1350
  starLayouts[post.stars]?.forEach(([name, left, top, size, rotate], i) => {
    const radius = size * 0.46
    const y = top * stretch + size / 2
    let x = left + size / 2
    // Slide the star toward its edge until it clears the words; drop it if too little would show.
    const side = x < WIDTH / 2 ? -1 : 1
    for (const box of avoid) {
      if (y + radius < box.top || y - radius > box.bottom) continue
      x = side < 0 ? Math.min(x, box.left - radius) : Math.max(x, box.right + radius)
    }
    if (x < -radius * 0.5 || x > WIDTH + radius * 0.5) return

    // Ballet stars would vanish on ballet, or cut into the white leopard card.
    const swap = { ballet: 'white', leopard: 'bubblegum', black: 'ballet', photo: 'ballet' } as const
    const color = colors[name === 'ballet' ? swap[post.background] : name]
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate((rotate * Math.PI) / 180)
    ctx.scale(size / 100, size / 100)
    ctx.translate(-50, -50)
    const path = new Path2D(`M${starShapes[i % starShapes.length].replaceAll(' ', 'L')}Z`)
    ctx.fillStyle = ctx.strokeStyle = color
    ctx.lineWidth = 5
    ctx.lineJoin = 'round'
    ctx.fill(path)
    ctx.stroke(path)
    ctx.restore()
  })
}

function drawDoodle(ctx: CanvasRenderingContext2D, post: Post, bottom: number, inset: number) {
  if (post.doodle === 'none') return
  const drawing: Drawing = drawings[post.doodle]
  const [vx, vy, vw, vh] = drawing.viewBox.split(' ').map(Number)
  const scale = Math.min(220 / vw, 170 / vh)
  const width = vw * scale
  const left = { left: inset, middle: (WIDTH - width) / 2, right: WIDTH - inset - width }[post.doodleSpot]
  const dark = post.background === 'black' || post.background === 'photo'
  const paper = post.background === 'leopard'

  ctx.save()
  ctx.translate(left, bottom - vh * scale)
  ctx.scale(scale, scale)
  ctx.translate(-vx, -vy)
  if (drawing.fill) {
    ctx.fillStyle = dark ? colors.bubblegum : colors.hotPink
    ctx.fill(new Path2D(drawing.fill))
    ctx.fillStyle = colors.black
  } else {
    ctx.fillStyle = dark ? colors.white : paper ? colors.hotPink : colors.black
  }
  ctx.fill(new Path2D(drawing.ink), 'evenodd')
  ctx.restore()
}

export function draw(ctx: CanvasRenderingContext2D, post: Post, photo: HTMLCanvasElement | null) {
  const height = heightOf(post)
  const story = post.format === 'story'
  const card = post.background === 'leopard'
  const onPhoto = post.background === 'photo'
  const dark = onPhoto || post.background === 'black'

  ctx.clearRect(0, 0, WIDTH, height)
  ctx.fillStyle = post.background === 'black' ? colors.black : colors.ballet
  ctx.fillRect(0, 0, WIDTH, height)
  if (onPhoto && photo) drawPhoto(ctx, post, photo)
  if (card) {
    drawLeopard(ctx, height)
    ctx.fillStyle = colors.white
    ctx.beginPath()
    ctx.roundRect(120, story ? 300 : 190, 840, height - (story ? 640 : 380), 64)
    ctx.fill()
  }

  // Stories keep clear of Instagram's own buttons at the top and bottom.
  const top = (story ? 270 : 100) + (card ? (story ? 90 : 150) : 0)
  const bottom = height - (story ? 350 : 56) - (card ? (story ? 50 : 180) : 0)
  const width = card ? 740 : 940
  const text: Paint = { color: dark ? 'white' : 'black', soft: onPhoto }

  const label: Block = { font: 'label', lines: ['her tri era'], size: 30, lineHeight: 1.3, height: 39 }
  let y = bottom - label.height
  const blocks: [block: Block, top: number, paint: Paint][] = [
    [label, y, { ...text, color: post.background === 'black' ? 'ballet' : text.color }],
  ]

  const note = fit(ctx, 'hand', post.note, 112, width, card ? 180 : 230, 1.2)
  if (note) {
    y -= note.height + 24
    blocks.push([note, y, { ...text, color: dark ? 'ballet' : 'black' }])
  }
  const detail = fit(ctx, 'serif', post.detail, 66, width, card ? 120 : 150, 1.12)
  if (detail) {
    y -= detail.height + 20
    blocks.push([detail, y, text])
  }

  const doodleSpace = post.doodle === 'none' ? 0 : 200
  const middle = post.place === 'middle'
  const headline = fit(ctx, 'bubble', post.headline, 280, width, Math.min(460, y - top - doodleSpace - 40), 1.08)
  let headlineTop = top
  if (headline) {
    if (middle) headlineTop = top + doodleSpace + (y - top - doodleSpace - headline.height) / 2
    const look = post.look === 'plain' && onPhoto ? 'pink' : post.look
    const paint: Paint = {
      pink: { color: 'bubblegum', edge: 'hotPink' },
      hot: { color: 'hotPink', edge: 'black' },
      plain: { color: post.background === 'black' ? 'bubblegum' : 'hotPink' },
    }[look] as Paint
    blocks.push([headline, headlineTop, paint])
  }

  // Outlined words can sit on top of a star; plain ones can't.
  drawStars(ctx, post, blocks.flatMap(([block, y, paint]) => (paint.edge ? [] : textBoxes(ctx, block, y))))
  for (const [block, y, paint] of blocks) drawBlock(ctx, block, y, paint)
  // Doodles sit above a middle headline, or above the lower text otherwise.
  drawDoodle(ctx, post, middle && headline ? headlineTop - 24 : y - 24, card ? 170 : 70)
}
