import {
  abs, clamp, composer, cos, exp, floor, fract, length, max, min, mod, picture, pointer, scene,
  pointerCount, px, quot, shader, shapes, sin, size, smoothstep, vec2, vec3, vec4,
} from 'claude-code/shader'

// Small point sprites: golden stars, green wreaths and golden ornament bells.
// Only the existing pointer lifetime drives motion; no CPU timers or fetches.
const COUNT = 20
// Composer is normalized (left, bottom, right, top). Only x and z are needed.
// Its center can reveal a one-sided obstruction, but not two equal-width panels.
const reframedScene = picture(p => {
  const valid = composer.z - composer.x > 0.02
  let center = 0.5
  let fit = 1
  if (valid) {
    center = clamp((composer.x + composer.z) * 0.5, 0.2, 0.8)
    fit = clamp(1 - 2 * abs(center - 0.5), 0.4, 1)
  }
  // Keep the full vertical image and retain the width of both decorated sides.
  // Compress the quiet middle wall, rather than shrinking the entire room.
  const edge = 0.24
  const targetEdge = min(edge, fit * 0.4)
  const localX = p.uv.x - (center - fit * 0.5)
  let sourceX = 0.5
  if (localX < targetEdge) {
    sourceX = localX * edge / targetEdge
  } else if (localX > fit - targetEdge) {
    sourceX = 1 - (fit - localX) * edge / targetEdge
  } else {
    sourceX = edge + (localX - targetEdge) * (1 - 2 * edge) / (fit - 2 * targetEdge)
  }
  const sourceUV = vec2(sourceX, p.uv.y)
  const outside = localX < 0 || localX > fit
  if (outside) return vec4(0.235, 0.188, 0.157, 1)
  return scene.sample(vec2(clamp(sourceUV.x, 0, 1), clamp(sourceUV.y, 0, 1)))
})
const decorations = shapes(
  { count: 1, instances: COUNT * 4, draw: 'points', cover: 1, blend: 'over' },
  (_vertex, instance) => {
    const which = quot(instance, COUNT)
    const i = mod(instance, COUNT)
    if (which >= pointerCount) return { hide: true }
    const q = pointer(which)
    if (q.down < 0.5 || q.over > 0.5) return { hide: true }
    const t = q.age
    const fade = (1 - smoothstep(0.85, 1.65, t)) * (1 - smoothstep(0.5, 1.15, q.gone))
    const h = fract(sin(i * 12.9898 + 4.1) * 43758.547)
    const angle = i * 2.39996 + h * 0.7
    const dist = ((105 + 155 * h) * (1 - exp(-2.4 * t))) / 2.4
    const center = q.at + vec2(cos(angle), sin(angle)) * dist + vec2(0, -35 * t * t)
    const clip = vec2((center / size) * 2 - 1)
    return {
      at: vec4(clip.x, clip.y, 0, 1), size: (18 + 12 * h) / px,
      a: vec4(fade, mod(i, 4), (h - 0.5) * 0.4 + t * (h - 0.5), h),
    }
  },
  spot => {
    const centered = vec2(spot.coord - 0.5)
    const turn = spot.a.z
    const rotated = vec2(centered.x * cos(turn) - centered.y * sin(turn), centered.x * sin(turn) + centered.y * cos(turn))
    const p = vec2(floor(rotated * 16 + 0.5) / 16)
    const x = abs(p.x)
    const y = abs(p.y)
    let alpha = 0
    let tint = vec3(1, 0.78, 0.25)
    if (spot.a.y < 0.5) {
      if ((x < 0.095 && y < 0.41) || (y < 0.095 && x < 0.41) || x + y < 0.31) alpha = 1
      if (x < 0.07 && y < 0.22) tint = vec3(1, 0.95, 0.64)
    } else if (spot.a.y < 1.5) {
      const r = length(p)
      tint = vec3(0.27, 0.56, 0.29)
      if (r > 0.22 && r < 0.42) alpha = 1
      if (p.y > 0.2 && y < 0.4 && x < 0.19) { alpha = 1; tint = vec3(0.85, 0.24, 0.2) }
      if (p.y < -0.23 && x < 0.08) { alpha = 1; tint = vec3(1, 0.8, 0.3) }
    } else if (spot.a.y < 2.5) {
      if ((x < 0.23 && p.y > -0.2 && p.y < 0.22) || (x < 0.35 && p.y > 0.16 && p.y < 0.29) || (x < 0.08 && p.y > 0.26 && p.y < 0.38)) alpha = 1
      if (p.x < -0.04 && x < 0.16) tint = vec3(1, 0.94, 0.59)
      if (p.y < -0.18 && p.y > -0.35 && x < 0.3) { alpha = 1; tint = vec3(0.87, 0.22, 0.18) }
    } else {
      tint = vec3(0.78, 0.2, 0.19)
      if (spot.a.w > 0.5) tint = vec3(0.23, 0.52, 0.29)
      if (x < 0.32 && p.y > -0.2 && p.y < 0.35) alpha = 1
      if (x < 0.36 && p.y > -0.24 && p.y < -0.12) alpha = 1
      if ((x < 0.055 && p.y > -0.24 && p.y < 0.35) || (y < 0.055 && x < 0.32)) tint = vec3(1, 0.81, 0.29)
      if (p.y < -0.24 && p.y > -0.37 && x < 0.25) { alpha = 1; tint = vec3(1, 0.88, 0.44) }
    }
    const opacity = alpha * spot.a.x
    return vec4(tint * opacity, opacity)
  },
)
export default shader({ fps: 60, passes: [reframedScene, decorations] })
