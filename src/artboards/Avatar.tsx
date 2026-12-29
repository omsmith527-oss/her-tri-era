import { Artboard } from '../components/Artboard'
import { Logo } from '../components/Logo'
import { Stars } from '../components/Stars'
import { colors } from '../tokens'

export function Avatar() {
  return (
    <Artboard background={colors.ballet} height={1080}>
      <Stars
        items={[
          ['bubblegum', 40, 60, 330, -14],
          ['white', 740, 90, 280, 14],
          ['white', 30, 640, 310, 8],
          ['hotPink', 700, 640, 380, -12],
        ]}
      />
      <Logo top={96} width={1080} size={350} lineHeight={301} radius={16} drop={18} />
    </Artboard>
  )
}
