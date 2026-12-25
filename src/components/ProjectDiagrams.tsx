import type { CSSProperties } from 'react'

// Repeated strokes share a path so a field of fine lines stays cheap to draw.
function strokes(count: number, stroke: (i: number) => string) {
  return Array.from({ length: count }, (_, i) => stroke(i)).join('')
}

function movement(rest: string, hover: string, order = 0) {
  return { '--rest': rest, '--hover': hover, '--order': order } as CSSProperties
}

const lanes = [-1, 0, 1]
const pins = strokes(7, i => `M${i * 10 - 30} -53v10M${i * 10 - 30} 43v10`)
const cores = strokes(4, i => `M-16.5 ${11 * i - 16.5}h33`)

export function Processing() {
  return lanes.map(lane => {
    const y = 220 + 126 * lane
    const wire = (offset: number) => {
      const start = 220 + 66 * lane + offset
      const end = y + offset
      return `M80 ${start}H176C254 ${start} 246 ${end} 324 ${end}H476C554 ${end} 546 ${start} 624 ${start}H720`
    }
    return (
      <g key={lane}>
        <path className="fine" d={strokes(7, i => wire(i * 9 - 27))} />
        <path className="hot trend" pathLength="1" d={wire(0)} />
        <circle className="solid" cx="80" cy={220 + 66 * lane} r="6" />
        <circle className="solid" cx="720" cy={220 + 66 * lane} r="6" />
        <g transform={`translate(400 ${y})`}>
          <g className="assembly" style={movement('scale(.4)', 'scale(1.1)', lane + 1)}>
            <path className="ink" d={pins} />
            <path className="ink" d={pins} transform="rotate(90)" />
            <rect className="sheet" x="-43" y="-43" width="86" height="86" rx="9" />
            <rect className="fine" x="-32" y="-32" width="64" height="64" rx="3" />
            <path className="grain" strokeDasharray="0 11" d={cores} />
            <path className="hot" d="M-17 6H-6V-6H6V6H17" />
          </g>
        </g>
      </g>
    )
  })
}

// Each handoff starts the next band of work.
const handoffs = [[98, 76], [244, 124], [312, 172], [454, 220], [504, 268], [592, 316], [702, 364]]
const schedule = [[0, 2], [1, 3], [1, 4], [2, 4], [3, 5], [3, 6], [5, 6]]

export function Planning() {
  return (
    <>
      <path className="fine" strokeDasharray="2 8" d={strokes(13, i => `M${100 + i * 50} 48v344`)} />
      {schedule.map(([start, end], i) => (
        <path className="ink assembly" key={i}
          style={movement('scaleX(.1)', `translateX(${i % 2 ? 14 : -14}px)`, i)}
          d={strokes(5, row => `M${handoffs[start][0]} ${handoffs[i][1] + row * 6 - 12}H${handoffs[end][0]}`)} />
      ))}
      <path className="hot trend" pathLength="1" d={'M98 76' + handoffs.slice(1).map(([x, y]) => `H${x}V${y}`).join('')} />
      {handoffs.map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(45)`}>
          <rect className="sheet" x="-12" y="-12" width="24" height="24" />
          <rect className="spot" x="-6" y="-6" width="12" height="12" />
        </g>
      ))}
    </>
  )
}

const traceRows = strokes(9, i => `M76 ${96 + i * 30}h648`)
const dots = strokes(9, i => `M${100 + i % 3 * 24} ${96 + i * 30}h580`)

export function Quality() {
  return (
    <>
      <path className="fine" d={traceRows} />
      <path className="column" d={dots} strokeDasharray="0 72" />
      <g className="assembly" style={movement('translate(60px, 20px)', 'translateX(-18px)')}>
        <g transform="translate(369 193) rotate(42)">
          <path className="sheet" d="M140 -12H285V12H140Z" />
          <rect className="sheet" x="170" y="-23" width="120" height="46" rx="16" />
          <path className="fine" d={strokes(7, i => `M${187 + i * 14} -22v44`)} />
        </g>
        <circle className="sheet" cx="369" cy="193" r="149" />
        <circle className="ink" cx="369" cy="193" r="140" />
        <circle className="fine" cx="369" cy="193" r="124" strokeDasharray="1 9" />
        <path className="fine" d="M292 113h154M267 153h204M267 233h204M292 273h154" />
        <path className="column" strokeDasharray="0 60" d="M309 113h121M279 153h181M279 233h181M309 273h121" />
        <path className="hot trend" pathLength="1" d="M254 193H321L343 171L369 215L395 171L417 193H484" />
        <circle className="spot" cx="369" cy="215" r="9" />
        <circle className="ink" cx="369" cy="215" r="22" />
      </g>
    </>
  )
}

// Two illustrative price curves, with the difference marked between them.
const prices = Array.from({ length: 65 }, (_, i) => {
  const base = 335 - 3.4 * i - 30 * Math.sin(i / 4.6)
  const gap = 9 + 69 * Math.sin(i / 10) ** 2
  return { x: 80 + 10 * i, top: Math.round(base - gap), bottom: Math.round(base + gap) }
})
const upper = 'M' + prices.map(point => point.x + ' ' + point.top).join(' ')
const lower = 'M' + prices.map(point => point.x + ' ' + point.bottom).join(' ')
const hatching = prices.map(({ x, top, bottom }) => `M${x} ${top}V${bottom}`).join('')
const marker = prices[47]

export function Pricing() {
  return (
    <>
      <path className="fine" d={strokes(7, i => `M80 ${76 + 48 * i}h640`)} strokeDasharray="1 9" />
      <path className="fine" d={hatching} />
      <path className="ink" d={lower} />
      <path className="hot trend" pathLength="1" d={upper} />
      <g className="assembly" style={movement('scaleY(.15)', 'scale(1.08)')}>
        <path className="hot" d={`M${marker.x} ${marker.top}V${marker.bottom}`} />
        {[marker.top, marker.bottom].map(y => (
          <g key={y}>
            <circle className="sheet" cx={marker.x} cy={y} r="15" />
            <circle className="spot" cx={marker.x} cy={y} r="7" />
          </g>
        ))}
      </g>
    </>
  )
}

const rings = Array.from({ length: 10 }, (_, i) => ({
  y: 97 + 25 * i,
  radius: Math.round(38 + 239 * (1 - i / 10) ** 2),
}))

export function Development() {
  return (
    <>
      {rings.map(({ radius, y }, i) => (
        <g className="assembly" key={y} style={movement(`translateY(${(4 - i) * 16}px)`, `translateY(${(i - 4) * 3}px)`, i)}>
          <ellipse className="ink" cx="400" cy={y} rx={radius} ry={radius * .2} />
          <ellipse className="fine" cx="400" cy={y + 6} rx={radius} ry={radius * .2} />
        </g>
      ))}
      <path className="hot trend" pathLength="1" d="M602 87C604 171 400 185 400 321V372" />
      <circle className="spot" cx="602" cy="87" r="9" />
      <ellipse className="fine" cx="400" cy="373" rx="96" ry="21" />
      <ellipse className="ink" cx="400" cy="373" rx="56" ry="12" />
      <circle className="spot" cx="400" cy="372" r="9" />
    </>
  )
}

const seal = 'M' + Array.from({ length: 80 }, (_, i) => {
  const angle = i * Math.PI / 40
  const radius = i % 2 ? 81 : 91
  return Math.round(radius * Math.cos(angle)) + ' ' + Math.round(radius * Math.sin(angle))
}).join(' ') + 'Z'

export function Verification() {
  return (
    <>
      {[-1, 1, 0].map(side => (
        <g key={side} transform={`rotate(${side * 18} 400 404)`}>
          <g className="assembly" style={movement(`translateX(${side * -60}px)`, `translateX(${side * 18}px)`)}>
            <rect className="sheet" x="266" y="62" width="268" height="305" rx="10" />
            <rect className="fine" x="280" y="76" width="240" height="277" rx="3" />
            <circle className="ink" cx="329" cy="131" r="28" />
            <path className="ink" d="M309 150v-23l20-15 20 15v23M322 158v-20h14v20" />
            <path className="column" d="M385 121h105M385 141h70" />
            <path className="fine" d={strokes(9, i => `M302 ${189 + 16 * i}h${i % 3 === 2 ? 117 : 194}`)} />
          </g>
        </g>
      ))}
      <g transform="translate(516 297)">
        <path className="sheet" d={seal} />
        <circle className="ink" r="71" />
        <circle className="fine" r="61" strokeDasharray="2 6" />
        <path className="hot trend" pathLength="1" d="M-34 0L-11 22L35 -24" />
      </g>
    </>
  )
}
