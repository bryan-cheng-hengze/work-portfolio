import portrait from '@/assets/cinema/portrait-448.webp'
import { Artwork } from './Artwork'

export function Portrait() {
  return (
    <div className="portrait">
      <Artwork src={portrait} alt="Portrait of Bryan Cheng Hengze" width="448" height="448" />
    </div>
  )
}
