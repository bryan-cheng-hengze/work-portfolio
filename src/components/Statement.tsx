import { Fragment, type CSSProperties } from 'react'

/** Large copy that lights up word by word as it is read. Browsers without
    scroll-driven animation show it fully lit. */
export function Statement({ children }: { children: string }) {
  const words = children.split(' ')
  return (
    <p className="statement" style={{ '--words': words.length } as CSSProperties}>
      {words.map((word, index) => (
        <Fragment key={index}>
          <span style={{ '--word': index } as CSSProperties}>{word}</span>{' '}
        </Fragment>
      ))}
    </p>
  )
}
