/** Cells along each side of the water. The transform below is written for 64. The paddle is more
    than a meter thick and the cells are .42 m wide, so they hold every wave that it raises. */
const cells = 64
const area = cells * cells
const half = cells / 2
/** Cells along each side of the picture that the shaders read. Every second one is filled in. */
const shown = cells * 2

/** Lengths are in meters and times in seconds, so this is gravity on Earth. */
const gravity = 9.81
const depth = 1.35
/** Thick water, so that short ripples fade before long waves do. */
const viscosity = .02
/** The share of its movement that the water loses each second. */
const friction = .3
/** The mouse pushes a broad paddle through the water. It stands across the way it goes, so it
    raises long, round crests: how thick and how wide it is, and how far it lifts the water. */
const thick = 1.15
const wide = 2.7
const lift = .95
/** It also draws the water up to this height while it rests, as the moon raises the tide. */
const tide = .2
/** How firmly the mouse pulls the paddle along, and the fastest it can go. */
const pull = 10
const fastest = 12

type Spot = { x: number, y: number }

// The fast Fourier transform turns a surface into the waves that make it up, and back.
const cosines = Float64Array.from({ length: cells }, (_, index) => Math.cos(2 * Math.PI * index / cells))
const sines = Float64Array.from({ length: cells }, (_, index) => Math.sin(2 * Math.PI * index / cells))
const spare = [new Float64Array(area), new Float64Array(area)]

/** Joins four numbers at a time that lie a quarter of the square apart, and writes them side by
    side. Numbers that earlier rounds have joined stay together. */
function join(fromR: Float64Array, fromO: Float64Array, toR: Float64Array, toO: Float64Array, joined: number) {
  const quarter = area / 4, run = joined * cells
  for (let start = 0; start < quarter; start += run) {
    const turn = start / cells
    const cos1 = cosines[turn], cos2 = cosines[turn * 2], cos3 = cosines[turn * 3]
    const sin1 = sines[turn], sin2 = sines[turn * 2], sin3 = sines[turn * 3]
    for (let a = start; a < start + run; a++) {
      const b = a + quarter, c = b + quarter, d = c + quarter
      const ra = fromR[a], rb = fromR[b], rc = fromR[c], rd = fromR[d]
      const oa = fromO[a], ob = fromO[b], oc = fromO[c], od = fromO[d]
      const r0 = ra + rc + rb + rd, o0 = oa + oc + ob + od
      const r1 = ra - rc + ob - od, o1 = oa - oc + rd - rb
      const r2 = ra + rc - rb - rd, o2 = oa + oc - ob - od
      const r3 = ra - rc - ob + od, o3 = oa - oc - rd + rb
      const e = a * 4 - (a & joined - 1) * 3, f = e + joined, g = f + joined, h = g + joined
      toR[e] = r0
      toO[e] = o0
      toR[f] = r1 * cos1 + o1 * sin1
      toO[f] = o1 * cos1 - r1 * sin1
      toR[g] = r2 * cos2 + o2 * sin2
      toO[g] = o2 * cos2 - r2 * sin2
      toR[h] = r3 * cos3 + o3 * sin3
      toO[h] = o3 * cos3 - r3 * sin3
    }
  }
}

/** The transform itself. To go back from waves to a surface, swap the two arguments. */
function transform(real: Float64Array, other: Float64Array) {
  const [r, o] = spare
  // Three rounds transform every column, as 4 x 4 x 4 is 64. They leave the waves in order,
  // so nothing has to be sorted (Stockham), but each column now lies down as a row.
  join(real, other, r, o, 1)
  join(r, o, real, other, 4)
  join(real, other, r, o, 16)
  // The same rounds again transform the rows and stand the square up.
  join(r, o, real, other, 1)
  join(real, other, r, o, 4)
  join(r, o, real, other, 16)
}

/** Halfway between the middle two of six cells in a row, on a smooth curve through all of them. */
const between = (a: number, b: number, c: number, d: number, e: number, f: number) =>
  ((c + d) * 150 - (b + e) * 25 + (a + f) * 3) / 256

/** Puts one of the values into the picture and fills in the cells between. The water is too smooth
    to hide anything there. The square repeats itself, so the masks lead from its end to its start. */
function fill(picture: Float32Array, values: Float64Array, channel: number) {
  const line = shown * 4, last = area - 1
  for (let row = 0; row < area; row += cells) {
    const a = row - cells * 2 & last, b = row - cells & last
    const d = row + cells & last, e = row + cells * 2 & last, f = row + cells * 3 & last
    for (let column = 0, to = row * 16 + channel; column < cells; column++, to += 8) {
      picture[to] = values[row + column]
      picture[to + line] = between(
        values[a + column], values[b + column], values[row + column], values[d + column], values[e + column], values[f + column],
      )
    }
  }
  // Every row now has every second cell. Along a row, each step needs only one new cell.
  for (let row = channel; row < picture.length; row += line) {
    let a = picture[row + line - 16], b = picture[row + line - 8], c = picture[row], d = picture[row + 8], e = picture[row + 16]
    for (let at = 0; at < line; at += 8) {
      const f = picture[row + (at + 24 & line - 1)]
      picture[row + at + 4] = between(a, b, c, d, e, f)
      a = b
      b = c
      c = d
      d = e
      e = f
    }
  }
}

/** A square of water that the mouse moves through.

    It follows the linear theory of water waves (Airy, 1845). The surface height h and the
    potential p of the flow beneath it change as

      dh/dt = k tanh(k depth) p     water that flows together has to rise
      dp/dt = -gravity h            gravity pulls the raised water back down

    for each wave with k radians per meter. So long waves outrun short ones, and the wake
    spreads as it does behind a boat. Each wave has an exact solution, which stays stable
    at any frame rate. */
export class Water {
  static readonly cells = shown
  /** For each cell: height, how far the water moved sideways, and the slope away from the camera. */
  readonly surface = new Float32Array(shown * shown * 4)
  /** Nothing moves, so there is nothing to calculate. */
  calm = true
  /** The most that any of it is above or below its level, or is about to be. */
  most = 0

  private cell: number
  private height = new Float64Array(area)
  private flow = new Float64Array(area)
  private aside = new Float64Array(area)
  private slope = new Float64Array(area)
  private shore = new Float64Array(area)
  /** For a quarter of the waves, as the others mirror them: how fast each swings, and how fast it fades. */
  private pace = new Float64Array((half + 1) ** 2)
  private fade = new Float64Array((half + 1) ** 2)
  private sideways = new Float64Array((half + 1) ** 2)
  /** What one frame does to these waves: how far they swing, and how much of them is left. */
  private cos = new Float64Array((half + 1) ** 2)
  private sin = new Float64Array((half + 1) ** 2)
  private body: Spot | undefined
  /** How much of the tide the mouse has raised, from 0 to 1. */
  private grip = 0
  private speed = { x: 0, y: 0 }
  /** The way the paddle goes, as twice its angle, because forth and back are the same to it.
      Shorter than 1 while it turns, when it is rounder. */
  private turn = { x: 0, y: 0 }

  constructor(size: number) {
    this.cell = size / cells
    const wave = 2 * Math.PI / size
    for (let x = 0; x <= half; x++) {
      for (let y = 0; y <= half; y++) {
        const k = Math.hypot(x, y) * wave
        const at = x * (half + 1) + y
        this.pace[at] = Math.sqrt(gravity * k * Math.tanh(k * depth))
        this.fade[at] = friction + 2 * viscosity * k * k
        this.sideways[at] = k && x < half ? x * wave / k / Math.tanh(k * depth) : 0
      }
    }
    // Waves run out at the edges instead of coming back from them.
    const edge = (at: number) => Math.max(0, 1 - Math.min(at * 2, shown - 1 - at * 2) / 14) ** 2 * 9
    for (let at = 0; at < area; at++) this.shore[at] = edge(at % cells) + edge(Math.floor(at / cells))
  }

  /** Moves the water on by some seconds. The mouse is over one spot of it, or elsewhere. */
  advance(seconds: number, mouse: Spot | undefined) {
    if (!mouse) {
      // What it raised falls back and ripples out.
      this.body = undefined
    } else if (!this.body) {
      // It comes in without a splash.
      this.body = { ...mouse }
      this.speed = { x: 0, y: 0 }
      this.turn = { x: 0, y: 0 }
      this.grip = 0
    } else {
      this.drag(seconds, this.body, mouse)
      this.attract(seconds, this.body)
    }
    if (this.calm) return
    this.spread(seconds)
    this.settle()
  }

  /** The body follows the mouse like a weight on a spring, so it has momentum too. */
  private drag(seconds: number, body: Spot, mouse: Spot) {
    const { speed } = this
    const from = { ...body }
    const slow = Math.exp(-pull * seconds)
    for (const axis of ['x', 'y'] as const) {
      const away = body[axis] - mouse[axis]
      const push = (speed[axis] + pull * away) * seconds
      body[axis] = mouse[axis] + (away + push) * slow
      speed[axis] = (speed[axis] - pull * push) * slow
    }
    const [x, y] = [body.x - from.x, body.y - from.y]
    const moved = Math.hypot(x, y)
    const limit = fastest * seconds
    if (moved > limit) {
      body.x = from.x + x * limit / moved
      body.y = from.y + y * limit / moved
      const pace = Math.max(1, Math.hypot(speed.x, speed.y) / fastest)
      speed.x /= pace
      speed.y /= pace
    }
    // Water rises where the paddle arrives and falls where it was, so the amount of water stays the same.
    this.add(this.height, from, -lift)
    const [across, down] = [body.x - from.x, body.y - from.y]
    const way = Math.hypot(across, down)
    if (way > 1e-6) {
      const ease = 1 - Math.exp(-way * .9)
      this.turn.x += ((across ** 2 - down ** 2) / way ** 2 - this.turn.x) * ease
      this.turn.y += (2 * across * down / way ** 2 - this.turn.y) * ease
    }
    this.add(this.height, body, lift)
  }

  private attract(seconds: number, body: Spot) {
    this.grip += (1 - this.grip) * (1 - Math.exp(-3.5 * seconds))
    this.calm = false
    this.add(this.flow, body, gravity * tide * this.grip * seconds)
  }

  /** Adds a smooth hill in the shape of the paddle to the height or the flow. */
  private add(values: Float64Array, { x, y }: Spot, amount: number) {
    // How far the hill spreads on each axis, and how much it leans from one to the other.
    const [middle, stretch] = [(wide ** 2 + thick ** 2) / 2, (wide ** 2 - thick ** 2) / 2]
    const [xx, yy, xy] = [middle - stretch * this.turn.x, middle + stretch * this.turn.x, -stretch * this.turn.y]
    const spread = xx * yy - xy * xy
    // A rounder paddle is lower, so it always holds the same amount of water.
    const top = amount * wide * thick / Math.sqrt(spread)
    const [a, b, c] = [yy / spread / 2, xy / spread, xx / spread / 2]
    const { cell } = this
    const [wideX, wideY] = [3.6 * Math.sqrt(xx), 3.6 * Math.sqrt(yy)]
    const [left, right] = [Math.max(0, Math.ceil((x - wideX) / cell)), Math.min(cells, (x + wideX) / cell)]
    const [near, far] = [Math.max(0, Math.ceil((y - wideY) / cell)), Math.min(cells, (y + wideY) / cell)]
    // The square ends within its first cell: a quarter of that cell lies at the far end.
    const share = (at: number) => at === 0 ? .75 : at === cells ? .25 : 1
    for (let row = near; row <= far; row++) {
      const down = row * cell - y
      for (let column = left; column <= right; column++) {
        const across = column * cell - x
        values[row % cells * cells + column % cells] += share(row) * share(column)
          * top * Math.exp(b * across * down - a * across * across - c * down * down)
      }
    }
  }

  /** Splits the surface into waves, moves each at its own pace, and adds them up again. */
  private spread(seconds: number) {
    const { height, flow, aside, slope, pace, fade, sideways, cos, sin } = this
    transform(height, flow)
    for (let x = 0; x <= half; x++) {
      for (let y = 0; y <= x; y++) {
        // A wave swings the same whichever way it goes, so each result serves two.
        const at = x * (half + 1) + y, twin = y * (half + 1) + x
        const left = Math.exp(-fade[at] * seconds) / area
        cos[at] = cos[twin] = Math.cos(pace[at] * seconds) * left
        sin[at] = sin[twin] = Math.sin(pace[at] * seconds) * left
      }
    }
    const wave = 2 * Math.PI / (cells * this.cell)
    for (let x = 0; x <= half; x++) {
      const across = (cells - x) % cells
      for (let y = 0; y < cells; y++) {
        const down = (cells - y) % cells
        // Each wave comes with its mirror image. Both are done together, once.
        if (x === across && down < y) continue
        const a = y * cells + x, b = down * cells + across
        const near = Math.min(y, down)
        const at = x * (half + 1) + near
        const swing = pace[at], c = cos[at], s = sin[at]

        // The height is stored in one half of the numbers and the flow in the other.
        const hr = (height[a] + height[b]) / 2, ho = (flow[a] - flow[b]) / 2
        const pr = (flow[a] + flow[b]) / 2, po = (height[b] - height[a]) / 2
        const rise = swing / gravity * s, fall = swing ? gravity / swing * s : 0, keep = swing ? c : 0
        const HR = c * hr + rise * pr, HO = c * ho + rise * po
        const PR = keep * pr - fall * hr, PO = keep * po - fall * ho
        height[a] = HR - PO
        flow[a] = HO + PR
        height[b] = HR + PO
        flow[b] = PR - HO

        // Under a crest the water has come together from both sides.
        const pushed = sideways[at]
        const steep = near === half ? 0 : (y < half ? y : y - cells) * wave
        const AR = -pushed * HO, AO = pushed * HR
        const SR = -steep * HO, SO = steep * HR
        aside[a] = AR - SO
        slope[a] = AO + SR
        aside[b] = AR + SO
        slope[b] = SR - AO
      }
    }
    transform(flow, height)
    transform(slope, aside)
    let most = 0
    for (let at = 0; at < area; at++) {
      const left = Math.max(0, 1 - this.shore[at] * seconds)
      height[at] *= left
      flow[at] *= left
      most = Math.max(most, Math.abs(height[at]), Math.abs(flow[at]) * .3)
    }
    this.most = most
    this.calm = most < .002
  }

  private settle() {
    const { surface, height, flow, aside, slope } = this
    if (this.calm) {
      for (const values of [surface, height, flow, aside, slope]) values.fill(0)
      return
    }
    fill(surface, height, 0)
    fill(surface, aside, 1)
    fill(surface, slope, 2)
  }
}
