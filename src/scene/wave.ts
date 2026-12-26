import {
  add, cameraShader, cameraValues, finishShader, lampValues, light, mix, numbered, Program, screenShader, settle, sight,
  smooth, type Lamp, type Moment, type Shot,
} from './gl'
import { Water } from './water'

/** Fins stand side by side, this far apart. Each is long enough to leave the picture. */
const gap = .21
const fins = 128
const steps = 190
/** The corner of the floor where the first fin starts. */
const corner = [-45 * gap, -8]
/** The water under the mouse is a square as wide as all fins. */
const width = fins * gap

const lamps = (key: number, side: number): Lamp[] => [
  { at: [-9, 8, 11], to: [0, 0, 1], size: [5, 12], watts: key, color: '#ffffff' },
  { at: [12, 6, 9], to: [1, 0, 1], size: [5, 9], watts: side, color: '#eef3ff' },
]
/** The colors run from the lowest fins to the highest. */
const day = {
  uRamp: ['#eef3fb', '#a9c6f6', '#1a5fe2', '#033aa6'].flatMap(hex => light(hex)), uStops: [0, .34, .6, 1],
  uAir: light('#f2f5fa', .62), uFloor: light('#e6ebf4'), uShine: .42, uPale: .7, uPower: 1.32,
  uNear: light('#fbfcfe'), uFar: light('#eaf0fb'), uVeil: light('#f3f7fd'),
  ...lampValues(lamps(3600, 1500)),
}
const night: typeof day = {
  uRamp: ['#111a2e', '#16305f', '#1456dc', '#4d92ff'].flatMap(hex => light(hex)), uStops: [0, .3, .68, 1],
  uAir: light('#2a3550', .5), uFloor: light('#0a0e16'), uShine: .5, uPale: .3, uPower: 1,
  uNear: light('#141a28'), uFar: light('#0b0e14'), uVeil: light('#0b0e14'),
  ...lampValues(lamps(1700, 1100)),
}

/** The shape of the wave. It sways around its best view, and small ripples run through it.
    The water that the mouse moves is added on top, as waves on real water add up. */
const waveShader = `
uniform float uTime, uRise;
uniform highp sampler2D uWater;
vec4 water(vec2 at) { return textureLod(uWater, (at - vec2(${corner})) / ${width.toFixed(2)} + ${(.5 / Water.cells).toFixed(8)}, 0.); }
float swell(vec2 at) {
  float big = sin(at.x * .36 + at.y * .2 + .1 + .3 * sin(uTime * .24)) * cos(at.y * .26 - .35 + .16 * sin(uTime * .17));
  float small = sin(at.x * .17 - at.y * .4 + .9 - .55 * sin(uTime * .19));
  float ripple = sin(at.x * .5 + at.y * .62 - uTime * .85) * sin(at.x * .21 - at.y * .16 + uTime * .3);
  return 1.35 + 1.15 * big + .45 * small + .12 * ripple - .05 * max(at.y - 5., 0.);
}
// It rises from the left at the start.
float risen(vec2 at) { return smoothstep(0., 1., uRise * 2.2 - (at.x + 10.) * .06); }
float level(vec2 at) { return swell(at) + water(at).x; }
// Near the floor a trough flattens out.
float wave(vec2 at) {
  float height = level(at);
  return mix(.24, .04 + .5 * (height + sqrt(height * height + .05)), risen(at));
}`

/** The same shape as in the shader, for finding what the mouse points at. */
function swell(x: number, y: number, time: number) {
  const { sin, cos } = Math
  const big = sin(x * .36 + y * .2 + .1 + .3 * sin(time * .24)) * cos(y * .26 - .35 + .16 * sin(time * .17))
  const small = sin(x * .17 - y * .4 + .9 - .55 * sin(time * .19))
  const ripple = sin(x * .5 + y * .62 - time * .85) * sin(x * .21 - y * .16 + time * .3)
  return 1.35 + 1.15 * big + .45 * small + .12 * ripple - .05 * Math.max(y - 5, 0)
}

const finVertex = cameraShader + waveShader + `
layout(location = 0) in float number;
out vec3 place;
out vec4 about; // slope, depth beneath the next fin, position across the top, height of the fin
flat out float face;
void main() {
  int row = int(number) / 6, part = int(number) % 6, kind = part / 2;
  float far = float(row) / ${steps}.;
  // More steps where the fins are close to the camera.
  vec2 at = vec2((float(gl_InstanceID) - 45.) * ${gap}, mix(-8., 15., far * mix(.75, 1., far)));
  vec4 moved = water(at) * risen(at);
  float height = wave(at), side = kind == 0 ? -1. : kind == 1 ? (part % 2 == 0 ? -1. : 1.) : 1.;
  float low = kind == 1 ? 0. : float(part % 2 == (kind == 0 ? 0 : 1));
  // The top moves along with the water, while the foot stands still.
  place = vec3(at.x + side * .062 + moved.y * (1. - low), at.y, mix(height, 0., low));
  float raw = level(at), slope = (swell(at + vec2(0., .05)) - swell(at)) / .05 * risen(at) + moved.z;
  slope *= .5 + .5 * raw / sqrt(raw * raw + .05);
  about = vec4(slope, wave(at + vec2(kind == 1 ? 0. : side * ${gap}, 0.)) - place.z, side, height);
  face = float(kind);
  gl_Position = seen(place);
}`

const lightShader = finishShader + `
uniform vec3 uRamp[4], uAir, uFloor, uNear, uFar, uVeil, uEye, uLampAt[2], uLampGlow[2];
uniform vec4 uStops, uLampRight[2], uLampUp[2];
uniform vec2 uShift;
uniform float uShine, uPale, uPower, uWide, uAway;
vec3 air() {
  vec2 at = gl_FragCoord.xy / uSize;
  return mix(screen(uFar), screen(uNear), smoothstep(.35, 1., at.y) * smoothstep(.1, .8, at.x));
}
vec3 given(int i, vec3 at, vec3 up, out vec3 to) {
  vec3 way = uLampAt[i] - at;
  float far = dot(way, way);
  to = way / sqrt(far);
  vec3 out_ = cross(uLampRight[i].xyz, uLampUp[i].xyz);
  return uLampGlow[i] * uLampRight[i].w * uLampUp[i].w * 4. * max(dot(up, to), 0.) * abs(dot(to, out_)) / (far * 3.1416);
}
/** Clears the picture behind the words, and lets the far end dissolve. */
vec3 veil(vec3 color, vec3 place) {
  vec2 at = gl_FragCoord.xy / uSize;
  float words = mix(
    smoothstep(.36, .72, at.y),
    max(smoothstep(.17, .8, at.x + (at.y - .55) * .5), smoothstep(.52, .8, at.y) * smoothstep(0., .34, at.x) * .8) * smoothstep(-.12, .3, at.y),
    uWide);
  words = mix(words, smoothstep(0., .36, at.x), uAway);
  // The fins fade before they end, so their ends don't draw steps against the sky.
  float far = smoothstep(26., 15., distance(place, uEye)) * (1. - smoothstep(11.5, 14.6, place.y));
  return mix(mix(air(), screen(uVeil), smoothstep(.75, .3, at.y)), color, words * far);
}`

const finFragment = lightShader + `
in vec3 place;
in vec4 about;
flat in float face;
out vec4 color;
void main() {
  float high = clamp((about.w - .3) / 2.45, 0., 1.);
  vec3 tone = mix(uRamp[0], uRamp[1], smoothstep(uStops.x, uStops.y, high));
  tone = mix(tone, uRamp[2], smoothstep(uStops.y, uStops.z, high));
  tone = mix(tone, uRamp[3], smoothstep(uStops.z, uStops.w, high));

  bool top = face > .5 && face < 1.5;
  float turn = top ? about.z * abs(about.z) * abs(about.z) * .7 : 0.;
  vec3 up = top ? normalize(vec3(turn, -about.x, 1.)) : vec3(face - 1., 0., 0.);
  float deep = max(about.y, 0.) / ${(gap - .124).toFixed(3)};
  // Between two fins the sky is a slot that narrows with depth.
  float sky = top ? 1. : .5 * (1. - deep / sqrt(1. + deep * deep));
  vec3 sum = uAir * sky, eye = normalize(uEye - place), to;
  float shine = 0.;
  for (int i = 0; i < 2; i++) {
    vec3 lamp = given(i, place, up, to);
    float reach = top ? 1. : smoothstep(1.35, .65, deep * abs(to.x) / to.z);
    sum += lamp * reach;
    shine += pow(max(dot(up, normalize(to + eye)), 0.), 14.) * reach * (i == 0 ? 1. : .6);
  }
  // Light also bounces from one fin to the next.
  if (!top) sum = sum * 1.15 + tone * (uAir + .5) * .35 / (1. + deep);
  // White light on blue would look purple, so the shine is the blue of the sky.
  vec3 gloss = mix(tone, vec3(.5, .84, 1.2), uPale) * uShine * shine * (top ? 1. : .25);
  color = vec4(screen(film((tone * sum + gloss) * uPower)), 1.);
  color.rgb = grain(veil(color.rgb, place));
}`

const floorVertex = cameraShader + `
layout(location = 0) in float number;
out vec3 place;
void main() {
  place = vec3(mod(number, 2.) < 1. ? -10. : 17.4, number < 2. ? -8. : 15., 0.);
  gl_Position = seen(place);
  // The fins stand on the floor. A little further back, it never shows through their feet.
  gl_Position.z += .001 * gl_Position.w;
}`
const floorFragment = lightShader + waveShader + `
in vec3 place;
out vec4 color;
void main() {
  float deep = wave(place.xy) / ${(gap - .124).toFixed(3)};
  vec3 sum = uAir * (.25 + 1. / (1. + deep)) + .12;
  color = vec4(grain(veil(screen(film(uFloor * sum * uPower)), place)), 1.);
}`
const airFragment = lightShader + `
out vec4 color;
void main() { color = vec4(grain(mix(air(), screen(uVeil), smoothstep(.75, .3, gl_FragCoord.y / uSize.y))), 1.); }`

/** Rows of thin fins whose tops together make a wave. */
export class Wave {
  programs: Program[]
  private water = new Water(width)
  private gl: WebGL2RenderingContext
  private rows: WebGLVertexArrayObject
  private count: number

  constructor(gl: WebGL2RenderingContext) {
    this.gl = gl
    this.programs = [
      new Program(gl, screenShader, airFragment), new Program(gl, floorVertex, floorFragment), new Program(gl, finVertex, finFragment),
    ]
    const faces: number[] = []
    for (let row = 0; row < steps; row++) {
      for (const side of [0, 2, 4]) {
        const [a, b] = [row * 6 + side, (row + 1) * 6 + side]
        faces.push(a, a + 1, b + 1, a, b + 1, b)
      }
    }
    this.count = faces.length
    this.rows = numbered(gl, (steps + 1) * 6)
    gl.bindVertexArray(this.rows)
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(faces), gl.STATIC_DRAW)
    gl.bindVertexArray(null)

    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA16F, Water.cells, Water.cells)
    this.pour()
  }

  /** How far the mouse has moved the water from its level, in meters. */
  get stirred() { return this.water.most }

  /** Hands the water to the shaders. */
  private pour() {
    const { gl, water: { surface } } = this
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, Water.cells, Water.cells, gl.RGBA, gl.FLOAT, surface)
  }

  /** Scrolling takes the camera low over the fins. */
  private shot({ width, height, travel, lean }: Moment): Shot {
    const wide = smooth((width / height - .85) / .3)
    const lower = smooth(travel)
    return {
      eye: [-5.6 + lean.x * .5 + lower * 2.2, -9.6 + lower * 3.6, 5.8 - lean.y * .3 - lower * 1.7],
      look: [mix(1.2, -1.3, wide) + lower * 1.6, .4 + lower * 2, mix(1.9, 1.4, wide) + lower * .4],
      lens: mix(2.5, 3.38, wide), center: [.5, mix(.27, .5, wide)],
    }
  }

  /** Where a line of sight first meets the wave. */
  private touched(moment: Moment, mouse: { x: number, y: number }) {
    const { from, way } = sight(this.shot(moment), moment, mouse)
    const above = (far: number) => {
      const [x, y, z] = add(from, way, far)
      return z - swell(x, y, moment.time)
    }
    // Further away than this, the wave dissolves into the background.
    let far = 2
    while (above(far) > 0) if ((far += .3) > 25) return
    for (let near = far - .3, step = 0; step < 8; step++) {
      const middle = (near + far) / 2
      if (above(middle) > 0) near = middle
      else far = middle
    }
    const [x, y] = add(from, way, far)
    return { x: x - corner[0], y: y - corner[1] }
  }

  /** Lets the mouse push through the wave for some seconds. */
  advance(seconds: number, moment: Moment, mouse: { x: number, y: number } | null) {
    const { water } = this
    const before = water.calm
    water.advance(seconds, mouse ? this.touched(moment, mouse) : undefined)
    if (!before || !water.calm) this.pour()
  }

  draw(moment: Moment) {
    const { gl, programs: [air, floor, fin] } = this
    const values = {
      ...cameraValues(this.shot(moment), moment), ...moment.light ? day : night,
      uTime: moment.time, uRise: settle((moment.time + .1) / 3.4), uAway: smooth(moment.travel * 1.5),
      uWide: smooth((moment.width / moment.height - .85) / .3),
    }
    gl.bindVertexArray(this.rows)
    gl.enable(gl.DEPTH_TEST)
    // From front to back, so the graphics chip can skip what the fins hide.
    fin.use(values)
    gl.drawElementsInstanced(gl.TRIANGLES, this.count, gl.UNSIGNED_SHORT, 0, fins)
    floor.use(values)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    air.use(values)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    gl.bindVertexArray(null)
  }
}
