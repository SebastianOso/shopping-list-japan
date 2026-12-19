import { FX } from '../utils.js'

export default function Footer() {
  return (
    <footer className="mx-4 border-t border-line pt-5 pb-10 text-mute sm:mx-8">
      <span>¥1 ≈ <b className="font-normal text-fg">{FX}</b> MXN</span>
    </footer>
  )
}
