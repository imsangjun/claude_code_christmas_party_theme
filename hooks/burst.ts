import {
  cos,
  dot,
  exp,
  fract,
  length,
  mix,
  mod,
  picture,
  pointer,
  pointerCount,
  px,
  quot,
  scene,
  shader,
  shapes,
  sin,
  size,
  smoothstep,
  vec2,
  vec3,
  vec4,
} from 'claude-code/shader'

// A press on the bare backdrop throws a puff of snowflakes out from the pointer.
// They slow down, drift downward and melt away within about a second.
// Each flake is one point sprite, so the cost stays tiny whatever the window size.

const FLAKES = 28

const clear = picture(() => vec4(0, 0, 0, 0))

const flakes = shapes(
  { count: 1, instances: FLAKES * 4, draw: 'points', cover: 1, blend: 'over' },
  (_vertex, instance) => {
    const which = quot(instance, FLAKES)
    const i = mod(instance, FLAKES)
    if (which >= pointerCount) {
      return { hide: true }
    }
    const q = pointer(which)
    if (q.down < 0.5 || q.over > 0.5) {
      return { hide: true }
    }
    const t = q.age
    const fade = (1 - smoothstep(0.55, 1.0, t)) * (1 - smoothstep(0.45, 0.95, q.gone))
    const h1 = fract(sin(i * 12.9898 + 4.1) * 43758.547)
    const h2 = fract(sin(i * 78.233 + 1.7) * 24634.635)
    const angle = i * 2.39996 + h1 * 0.7
    const speed = 150 + 250 * h2
    const dist = (speed * (1 - exp(-3.2 * t))) / 3.2
    const center = q.at + vec2(cos(angle), sin(angle)) * dist + vec2(0, -70 * t * t)
    const clip = vec2((center / size) * 2 - 1)
    const radius = 1.6 + 2.8 * h1
    return { at: vec4(clip.x, clip.y, 0, 1), size: (radius * 2) / px, a: vec4(fade, 0, 0, 0) }
  },
  spot => {
    const d = length(spot.coord - 0.5) * 2
    const alpha = (1 - smoothstep(0.35, 1, d)) * spot.a.x * 0.95
    // White on the night sky; icy blue where the scene is bright (daytime snow).
    const lum = dot(scene.sample(spot.uv).rgb, vec3(0.3, 0.59, 0.11))
    const tint = mix(vec3(1, 1, 1), vec3(0.42, 0.58, 0.8), smoothstep(0.7, 0.92, lum))
    return vec4(tint * alpha, alpha)
  },
)

export default shader({ fps: 60, passes: [clear, flakes] })
