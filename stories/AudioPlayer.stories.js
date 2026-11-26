import { AudioPlayer } from '../lib'
import { audioSrc } from './assets'

export default {
  title: 'AudioPlayer',
  component: AudioPlayer,
  args: { src: audioSrc },
  decorators: [() => ({ template: '<div style="width: 400px; max-width: 100%"><story /></div>' })],
}

export const Basic = {}

export const Light = { args: { light: true } }

export const Compact = { args: { compact: true } }

export const CompactLight = { args: { compact: true, light: true } }
