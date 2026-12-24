/*
 * The signal field behind the introduction: rows of steady traffic, seen in
 * perspective, with an occasional unusual peak that is picked out in the accent
 * color. It extends the drawing used for the Enterprise AIOps Platform.
 */

interface Peak {
  x: number
  row: number
  size: number
}

interface Pointer {
  x: number
  y: number
  inside: boolean
}

// Six-digit hex colors, so the renderer can append an alpha channel.
interface Palette {
  ground: string
  line: string
  accent: string
}

// Where the ambient peaks appear, as shares of the width and of the rows. They
// leave the portrait clear, which stands in the middle of a stacked introduction.
const besideText = [[.575, .3], [.925, .35], [.5, .4], [.965, .45], [.61, .5]]
const belowText = [[.87, .4], [.12, .6], [.9, .55], [.1, .45]]
const cycle = 6.5
const firstPeak = 1.6

const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value))
const smooth = (value: number) => { const t = clamp(value); return t * t * (3 - 2 * t) }

function ambientPeak(time: number, width: number, rows: number, stacked: boolean): Peak {
  const since = time - firstPeak
  const turn = Math.max(0, Math.floor(since / cycle))
  const age = since - turn * cycle
  const spots = stacked ? belowText : besideText
  const [x, row] = spots[turn % spots.length]
  return {
    x: x * width,
    row: rows * row,
    size: smooth(age / 1.3) * (1 - smooth((age - 3.4) / 1.7)),
  }
}

export class SignalField {
  private context: CanvasRenderingContext2D
  private canvas: HTMLCanvasElement
  private width = 0
  private height = 0
  private horizon = 0
  private stacked = false
  private time = 0
  private last = 0
  private frame = 0
  private follow: Peak = { x: 0, row: 0, size: 0 }
  private palette: Palette = { ground: '', line: '', accent: '' }
  readonly pointer: Pointer = { x: 0, y: 0, inside: false }

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas
    this.context = canvas.getContext('2d')!
  }

  /** Pass where the text ends when the field sits below it instead of beside it. */
  resize(textEnd?: number) {
    const { clientWidth, clientHeight } = this.canvas
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    this.width = clientWidth
    this.height = clientHeight
    this.stacked = textEnd !== undefined
    this.horizon = textEnd === undefined ? clientHeight * .4 : textEnd + 40
    this.canvas.width = Math.round(clientWidth * ratio)
    this.canvas.height = Math.round(clientHeight * ratio)
    this.context.setTransform(ratio, 0, 0, ratio, 0, 0)
    if (!this.frame) this.draw()
  }

  recolor() {
    const styles = getComputedStyle(this.canvas)
    const read = (name: string) => styles.getPropertyValue(name).trim()
    this.palette = { ground: read('--deep'), line: read('--signal'), accent: read('--accent') }
    if (!this.frame) this.draw()
  }

  play() {
    if (this.frame) return
    this.last = performance.now()
    const tick = (now: number) => {
      this.frame = requestAnimationFrame(tick)
      // A background tab can return after minutes. Continue from where it was.
      const elapsed = Math.min((now - this.last) / 1000, .05)
      this.last = now
      this.time += elapsed
      this.trackPointer(elapsed)
      this.draw()
    }
    this.frame = requestAnimationFrame(tick)
  }

  pause() {
    cancelAnimationFrame(this.frame)
    this.frame = 0
    // A field that never played still needs a settled frame to show.
    if (!this.time) this.still()
  }

  /** One settled frame, with a flagged peak, for visitors who prefer less motion. */
  still() {
    this.time = firstPeak + 2
    this.pause()
    this.draw()
  }

  private rowCount() {
    return this.stacked ? 18 : 26
  }

  private rowY(row: number) {
    const depth = row / (this.rowCount() - 1)
    return this.horizon + (this.height * 1.05 - this.horizon) * depth ** 1.45
  }

  private trackPointer(elapsed: number) {
    const { pointer, follow } = this
    const active = pointer.inside && pointer.y > this.horizon - 60
    const ease = 1 - Math.exp(-elapsed * 7)
    if (active) {
      const depth = clamp((pointer.y - this.horizon) / (this.height * 1.05 - this.horizon))
      const row = clamp(depth ** (1 / 1.45) * (this.rowCount() - 1) + 3, 2, this.rowCount() - 4)
      // Start under the pointer instead of sliding in from the last position.
      if (follow.size < .02) Object.assign(follow, { x: pointer.x, row })
      follow.x += (pointer.x - follow.x) * ease
      follow.row += (row - follow.row) * ease
    }
    follow.size += ((active ? 1 : 0) - follow.size) * (1 - Math.exp(-elapsed * (active ? 4 : 2.5)))
  }

  /** Height of one row at x: slow, coherent traffic plus any unusual peaks. */
  private surface(x: number, row: number, peaks: Peak[]) {
    const { time, stacked } = this
    const scale = stacked ? .62 : 1
    const depth = row / (this.rowCount() - 1)
    const u = x / (.5 + depth * .85)
    let lift = (7 + 24 * depth) * smooth(time / 1.8) * (
      Math.sin(u * .0052 + time * .24 + row * .23) * .5
      + Math.sin(u * .0113 - time * .19 + row * .41) * .3
      + Math.sin(u * .0231 + time * .33 + row * .77) * .2
    )
    for (const peak of peaks) {
      const across = (x - peak.x) / (54 * scale * (.75 + depth * .8))
      const along = (row - peak.row) / 2.3
      lift += (105 + 105 * depth) * scale * peak.size * Math.exp(-(across * across) - along * along)
    }
    return this.rowY(row) - lift
  }

  private draw() {
    const { context, width, height, time, palette, stacked } = this
    if (!width || !palette.line) return
    const rows = this.rowCount()
    const ambient = ambientPeak(time, width, rows, stacked)
    ambient.size *= 1 - this.follow.size
    const peaks = [ambient, this.follow].filter(peak => peak.size > .01)
    const interval = Math.max(6, width / 200)

    context.clearRect(0, 0, width, height)
    context.lineJoin = 'round'

    for (let row = 0; row < rows; row++) {
      const depth = row / (rows - 1)

      const line = new Path2D()
      for (let x = 0; x <= width + interval; x += interval) {
        line.lineTo(x, this.surface(x, row, peaks))
      }

      // Each row hides the ones behind it.
      const body = new Path2D(line)
      body.lineTo(width + interval, height + 40)
      body.lineTo(0, height + 40)
      context.globalAlpha = 1
      context.fillStyle = palette.ground
      context.fill(body)

      context.globalAlpha = (.14 + depth * .4) * smooth(time * 1.6 - (1 - depth) * .9)
      context.strokeStyle = palette.line
      context.lineWidth = .9 + depth * .5
      context.stroke(line)

      for (const peak of peaks) {
        if (row !== Math.round(peak.row)) continue
        const reach = width * .2 + 80
        const heat = context.createLinearGradient(peak.x - reach, 0, peak.x + reach, 0)
        heat.addColorStop(0, palette.accent + '00')
        heat.addColorStop(.5, palette.accent)
        heat.addColorStop(1, palette.accent + '00')
        context.globalAlpha = smooth(peak.size * 1.3)
        context.strokeStyle = heat
        context.lineWidth = 2.2
        context.stroke(line)
      }
    }

    for (const peak of peaks) {
      const flagged = smooth((peak.size - .55) / .4)
      if (!flagged) continue
      const y = this.surface(peak.x, Math.round(peak.row), peaks)
      context.fillStyle = context.strokeStyle = palette.accent
      context.globalAlpha = flagged
      context.beginPath()
      context.arc(peak.x, y, 4, 0, Math.PI * 2)
      context.fill()
      context.globalAlpha = flagged * .75
      context.lineWidth = 1.5
      context.beginPath()
      context.arc(peak.x, y, 18 - 8 * flagged, 0, Math.PI * 2)
      context.stroke()
    }
    context.globalAlpha = 1
  }
}
