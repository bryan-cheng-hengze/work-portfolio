/** Cells along each side of the water. The transform below needs a power of two. */
const cells = 128
const area = cells * cells
const half = cells / 2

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
// It treats every column at once, which suits how the numbers lie in memory.
const reversed = Uint8Array.from({ length: cells }, (_, index) => {
  let result = 0
  for (let bit = 1; bit < cells; bit *= 2) result = result * 2 + (index & bit ? 1 : 0)
  return result
})
const turns = Array.from({ length: half }, (_, index) => [Math.cos(2 * Math.PI * index / cells), Math.sin(2 * Math.PI * index / cells)])

function columns(real: Float64Array, other: Float64Array, direction: number) {
  for (let row = 0; row < cells; row++) {
    const to = reversed[row]
    if (to <= row) continue
    for (let a = row * cells, b = to * cells, end = a + cells; a < end; a++, b++) {
      const [r, o] = [real[a], other[a]]
      real[a] = real[b]
      other[a] = other[b]
      real[b] = r
      other[b] = o
    }
  }
  for (let size = 1; size < cells; size *= 2) {
    for (let step = 0; step < size; step++) {
      const [cos, sine] = turns[step * half / size]
      const sin = sine * direction
      for (let row = step; row < cells; row += size * 2) {
        for (let a = row * cells, b = a + size * cells, end = a + cells; a < end; a++, b++) {
          const r = real[b] * cos - other[b] * sin
          const o = real[b] * sin + other[b] * cos
          real[b] = real[a] - r
          other[b] = other[a] - o
          real[a] += r
          other[a] += o
        }
      }
    }
  }
}

function transpose(values: Float64Array) {
  for (let row = 1; row < cells; row++) {
    for (let column = 0; column < row; column++) {
      const [a, b] = [row * cells + column, column * cells + row]
      const value = values[a]
      values[a] = values[b]
      values[b] = value
    }
  }
}

function transform(real: Float64Array, other: Float64Array, direction: number) {
  columns(real, other, direction)
  transpose(real)
  transpose(other)
  columns(real, other, direction)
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
  static readonly cells = cells
  /** For each cell: height, how far the water moved sideways, and the slope away from the camera. */
  readonly surface = new Float32Array(area * 4)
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
    const edge = (at: number) => Math.max(0, 1 - Math.min(at, cells - 1 - at) / 14) ** 2 * 9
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
    const [left, right] = [Math.max(0, Math.ceil((x - wideX) / cell)), Math.min(cells - 1, (x + wideX) / cell)]
    const [near, far] = [Math.max(0, Math.ceil((y - wideY) / cell)), Math.min(cells - 1, (y + wideY) / cell)]
    for (let row = near; row <= far; row++) {
      const down = row * cell - y
      for (let column = left; column <= right; column++) {
        const across = column * cell - x
        values[row * cells + column] += top * Math.exp(b * across * down - a * across * across - c * down * down)
      }
    }
  }

  /** Splits the surface into waves, moves each at its own pace, and adds them up again. */
  private spread(seconds: number) {
    const { height, flow, aside, slope, pace, fade, sideways } = this
    transform(height, flow, -1)
    for (let x = 0; x <= half; x++) {
      const across = (cells - x) % cells
      for (let y = 0; y < cells; y++) {
        const down = (cells - y) % cells
        // Each wave comes with its mirror image. Both are done together, once.
        if (x === across && down < y) continue
        const [a, b] = [x * cells + y, across * cells + down]
        const near = Math.min(y, down)
        const at = x * (half + 1) + near
        const swing = pace[at]
        const left = Math.exp(-fade[at] * seconds) / area
        const cos = Math.cos(swing * seconds) * left
        const sin = Math.sin(swing * seconds) * left

        // The height is stored in one half of the numbers and the flow in the other.
        const [hr, ho] = [(height[a] + height[b]) / 2, (flow[a] - flow[b]) / 2]
        const [pr, po] = [(flow[a] + flow[b]) / 2, (height[b] - height[a]) / 2]
        const [rise, fall] = [swing / gravity, swing ? gravity / swing : 0]
        const [HR, HO] = [cos * hr + rise * sin * pr, cos * ho + rise * sin * po]
        const [PR, PO] = swing ? [cos * pr - fall * sin * hr, cos * po - fall * sin * ho] : [0, 0]
        height[a] = HR - PO
        flow[a] = HO + PR
        height[b] = HR + PO
        flow[b] = PR - HO

        // Under a crest the water has come together from both sides.
        const pushed = sideways[at]
        const steep = near === half ? 0 : (y < half ? y : y - cells) * 2 * Math.PI / (cells * this.cell)
        const [AR, AO] = [-pushed * HO, pushed * HR]
        const [SR, SO] = [-steep * HO, steep * HR]
        aside[a] = AR - SO
        slope[a] = AO + SR
        aside[b] = AR + SO
        slope[b] = SR - AO
      }
    }
    transform(height, flow, 1)
    transform(aside, slope, 1)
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
    for (let at = 0; at < area; at++) {
      surface[at * 4] = height[at]
      surface[at * 4 + 1] = aside[at]
      surface[at * 4 + 2] = slope[at]
    }
  }
}
