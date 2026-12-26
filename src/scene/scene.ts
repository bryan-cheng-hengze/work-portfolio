import type { Moment } from './gl'
import { Wave } from './wave'

/** Draws the opening. Throws when the browser can't run it. Compile it before use. */
export class Scene {
  /** How far the visitor has scrolled through the opening, from 0 to 1. */
  progress = 0
  /** Where the mouse is over the scene, from -1 to 1 on each axis. */
  pointer: { x: number, y: number } | null = null
  time = 0
  light = false
  /** Nobody can see it. The full drawing buffers take hundreds of megabytes, so a small picture takes its place. */
  resting = false

  private gl: WebGL2RenderingContext
  private canvas: HTMLCanvasElement | OffscreenCanvas
  private wave: Wave
  private size = [1, 1, 1]
  private quality = 1
  private lean = { x: 0, y: 0 }
  private travel = 0

  constructor(canvas: HTMLCanvasElement | OffscreenCanvas) {
    const gl = canvas.getContext('webgl2', {
      alpha: false, antialias: true, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: true,
    }) as WebGL2RenderingContext | null
    if (!gl) throw new Error('This browser has no hardware graphics.')
    this.gl = gl
    this.canvas = canvas
    this.wave = new Wave(gl)
  }

  /** Lets the browser build the programs in the background where it can. */
  async compile() {
    const { gl, wave: { programs } } = this
    const parallel = gl.getExtension('KHR_parallel_shader_compile')
    if (parallel) {
      const busy = () => programs.some(({ id }) => !gl.getProgramParameter(id, parallel.COMPLETION_STATUS_KHR))
      while (busy()) await new Promise(resolve => setTimeout(resolve, 10))
    }
    for (const program of programs) program.check()
  }

  resize(width: number, height: number, ratio: number) {
    this.size = [width, height, ratio]
    // Fine edges need more dots than a plain display has, and no display needs more than twice its size.
    const wanted = Math.min(2, Math.max(1.5, ratio)) * this.quality
    // A sharp display gets every dot it has, up to 4K.
    const most = Math.max(5.2e6, Math.min(8.3e6, width * height * ratio ** 2))
    const scale = this.resting ? 640 / Math.max(width, height) : Math.min(wanted, Math.sqrt(most * this.quality / (width * height)))
    this.canvas.width = Math.max(1, Math.round(width * scale))
    this.canvas.height = Math.max(1, Math.round(height * scale))
    this.draw()
  }

  /** Draws fewer dots. Returns false when there is nothing left to save. */
  simplify(step: number) {
    if (this.quality <= .41) return false
    this.quality = Math.max(.41, this.quality * step)
    this.resize(this.size[0], this.size[1], this.size[2])
    return true
  }

  /** Moves the scene on by some seconds and draws it. */
  advance(elapsed: number) {
    this.time += elapsed
    const ease = 1 - Math.exp(-elapsed * 2.6)
    this.lean.x += ((this.pointer?.x ?? 0) - this.lean.x) * ease
    this.lean.y += ((this.pointer?.y ?? 0) - this.lean.y) * ease
    // Smooth small input steps without letting the camera trail behind a swipe.
    this.travel += (this.progress - this.travel) * (1 - Math.exp(-elapsed * 30))
    this.wave.advance(elapsed, this.moment, this.pointer)
    this.draw()
  }

  /** Shows one moment at once. The default is just after the opening has settled. */
  seek(time = 4) {
    this.time = time
    this.travel = this.progress
  }

  /** The wave has risen, the camera has arrived, and the water is too low to lift the wave into the sky. */
  get settled() {
    const { time, pointer, progress, travel, lean, wave } = this
    return time > 3.4 && !pointer && Math.max(Math.abs(progress - travel), Math.abs(lean.x), Math.abs(lean.y)) < .01 && wave.stirred < .1
  }

  private get moment(): Moment {
    const { canvas: { width, height }, time, travel, lean, light } = this
    return { time, travel, lean, width, height, light }
  }

  draw() {
    const { gl, moment } = this
    gl.viewport(0, 0, moment.width, moment.height)
    gl.clear(gl.DEPTH_BUFFER_BIT)
    this.wave.draw(moment)
  }
}
