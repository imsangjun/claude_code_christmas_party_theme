import type { Register, ThemeColor, ThemeMessageRule, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// ---------- Colors: frosty night (dark) and snowy morning (light) ----------

const { theme, problems } = makeColors({
  label: 'Claude Christmas Party high-resolution',
  roles: {
    accent: '#b8323f', // cranberry red
    danger: '#e2572c', // vermilion, still reads as danger
    success: '#2f8a50', // pine green
    warning: '#d4a21a', // ornament gold
    pro: '#4f74c8', // icy blue
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#ead6b2',
        'surface-1': '#f3e3c7',
        'surface-2': '#fff2dc',
        'text-primary': '#252e29',
        'text-secondary': '#475348',
        'text-muted': '#5e685b',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#31281f',
        'surface-1': '#3a3025',
        'surface-2': '#43382c',
        'surface-3': '#4b3f32',
        'text-primary': '#eef3fa',
        'text-secondary': '#c3cfe0',
        'text-muted': '#c6b9a4',
      },
    },
  },
})

import { SCENE } from './scene'

// ---------- Message style ----------

const GIFT_BOX = 'M4 24H124V28H128V124H124V128H4V124H0V28H4Z'
const GIFT_LID = 'M4 24H124V28H128V34H0V28H4Z'
const GIFT_BADGE = 'M25 15H57V29H25Z'
const GIFT_RIBBON = 'M0 31H128V36H0ZM38 14H44V42H38Z'
const GIFT_BOW = 'M35 14H30V11H23V9H17V11H11V13H7V16H4V20H7V24H11V28H14V32H20V29H25V27H30V23H35ZM47 14H52V11H59V10H65V12H70V14H74V17H77V23H74V26H70V30H65V34H59V31H55V27H51V24H47ZM34 22H40V27H38V31H36V37H33V41H28V37H24V34H27V30H30V26H34ZM44 22H50V26H53V30H56V34H59V37H55V41H50V37H47V31H45V27H44ZM36 10H45V12H49V16H51V21H48V25H44V27H37V24H33V20H32V15H35V12H36Z'
const GIFT_FACE = 'M33 15H29V13H22V11H18V13H12V15H8V17H6V19H9V23H13V27H16V29H19V27H24V25H28V21H33ZM49 16H53V13H59V12H64V14H69V16H73V18H75V22H72V25H68V29H64V31H60V29H57V25H53V22H49ZM35 25H38V27H36V31H34V36H31V38H29V35H27V34H29V31H32V27H35ZM46 25H49V27H51V31H54V34H56V35H53V38H51V35H49V31H47V27H46ZM37 13H44V15H47V18H48V20H45V23H42V24H38V22H36V19H35V16H37Z'
const GIFT_FOLDS = 'M8 18H15V20H22V21H29V23H24V25H19V28H16V26H19V23H14V22H10ZM49 18H55V19H60V22H65V25H62V24H58V22H53V21H49ZM34 28H36V31H34V34H31V36H29V34H32V31H34ZM48 28H50V31H52V34H54V36H52V34H50V31H48ZM37 22H44V24H40V25H37ZM32 15H35V20H37V22H35V21H33V19H32Z'
const GIFT_HIGHLIGHTS = 'M9 16H15V14H21V12H24V14H20V16H14V18H9ZM15 24H18V26H17V28H15ZM56 14H62V13H66V15H70V17H73V19H70V18H66V16H60V15H56ZM62 28H65V30H62ZM37 14H42V16H39V19H37ZM31 30H33V33H31ZM49 30H51V33H49Z'
const GIFT_SHINE = 'M4 25H124V27H4Z'

function bubble(color: ThemeColor): ThemeMessageRule {
  return {
    color: '#fff8e8',
    backgroundColor: color,
    radius: 4,
    paddingX: 20,
    paddingTop: 48,
    paddingBottom: 16,
    shadow: { y: 3, blur: 10, color: '#0000002e' },
    fill: {
      vector: {
        viewBox: 128,
        size: [78, 78],
        slice: [44, 16, 16, 78],
        paths: [
          { d: GIFT_BOX, color },
          { d: GIFT_LID, color: '#00000020' },
          { d: GIFT_BADGE, color: '#dba54d' },
          { d: 'M27 17H55V27H27Z', color },
          { d: GIFT_RIBBON, color: '#f3c65d' },
          { d: GIFT_BOW, color: '#a96920' },
          { d: GIFT_FACE, color: '#fff04d' },
          { d: GIFT_FOLDS, color: '#ffb52e' },
          { d: GIFT_HIGHLIGHTS, color: '#fff9a0' },
          { d: GIFT_SHINE, color: '#ffffff22' },
        ],
      },
    },
  }
}

const BASE: ThemeSetArgs = {
  overrideColorScheme: 'dark',
  colors: theme,
  backdrop: { scene: 'claude-christmas-party-high-resolution', glass: { blur: 4, tint: '#443323', opacity: 0.22 } },
}

const FULL: ThemeSetArgs = {
  ...BASE,
  style: {
    Heading: { fontWeight: 'bold' },
    UserMessage: [bubble('#b3283a'), bubble('#22744a')],
    AssistantMessage: {
      backgroundColor: '#3a30254d',
      borderColor: '#c6a67c33',
      borderWidth: 1,
      radius: 14,
      padding: 14,
      shadow: { y: 2, blur: 8, color: '#00000024' },
    },
    ToolUse: { backgroundColor: '#3a30254d', radius: 8, paddingX: 8 },
  },
  sound: {
    ambience: {
      reverb: 0.5,
      layers: [
        // soft winter wind
        { wave: 'pink', drone: true, gain: 0.025, filter: { type: 'lowpass', hz: 380, to: 900 }, tremolo: { hz: 0.08, depth: 0.5 } },
        // a far-off sleigh bell now and then
        { wave: 'bell', scatter: 0.06, notes: ['E6', 'G6', 'B6', 'D7'], gain: 0.035, release: 2.2 },
        // crunch of snow, very sparse
        { wave: 'crackle', scatter: 0.04, gain: 0.02, release: 0.3, filter: { type: 'highpass', hz: 2000 } },
      ],
    },
    cues: {
      send: { layers: [{ wave: 'bell', notes: ['B5', 'E6'], step: 0.07, gain: 0.1, release: 0.8 }], reverb: 0.3 },
      tool: { layers: [{ wave: 'bell', notes: ['E7'], gain: 0.06, release: 0.15 }] },
      done: { layers: [{ wave: 'bell', notes: ['G5', 'B5', 'D6', 'G6'], step: 0.09, gain: 0.12, release: 1.4 }], reverb: 0.45 },
      ask: { layers: [{ wave: 'bell', notes: ['D6', 'A5'], step: 0.14, gain: 0.1, release: 1 }], reverb: 0.3 },
      error: { layers: [{ wave: 'triangle', notes: ['D4', 'A3'], step: 0.16, gain: 0.1, release: 0.6 }] },
      compact: { layers: [{ wave: 'pink', gain: 0.15, attack: 0.2, release: 1, filter: { type: 'bandpass', hz: 1200, to: 400 } }] },
      click: { layers: [{ wave: 'bell', notes: ['C6', 'D6', 'E6', 'G6', 'A6', 'C7'], gain: 0.2, release: 1.2 }], reverb: 0.4 },
    },
  },
}

export const register: Register = on => {
  // Snow speed responds to submitted messages; the mod has no keystroke hook.
  // Each submit adds one boost (two at most) that wears off after 2 seconds.
  // $.clock.now() resolves a Promise, so a counter is used instead of timestamps.
  let snowStacks = 0
  on('prompt.submit', async ($, e, next) => {
    try {
      snowStacks = Math.min(2, snowStacks + 1)
      $.ui.invalidate('ui.render')
      $.clock.after(2000, () => {
        snowStacks = Math.max(0, snowStacks - 1)
        $.ui.invalidate('ui.render')
      })
    } catch (error) {
      $.ui.log(String(error))
    }
    return next(e)
  })


  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    let set
    try {
      set = await $.theme.set(FULL)
    } catch (error) {
      $.ui.log(String(error))
      set = await $.theme.set(BASE)
    }
    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || e.props.scene !== 'claude-christmas-party-high-resolution') {
      return next(e)
    }
    const { Shader, Svg } = $.ui.resolve(e)
    const snowDuration = 12 / (1 + snowStacks)
    const snowScene = SCENE.replace('animation-duration:12s', 'animation-duration:' + snowDuration + 's')
    // burst.ts plays on the GPU over the scene: a click on the bare backdrop throws a puff of snow.
    return (
      <Shader module="./party-follow.ts">
        <Svg source={snowScene} alt="Christmas party with Santa Claude bringing a gift, classic Claude holding cocoa, and Rudolph Claude with antlers and a red nose" isInteractive />
      </Shader>
    )
  })
}
