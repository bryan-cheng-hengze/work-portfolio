import { Scene } from './scene'

/** What the page tells the scene. Later messages hold only what changed. */
export interface View {
  width: number
  height: number
  ratio: number
  light: boolean
  /** The scene is on screen. */
  visible: boolean
  /** The page covers all of it but the sky, where nothing moves. */
  still: boolean
  /** Nobody can see it for now: it is far off screen, or in a hidden tab. */
  resting: boolean
  /** The visitor has seen the opening, or arrived further down the page. */
  opened: boolean
  progress: number
  /** Where the mouse or a finger is over the scene, if it is. */
  pointer: { x: number, y: number } | null
}
export type SceneMessage = Partial<View> & { canvas?: OffscreenCanvas }
export type SceneReply = 'ready' | 'failed'

const reply = (message: SceneReply) => self.postMessage(message)

const view: View = {
  width: 1, height: 1, ratio: 1, light: false, visible: true, still: false, resting: false, opened: false,
  progress: 0, pointer: null,
}
let scene: Scene | undefined
let frame = 0
let last = 0

// Frame times decide the resolution. A slow device has fast frames between its
// slow ones, and a fast device has hiccups. So it takes four slow stretches of
// .4 seconds in a row, and the fastest one counts.
let paces: number[] = []
let count = 0
// The first stretch is longer, because the page is still loading. It never counts.
let spent = -.8
let wait = 5
let before = 0
function measure(elapsed: number) {
  count++
  spent += elapsed
  if (spent < .4) return
  paces = [spent / count, ...paces.slice(0, 3)]
  count = spent = 0
  if (--wait > 0) return
  const [pace, usual] = [...paces].sort((a, b) => a - b)
  if (pace < .021 || (before && pace > before * .9)) return
  // A display can be slow for another reason, such as a power-saving mode. It
  // loses one small step. Only when that has helped, take all that is needed.
  const step = before ? Math.min(.8, Math.sqrt(.015 / pace)) : .8
  // One lucky stretch must not hide the help from this step.
  before = scene!.simplify(step) ? usual : Infinity
  wait = 2
}

function tick(now: number) {
  frame = requestAnimationFrame(tick)
  const elapsed = (now - last) / 1000
  // Sixty frames each second are enough, also on faster displays.
  if (elapsed < .01) return
  last = now
  // A background tab can return after minutes. Continue from where it was.
  scene!.advance(Math.min(elapsed, .05))
  measure(elapsed)
  if (view.still && scene!.settled) stop()
}

function stop() {
  cancelAnimationFrame(frame)
  frame = 0
}

function show() {
  if (!scene) return
  scene.light = view.light
  scene.progress = view.progress
  scene.pointer = view.pointer
  if (scene.resting !== view.resting) {
    scene.resting = view.resting
    scene.resize(view.width, view.height, view.ratio)
  }
  const seen = view.visible && !view.resting
  if (seen && !frame) {
    last = performance.now()
    frame = requestAnimationFrame(tick)
  } else if (!seen) stop()
}

async function start(canvas: OffscreenCanvas) {
  canvas.addEventListener('webglcontextlost', () => {
    cancelAnimationFrame(frame)
    reply('failed')
  })
  try {
    const built = new Scene(canvas)
    await built.compile()
    built.light = view.light
    built.progress = view.progress
    built.resting = view.resting
    if (view.opened) built.seek()
    built.resize(view.width, view.height, view.ratio)
    scene = built
    show()
    reply('ready')
  } catch (error) {
    console.debug(error)
    reply('failed')
  }
}

self.onmessage = ({ data: { canvas, ...change } }: MessageEvent<SceneMessage>) => {
  Object.assign(view, change)
  if (canvas) return void start(canvas)
  if (change.width) scene?.resize(view.width, view.height, view.ratio)
  show()
  if (change.light !== undefined) scene?.draw()
}
