import { artboards } from './artboards'

const THUMB_WIDTH = 270

function Gallery() {
  return (
    <main className="gallery">
      <h1 className="bubble">her tri era</h1>
      <p><a href="maker.html">Make a new post</a></p>
      <ul>
        {artboards.map(({ id, title, width, height, Component }) => {
          const scale = THUMB_WIDTH / width
          return (
            <li key={id}>
              <a href={`?artboard=${id}`}>
                <div className="thumb" style={{ width: THUMB_WIDTH, height: height * scale }} aria-hidden="true">
                  <div style={{ width, height, transform: `scale(${scale})`, transformOrigin: '0 0' }}>
                    <Component />
                  </div>
                </div>
                {title}
              </a>
            </li>
          )
        })}
      </ul>
    </main>
  )
}

/** Shows the gallery, or one artboard at full size with `?artboard=<id>`. */
export function App() {
  const id = new URLSearchParams(window.location.search).get('artboard')
  const artboard = artboards.find((entry) => entry.id === id)
  return artboard ? <artboard.Component /> : <Gallery />
}
