import portrait from '@/assets/cinema/portrait.webp'
import { Artwork } from './Artwork'

export function Portrait() {
  return (
    <div className="portrait">
      <Artwork src={portrait} alt="Portrait of Bryan Cheng Hengze" width="1254" height="1254" fetchPriority="high" />
    </div>
  )
}
