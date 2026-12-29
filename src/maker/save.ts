type Downloads = { save(request: { filename: string; data: Blob }): Promise<unknown> }
type ClaudeHost = { use(name: string): Promise<unknown> }

// When the page is hosted as a Claude artifact, saving goes through its host.
const host = (window as { claude?: ClaudeHost }).claude
let hosted: Downloads | null = null
void host?.use?.('downloads').then((downloads) => {
  hosted = downloads as Downloads | null
})

export type SaveOutcome = 'saved' | 'cancelled' | 'unavailable'

/** Saves the picture. "unavailable" means the page should show it for saving by hand. */
export async function savePicture(blob: Blob, filename: string): Promise<SaveOutcome> {
  if (hosted) {
    try {
      await hosted.save({ filename, data: blob })
      return 'saved'
    } catch (error) {
      const code = (error as { code?: string }).code
      return code === 'declined' || code === 'rate_limited' ? 'cancelled' : 'unavailable'
    }
  }
  if (host) return 'unavailable'

  // On a phone the share sheet can put the picture straight into Photos.
  const file = new File([blob], filename, { type: 'image/png' })
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] })
      return 'saved'
    } catch (error) {
      return (error as Error).name === 'AbortError' ? 'cancelled' : 'unavailable'
    }
  }
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = filename
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 10_000)
  return 'saved'
}
