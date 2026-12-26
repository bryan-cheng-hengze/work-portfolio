export type Vector = [number, number, number]
type Value = number | readonly number[] | Float32Array

/** Turns a color from CSS into the amounts of light a renderer calculates with. */
export function light(hex: string, power = 1): Vector {
  const value = parseInt(hex.slice(1), 16)
  return [value >> 16, value >> 8 & 255, value & 255].map(part => {
    const share = part / 255
    return power * (share <= .04045 ? share / 12.92 : ((share + .055) / 1.055) ** 2.4)
  }) as Vector
}

const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value))
export const mix = (from: number, to: number, share: number) => from + (to - from) * share
export const smooth = (value: number) => clamp(value) ** 2 * (3 - 2 * clamp(value))
export const settle = (value: number) => 1 - (1 - clamp(value)) ** 4

export const add = (a: Vector, b: Vector, share = 1): Vector => [a[0] + b[0] * share, a[1] + b[1] * share, a[2] + b[2] * share]
const cross = (a: Vector, b: Vector): Vector => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
function unit(a: Vector): Vector {
  const length = Math.hypot(...a)
  return [a[0] / length, a[1] / length, a[2] / length]
}

/** The axes of something at one point that faces another: right, up and forward. */
export function facing(from: Vector, to: Vector): [Vector, Vector, Vector] {
  const forward = unit(add(to, from, -1))
  const right = unit(cross(forward, [0, 0, 1]))
  return [right, cross(right, forward), forward]
}

/** Rectangular studio lamps, each placed by what it points at. */
export interface Lamp { at: Vector, to: Vector, size: [number, number], watts: number, color: string }

export function lampValues(lamps: Lamp[]) {
  const rows = lamps.map(({ at, to, size: [width, height], watts, color }) => {
    const [right, up] = facing(at, to)
    return { at, right, up, width, height, glow: light(color, watts / (width * height * Math.PI)) }
  })
  return {
    uLampAt: rows.flatMap(row => row.at),
    uLampRight: rows.flatMap(row => [...row.right, row.width / 2]),
    uLampUp: rows.flatMap(row => [...row.up, row.height / 2]),
    uLampGlow: rows.flatMap(row => row.glow),
  }
}

export class Program {
  readonly id: WebGLProgram
  private places = new Map<string, [WebGLUniformLocation, number]>()
  private gl: WebGL2RenderingContext

  constructor(gl: WebGL2RenderingContext, vertex: string, fragment: string) {
    this.gl = gl
    this.id = gl.createProgram()
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!
      gl.shaderSource(shader, '#version 300 es\nprecision highp float;\n' + source)
      gl.compileShader(shader)
      gl.attachShader(this.id, shader)
      gl.deleteShader(shader)
    }
    gl.linkProgram(this.id)
  }

  /** Waits for the compiler, so call it after every program has been started. */
  check() {
    const { gl, id } = this
    if (!gl.getProgramParameter(id, gl.LINK_STATUS)) {
      const logs = gl.getAttachedShaders(id)?.map(shader => gl.getShaderInfoLog(shader))
      throw new Error('The scene could not be built. ' + [gl.getProgramInfoLog(id), ...logs ?? []].join(' '))
    }
    for (let index = 0; index < gl.getProgramParameter(id, gl.ACTIVE_UNIFORMS); index++) {
      const { name, type } = gl.getActiveUniform(id, index)!
      this.places.set(name.replace('[0]', ''), [gl.getUniformLocation(id, name)!, type])
    }
  }

  use(values: Record<string, Value>) {
    const { gl } = this
    gl.useProgram(this.id)
    for (const [name, value] of Object.entries(values)) {
      const place = this.places.get(name)
      if (!place) continue
      const [at, type] = place
      const list = typeof value === 'number' ? [value] : value
      if (type === gl.FLOAT) gl.uniform1fv(at, list)
      else if (type === gl.FLOAT_VEC2) gl.uniform2fv(at, list)
      else if (type === gl.FLOAT_VEC3) gl.uniform3fv(at, list)
      else if (type === gl.FLOAT_VEC4) gl.uniform4fv(at, list)
      else gl.uniformMatrix3fv(at, false, list)
    }
  }
}

/** One frame of an opening: when it is, and how the visitor is looking at it. */
export interface Moment {
  time: number
  /** How far the page has scrolled over the opening, from 0 to 1. */
  travel: number
  lean: { x: number, y: number }
  width: number
  height: number
  light: boolean
}

/** Where a camera stands, and where on the screen its subject appears. */
export interface Shot { eye: Vector, look: Vector, lens: number, center: [number, number] }

export function cameraValues({ eye, look, lens, center }: Shot, { width, height }: Moment) {
  return {
    uEye: eye, uView: facing(eye, look).flat(), uLens: [lens * height / width, lens],
    uShift: [center[0] * 2 - 1, 1 - center[1] * 2], uSize: [width, height],
  }
}

/** The line of sight through a point of the picture, which runs from -1 to 1 on each axis. */
export function sight({ eye, look, lens, center }: Shot, { width, height }: Moment, { x, y }: { x: number, y: number }) {
  const [right, up, forward] = facing(eye, look)
  const across = add(forward, right, (x - center[0] * 2 + 1) * width / height / lens)
  return { from: eye, way: unit(add(across, up, (center[1] * 2 - 1 - y) / lens)) }
}

export const cameraShader = `
uniform vec3 uEye;
uniform mat3 uView;
uniform vec2 uLens, uShift;
vec4 seen(vec3 place) {
  vec3 at = (place - uEye) * uView;
  return vec4(at.xy * uLens + uShift * at.z, (at.z * 60.2 - 24.) / 59.8, at.z);
}`

/** Numbers the corners of shapes that a shader works out by itself. */
export function numbered(gl: WebGL2RenderingContext, count: number) {
  const array = gl.createVertexArray()
  gl.bindVertexArray(array)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, Float32Array.from({ length: count }, (_, index) => index), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 1, gl.FLOAT, false, 0, 0)
  gl.bindVertexArray(null)
  return array
}

/** Fills the picture from far behind everything else. */
export const screenShader = `
layout(location = 0) in float number;
void main() { gl_Position = vec4(number == 1. ? 3. : -1., number == 2. ? 3. : -1., .999, 1.); }`

/** Bright light fades to white instead of being cut off. The fine grain keeps soft gradients smooth. */
export const finishShader = `
uniform vec2 uSize;
vec3 film(vec3 color) { return 1. - exp(-color); }
vec3 screen(vec3 color) { return mix(color * 12.92, 1.055 * pow(max(color, 1e-6), vec3(1. / 2.4)) - .055, step(.0031308, color)); }
vec3 grain(vec3 color) {
  return color + (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) - .5) / 255.;
}`
