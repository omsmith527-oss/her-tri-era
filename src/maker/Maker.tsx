import { useEffect, useRef, useState, type ChangeEvent, type PointerEvent } from 'react'
import { draw, heightOf, loadFonts, photoOverflow, starLayouts, WIDTH, type Post } from './draw'
import { savePicture } from './save'

const DRAFT = 'her-tri-era-post'

const starter: Post = {
  format: 'post',
  background: 'ballet',
  headline: 'long run\nday',
  detail: 'Slow miles still count.',
  note: 'cookies after',
  look: 'pink',
  place: 'top',
  doodle: 'bowTilted',
  doodleSpot: 'middle',
  stars: 0,
  zoom: 1,
  panX: 0,
  panY: 0,
  shade: 0.7,
}

function loadDraft(): Post {
  try {
    const draft = { ...starter, ...JSON.parse(localStorage.getItem(DRAFT) ?? '{}') }
    // The photo itself isn't kept, so a photo draft reopens on pink.
    return draft.background === 'photo' ? { ...draft, background: 'ballet' } : draft
  } catch {
    return starter
  }
}

/** Reads a chosen picture, scaled down so large phone photos stay quick to edit. */
async function readPhoto(file: File): Promise<HTMLCanvasElement> {
  const image = new Image()
  image.src = URL.createObjectURL(file)
  try {
    await image.decode()
    const scale = Math.min(1, 2800 / Math.max(image.naturalWidth, image.naturalHeight))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(image.naturalWidth * scale)
    canvas.height = Math.round(image.naturalHeight * scale)
    canvas.getContext('2d')!.drawImage(image, 0, 0, canvas.width, canvas.height)
    return canvas
  } finally {
    URL.revokeObjectURL(image.src)
  }
}

type ChoiceProps<T extends string> = {
  legend: string
  value: T
  options: readonly (readonly [value: T, label: string])[]
  onChange: (value: T) => void
}

function Choice<T extends string>({ legend, value, options, onChange }: ChoiceProps<T>) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="choices">
        {options.map(([option, label]) => (
          <label key={option}>
            <input type="radio" name={legend} checked={value === option} onChange={() => onChange(option)} />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

type SliderProps = { label: string; value: number; min: number; max: number; onChange: (value: number) => void }

function Slider({ label, value, min, max, onChange }: SliderProps) {
  return (
    <label className="slider">
      {label}
      <input type="range" min={min} max={max} step={0.01} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  )
}

const clamp = (value: number) => Math.max(-1, Math.min(1, value))

export function Maker() {
  const [post, setPost] = useState(loadDraft)
  const [photo, setPhoto] = useState<HTMLCanvasElement | null>(null)
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)
  const [picture, setPicture] = useState<string | null>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const picker = useRef<HTMLInputElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const drag = useRef<{ x: number; y: number } | null>(null)

  const change = (part: Partial<Post>) => setPost((current) => ({ ...current, ...part }))
  const height = heightOf(post)

  useEffect(() => {
    let current = true
    const paint = () => current && draw(canvas.current!.getContext('2d')!, post, photo)
    paint()
    // Paint again once any newly needed font has arrived.
    loadFonts(post).then(paint, () => {})
    try {
      localStorage.setItem(DRAFT, JSON.stringify(post))
    } catch {
      // Private browsing: the draft just isn't remembered.
    }
    return () => {
      current = false
    }
  }, [post, photo])

  useEffect(() => {
    if (picture) dialog.current?.showModal()
  }, [picture])

  async function choosePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    try {
      setPhoto(await readPhoto(file))
      change({ background: 'photo', zoom: 1, panX: 0, panY: 0 })
      setMessage('')
    } catch {
      setMessage('That photo could not be opened. Try a JPG or PNG, or a screenshot of it.')
    }
  }

  function chooseBackground(background: Post['background']) {
    if (background === 'photo' && !photo) picker.current?.click()
    else change({ background })
  }

  function movePhoto(event: PointerEvent<HTMLCanvasElement>) {
    if (!drag.current || !photo) return
    const perPixel = WIDTH / event.currentTarget.clientWidth
    const dx = (event.clientX - drag.current.x) * perPixel
    const dy = (event.clientY - drag.current.y) * perPixel
    drag.current = { x: event.clientX, y: event.clientY }
    setPost((current) => {
      const over = photoOverflow(current, photo)
      return {
        ...current,
        panX: over.x > 1 ? clamp(current.panX - (2 * dx) / over.x) : current.panX,
        panY: over.y > 1 ? clamp(current.panY - (2 * dy) / over.y) : current.panY,
      }
    })
  }

  async function save() {
    setSaving(true)
    setMessage('')
    try {
      await loadFonts(post)
      draw(canvas.current!.getContext('2d')!, post, photo)
      const blob = await new Promise<Blob | null>((done) => canvas.current!.toBlob(done, 'image/png'))
      if (!blob) throw new Error('no picture')
      const name = post.headline.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40)
      const outcome = await savePicture(blob, `${name || 'her-tri-era'}.png`)
      if (outcome === 'saved') setMessage('Your picture is ready.')
      if (outcome === 'unavailable') setPicture(URL.createObjectURL(blob))
    } catch {
      setMessage('The picture could not be made. Try again, or use a smaller photo.')
    } finally {
      setSaving(false)
    }
  }

  const usingPhoto = post.background === 'photo' && photo !== null

  return (
    <main className="maker">
      <section className="stage" aria-label="Preview">
        <canvas
          ref={canvas}
          width={WIDTH}
          height={height}
          role="img"
          aria-label={`Preview: ${[post.headline, post.detail, post.note].filter(Boolean).join('. ')}`}
          className={usingPhoto ? 'draggable' : undefined}
          onPointerDown={(event) => {
            if (!usingPhoto) return
            event.currentTarget.setPointerCapture(event.pointerId)
            drag.current = { x: event.clientX, y: event.clientY }
          }}
          onPointerMove={movePhoto}
          onPointerUp={() => (drag.current = null)}
          onPointerCancel={() => (drag.current = null)}
        />
      </section>

      <div className="controls">
        <h1 className="bubble">post maker</h1>

        <label className="field">
          Headline
          <textarea id="headline" rows={2} maxLength={80} value={post.headline} onChange={(e) => change({ headline: e.target.value })} />
        </label>
        <label className="field">
          Small line
          <input id="detail" maxLength={100} value={post.detail} onChange={(e) => change({ detail: e.target.value })} />
        </label>
        <label className="field">
          Handwritten note
          <input id="note" maxLength={60} value={post.note} onChange={(e) => change({ note: e.target.value })} />
        </label>

        <Choice
          legend="Background"
          value={post.background}
          options={[['photo', 'Photo'], ['ballet', 'Pink'], ['black', 'Black'], ['leopard', 'Leopard']]}
          onChange={chooseBackground}
        />
        <input ref={picker} id="photo" type="file" accept="image/*" hidden onChange={choosePhoto} />
        {usingPhoto && (
          <div className="photo">
            <p>Drag the picture to move your photo.</p>
            <Slider label="Zoom" min={1} max={3} value={post.zoom} onChange={(zoom) => change({ zoom })} />
            <Slider label="Left and right" min={-1} max={1} value={post.panX} onChange={(panX) => change({ panX })} />
            <Slider label="Up and down" min={-1} max={1} value={post.panY} onChange={(panY) => change({ panY })} />
            <Slider label="Darken behind text" min={0} max={0.95} value={post.shade} onChange={(shade) => change({ shade })} />
            <button type="button" onClick={() => picker.current?.click()}>Change photo</button>
          </div>
        )}

        <Choice
          legend="Size"
          value={post.format}
          options={[['post', 'Post'], ['story', 'Story']]}
          onChange={(format) => change({ format })}
        />
        <Choice
          legend="Headline style"
          value={usingPhoto && post.look === 'plain' ? 'pink' : post.look}
          options={
            usingPhoto
              ? [['pink', 'Light pink'], ['hot', 'Hot pink']]
              : [['pink', 'Light pink'], ['hot', 'Hot pink'], ['plain', 'No outline']]
          }
          onChange={(look) => change({ look })}
        />
        <Choice
          legend="Headline place"
          value={post.place}
          options={[['top', 'Top'], ['middle', 'Middle']]}
          onChange={(place) => change({ place })}
        />
        <Choice
          legend="Doodle"
          value={post.doodle}
          options={[
            ['none', 'None'], ['bowTilted', 'Bow'], ['bowClassic', 'Big bow'], ['xoxo', 'xoxo'],
            ['heart', 'Heart'], ['sun', 'Sun'], ['smile', 'Smile'],
          ]}
          onChange={(doodle) => change({ doodle })}
        />
        {post.doodle !== 'none' && (
          <Choice
            legend="Doodle place"
            value={post.doodleSpot}
            options={[['left', 'Left'], ['middle', 'Middle'], ['right', 'Right']]}
            onChange={(doodleSpot) => change({ doodleSpot })}
          />
        )}
        <fieldset>
          <legend>Stars</legend>
          <div className="choices">
            <button type="button" onClick={() => change({ stars: (post.stars + 1) % starLayouts.length })}>
              {post.stars < 0 ? 'Add stars' : 'Shuffle stars'}
            </button>
            {post.stars >= 0 && <button type="button" onClick={() => change({ stars: -1 })}>No stars</button>}
          </div>
        </fieldset>
      </div>

      <div className="save">
        <p role="status">{message}</p>
        <button type="button" onClick={save} disabled={saving}>{saving ? 'Saving…' : 'Save picture'}</button>
      </div>

      <dialog ref={dialog} aria-label="Your picture" onClose={() => setPicture(null)}>
        <p>Press and hold the picture (or right-click it) to save it.</p>
        {picture && <img src={picture} alt="Your finished post" />}
        <button type="button" onClick={() => dialog.current?.close()}>Close</button>
      </dialog>
    </main>
  )
}
