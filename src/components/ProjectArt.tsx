import type { CSSProperties, ReactNode } from 'react'
import { Development, Planning, Pricing, Processing, Quality, Verification } from './ProjectDiagrams'

/*
 * Every drawing fills an 800 × 440 viewBox. Each one is split into the parts
 * that carry its meaning, and App.css moves those parts:
 *   aiops              traces rise, with one unusual peak
 *   data-streaming     payment events travel along the streams
 *   reporting          the layers of a report lift apart
 *   access-management  panels open towards the one with the key
 *   fraud-detection    the riskiest payments stand up from the field
 *   ai-assistants      a question finds its path between the sources
 *   automation         the same work goes round and is checked each time
 *   ProjectDiagrams    processing lanes, handoffs, a lens, a price gap,
 *                      a sales funnel and a verification seal
 */

function at(order: number, extra?: Record<string, string | number>) {
  return { '--order': order, ...extra } as CSSProperties
}

const traces = [
  'M94 111C153 118 188 118 244 125S319 107 371 107C417 107 430 105 471 105S523 112 573 114S678 139 754 118',
  'M92 123C153 135 188 137 244 136S319 125 372 119C420 119 433 114 474 114S526 124 576 126S678 150 752 132',
  'M89 136C153 147 188 155 244 147S319 143 373 130C422 130 435 122 476 122S528 135 578 137S678 158 749 146',
  'M87 149C153 154 188 172 244 157S319 161 374 142C425 142 438 126 479 126S531 147 581 149S678 164 747 159',
  'M84 163C153 160 188 186 244 166S319 179 375 154C427 154 440 125 481 125S533 159 583 161S678 170 744 171',
  'M82 177C153 171 188 198 244 176S319 194 376 166C430 166 443 118 484 118S536 171 586 173S678 174 742 182',
  'M80 191C153 187 188 208 244 185S319 208 377 177C433 177 446 104 487 104S539 182 589 184S678 179 740 192',
  'M77 205C153 204 188 216 244 195S319 220 378 189C435 189 448 88 489 88S541 194 591 196S678 185 737 201',
  'M75 218C153 218 188 222 244 205S319 229 379 201C438 201 451 72 492 72S544 206 594 208S678 193 735 210',
  'M72 230C153 226 188 226 244 216S319 236 380 212C440 212 453 64 494 64S546 217 596 219S678 203 732 220',
  'M70 242C153 232 188 231 244 228S319 242 381 224C443 224 456 69 497 69S549 229 599 231S678 214 730 230',
  'M68 253C153 241 188 236 244 241S319 248 382 236C446 236 459 88 500 88S552 241 602 243S678 229 728 241',
  'M65 263C153 255 188 242 244 254S319 253 383 247C448 247 461 119 502 119S554 252 604 254S678 245 725 253',
  'M63 273C153 273 188 250 244 268S319 258 384 259C451 259 464 158 505 158S557 264 607 266S678 262 723 266',
  'M60 282C153 288 188 260 244 281S319 265 385 271C453 271 466 198 507 198S559 276 609 278S678 281 720 279',
  'M58 292C153 297 188 272 244 295S319 274 386 283C456 283 469 235 510 235S562 288 612 290S678 299 718 293',
  'M56 301C153 303 188 287 244 309S319 285 387 294C459 294 472 265 513 265S565 299 615 301S678 317 716 307',
  'M53 311C153 311 188 304 244 323S319 298 388 306C461 306 474 290 515 290S567 311 617 313S678 334 713 321',
  'M51 322C153 324 188 322 244 335S319 314 389 318C464 318 477 309 518 309S570 323 620 325S678 349 711 334',
  'M48 333C153 341 188 341 244 347S319 330 390 329C466 329 479 325 520 325S572 334 622 336S678 361 708 346',
  'M46 346C153 357 188 360 244 358S319 348 391 341C469 341 482 339 523 339S575 346 625 348S678 371 706 357',
]
const unusual = 10

function Aiops() {
  return traces.map((line, index) => {
    const [, x, y] = line.match(/^M(\d+) (\d+)/)!
    return (
      <g className="trace" key={y} style={at(Math.abs(index - unusual), { '--base': y + 'px' })}>
        <path className="mask" d={line + 'V430H' + x + 'Z'} />
        <path className={index === unusual ? 'hot' : 'ink'} d={line} />
        {index === unusual && (
          <>
            <circle className="halo" cx="497" cy="69" r="18" />
            <circle className="spot" cx="497" cy="69" r="8" />
          </>
        )}
      </g>
    )
  })
}

// Sixteen parallel streams cross at two points on their way to the consumers.
const streams = Array.from({ length: 16 }, (_, index) => {
  const [enter, low, leave] = [139 + index * 35 / 3, 391 - index * 32 / 3, 63 + index * 11]
  const [a, b, c] = [270 - index * 10 / 3, 271 + index * 7.53, 532 - index * 5 / 3]
  const y = (value: number) => Number(value.toFixed(1))
  return `M-25 ${y(enter)}H110C${y(a)} ${y(enter)} ${y(b)} ${y(low)} 403 ${y(low)}S${y(c)} ${y(leave)} 705 ${y(leave)}H825`
})

function DataStreaming() {
  return (
    <>
      <g className="streams">{streams.map(line => <path className="ink" key={line} d={line} />)}</g>
      {streams.map((line, index) => index % 2 === 0 && (
        <path className="event" key={line} d={line} pathLength="1000" strokeDasharray="13 237"
          style={at(index, { '--phase': (index * 71) % 250, '--pace': 5.5 + (index % 5) * .8 + 's' })} />
      ))}
    </>
  )
}

const tableRows = [
  'M-155 75.3L-140 70.1 -129 73.9 -144 79.2Z',
  'M-135 82.3L-80 63.1 -69 66.9 -124 86.2Z',
  'M-115 89.3L-76 75.7 -65 79.5 -104 93.2Z',
  'M-95 96.4L-48 79.9 -37 83.7 -84 100.2Z',
  'M-75 103.4L9 73.9 20 77.8 -64 107.2Z',
  'M-55 110.4L18 84.8 29 88.6 -44 114.2Z',
  'M-35 117.4L59 84.4 70 88.3 -24 121.2Z',
  'M-15 124.4L45 103.4 56 107.2 -4 128.2Z',
  'M5 131.4L59 112.5 70 116.3 16 135.2Z',
  'M25 138.4L116 106.5 127 110.4 36 142.2Z',
  'M45 145.4L155 106.9 166 110.7 56 149.3Z',
]
const columns = [[-182, 102.3, 81.3], [-166, 107.9, 83.9], [-150, 113.5, 86.7], [-134, 119.1, 89.9], [-118, 124.7, 93.6], [-102, 130.3, 97.9], [-86, 135.9, 102.9], [-70, 141.5, 108.7], [-54, 147.1, 115.2], [-38, 152.7, 122.4], [-22, 158.3, 130.1], [-6, 163.9, 138.3], [10, 162.5, 139.8], [26, 156.9, 137.2], [42, 151.3, 134.5], [58, 145.7, 131.6], [74, 140.1, 128.2], [90, 134.5, 124.2], [106, 128.9, 119.6], [122, 123.3, 114.3], [138, 117.7, 108.2], [154, 112.1, 101.4], [170, 106.5, 94], [186, 100.9, 86]]

function Sheet({ order, y, children }: { order: number, y: number, children: ReactNode }) {
  return (
    <g transform={`translate(409 ${y})`}>
      <g className="sheet-group" style={at(order)}>
        <path className="sheet" d="M0 0 274 96 0 192 -274 96Z" />
        <path className="edge" d="M-274 96v11L0 203l274-96V96L0 192ZM0 192v11" />
        {children}
      </g>
    </g>
  )
}

function Reporting() {
  return (
    <g transform="translate(39 16) scale(.88)">
      <Sheet order={2} y={221}>
        {columns.map(([x, bottom, top]) => <path className="column" key={x} d={`M${x} ${bottom}V${top}`} />)}
      </Sheet>
      <Sheet order={1} y={127}>
        <path className="fine" d="M35 155 196 98M37 147 198 90M39 139 200 82M41 131 202 74M43 123 204 66M45 115 206 58" />
        <path className="ink" d="M-204 92-104 127M-191 105-90 140M-178 118-76 153M-165 131-62 166M-137 144-47 175" />
      </Sheet>
      <Sheet order={0} y={33}>
        <path className="fine" d="M-13 26.3 199 100.6M-48 38.5 164 112.8M-83 50.8 129 125.1M-118 63.1 94 137.3M-153 75.3 59 149.6" />
        {tableRows.map(row => <path className="solid" key={row} d={row} />)}
        <path className="hot trend" pathLength="1" d="M-100 59.6-40 52.6-36 65.2-8 69.4 49 63.4 58 74.3 99 73.9 85 92.8 99 102 156 96 195 96.4" />
        <path className="ink" d="M-181 87.2-52 132.4M-193 91.4-64 136.6M-205 95.6-130 121.9" />
        <path className="column" d="M-15 137-48 148.6M6 144.4-27 155.9M27 151.7-6 163.3" />
      </Sheet>
    </g>
  )
}

const panels = [7, 11, 15, 19].map((gap, order) => ({
  x: 131 + order * 78,
  y: 215 + order * 18,
  bars: Array.from({ length: Math.floor(203 / gap) + 1 }, (_, bar) => `M${10 + bar * gap}-81V145`).join(''),
}))
const pins = Array.from({ length: 56 }, (_, pin) => [20 + (pin % 7) * 31, -68 + Math.floor(pin / 7) * 29])

function Panel({ order, x, y, children }: { order: number, x: number, y: number, children: ReactNode }) {
  return (
    <g className="panel-group" style={at(order)}>
      <g transform={`translate(${x} ${y}) skewY(-22)`}>
        <path className="sheet" d="M0-91H226V154H0Z" />
        <path className="edge" d="M0-91l-8-7h226l8 7M0-91v245l-8-7V-98" />
        {children}
      </g>
    </g>
  )
}

function AccessManagement() {
  return (
    <g transform="translate(40 8) scale(.9)">
      {panels.map(({ x, y, bars }, order) => (
        <Panel key={x} order={order} x={x} y={y}><path className="fine" d={bars} /></Panel>
      ))}
      <Panel order={4} x={443} y={287}>
        {pins.map(([x, y]) => <circle className="solid" key={x + ',' + y} cx={x} cy={y} r="3.5" />)}
        <path className="key" d="M91 33a36 36 0 1 1 44 0l12 64H79Z" />
      </Panel>
    </g>
  )
}

// A field of payments. Each flag is [column, row, height above the field].
const place = (column: number, row: number) => [400 + (column - row) * 20.5, 128 + (column + row) * 9.4]
const field = Array.from({ length: 256 }, (_, index) => {
  const [x, y] = place(index % 16, Math.floor(index / 16))
  return `M${x.toFixed(1)} ${y.toFixed(1)}h0`
}).join('')
const flags = [[3, 9, 74], [4, 4, 52], [9, 6, 146], [11, 13, 58], [13, 4, 96]]
const highest = 2

function FraudDetection() {
  return (
    <>
      <path className="grain" d={field} />
      {flags.map(([column, row, height], order) => {
        const [x, y] = place(column, row)
        const top = y - height
        return (
          <g key={column}>
            {[1, 2, 3].slice(0, order === highest ? 3 : 2).map(ring => (
              <ellipse className={ring === 1 ? 'ink' : 'fine'} key={ring} cx={x} cy={y} rx={ring * 27} ry={ring * 12.4} />
            ))}
            <g className="riser" style={at(order, { '--base': y + 'px' })}>
              <path className={order === highest ? 'hot' : 'ink'} d={`M${x} ${y}V${top}`} />
            </g>
            <g className="flag" style={at(order, { '--rise': height + 'px' })}>
              {order === highest && <circle className="halo" cx={x} cy={top} r="18" style={{ transformOrigin: `${x}px ${top}px` }} />}
              <circle className={order === highest ? 'spot' : 'solid'} cx={x} cy={top} r={order === highest ? 8 : 6.5} />
            </g>
          </g>
        )
      })}
    </>
  )
}

// Seven sources sit around a circle. Fine lines join every source to the others.
const sources = 7
const spokes = 9
const onCircle = (source: number, spoke: number, radius: number) => {
  const angle = (source + (spoke - (spokes - 1) / 2) * .083) / sources * 2 * Math.PI + Math.PI
  return [400 + Math.cos(angle) * radius, 220 + Math.sin(angle) * radius].map(value => value.toFixed(1)).join(' ')
}
const chord = (from: number, start: number, to: number, end: number) =>
  `M${onCircle(from, start, 172)}Q400 220 ${onCircle(to, end, 172)}`
const chords = Array.from({ length: sources }, (_, from) =>
  Array.from({ length: spokes }, (_, spoke) => chord(from, spoke, (from + 2 + spoke % 3) % sources, spokes - 1 - spoke))).flat()
const arcs = Array.from({ length: sources }, (_, source) =>
  `M${onCircle(source, -.4, 186)}A186 186 0 0 1 ${onCircle(source, spokes - .6, 186)}`)

function AiAssistants() {
  return (
    <g className="web">
      {chords.map(line => <path className="fine" key={line} d={line} />)}
      {arcs.map(line => <path className="column" key={line} d={line} />)}
      {[2, 3, 5].map(source => <path className="hot trend" pathLength="1" key={source} d={chord(0, 4, source, 4)} />)}
      <circle className="spot" cx="228" cy="220" r="9" />
    </g>
  )
}

const loops = Array.from({ length: 9 }, (_, index) => {
  const inset = index * 14
  const [left, right, radius] = [112 + inset, 688 - inset, 168 - inset]
  const [top, bottom] = [220 - radius, 220 + radius]
  return `M${left + radius} ${top}H${right - radius}A${radius} ${radius} 0 0 1 ${right - radius} ${bottom}H${left + radius}A${radius} ${radius} 0 0 1 ${left + radius} ${top}Z`
})

function Automation() {
  return (
    <>
      {loops.map(line => <path className="ink" key={line} d={line} />)}
      {loops.map((line, index) => (
        <path className="event" key={line} d={line} pathLength="1000" strokeDasharray="15 235"
          style={at(index, { '--phase': (index * 97) % 250, '--pace': 5 + (index % 4) * .9 + 's' })} />
      ))}
      <path className="hot trend" pathLength="1" d="M362 222l26 26 54-58" />
    </>
  )
}

const drawings: Partial<Record<string, () => ReactNode>> = {
  aiops: Aiops,
  'data-streaming': DataStreaming,
  reporting: Reporting,
  'access-management': AccessManagement,
  'fraud-detection': FraudDetection,
  'ai-assistants': AiAssistants,
  automation: Automation,
  'ai-ml-infrastructure': Processing,
  'ai-portfolio-management': Planning,
  'ai-quality': Quality,
  'financial-intelligence': Pricing,
  'business-development': Development,
  'business-verification': Verification,
}

// Moving dashes repaint the drawing on every frame. Keep their place when a
// diagram leaves the screen, including the small versions on the homepage.
const playback = import.meta.env.SSR ? null! : new IntersectionObserver(entries => {
  for (const entry of entries) entry.target.toggleAttribute('data-playing', entry.isIntersecting)
})

function watchPlayback(svg: SVGSVGElement | null) {
  if (!svg?.querySelector('.event')) return
  playback.observe(svg)
  return () => playback.unobserve(svg)
}

/** A concept drawing, not a screenshot. The text beside it carries the meaning. */
export function ProjectArt({ slug }: { slug: string }) {
  const Drawing = drawings[slug]
  if (!Drawing) return null
  return (
    <svg ref={watchPlayback} className="art" viewBox="0 0 800 440" aria-hidden="true">
      <Drawing />
    </svg>
  )
}
