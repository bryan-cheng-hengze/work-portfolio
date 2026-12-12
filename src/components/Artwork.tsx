import { useState, type ComponentProps } from 'react'

// Keep the adjacent title and copy usable even when a media request fails.
export function Artwork({ src, ...props }: ComponentProps<'img'> & { src: string, alt: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) return null
  return <img {...props} src={src} onError={() => setFailed(true)} />
}
