import { VideoPlayer } from '../lib'
import { videoSrc, posterSrc, watermarkSrc } from './assets'

// Every story is boxed by its `parameters.size`, so the contained ones get their own box instead of
// sitting inside the default one (decorators of a story stack on the component's, they don't replace them).
const sized = (story, { parameters: { size } }) => ({
  components: { story },
  setup: () => ({ size }),
  template: '<div :style="{ position: \'relative\', width: size.width, maxWidth: \'100%\', height: size.height }"><story /></div>',
})

const watermark = (args) => ({
  components: { VideoPlayer },
  setup: () => ({ args, watermarkSrc }),
  template: `<video-player v-bind="args">
    <template #overlay>
      <img :src="watermarkSrc" style="position: absolute; top: 8px; left: 8px; width: 20%; height: auto; pointer-events: none; user-select: none; opacity: 0.7">
    </template>
  </video-player>`,
})

export default {
  title: 'VideoPlayer',
  component: VideoPlayer,
  args: { src: videoSrc },
  decorators: [sized],
  parameters: { size: { width: '550px' } },
}

export const Basic = {}

export const ContainedVertical = {
  args: { contain: true },
  parameters: { size: { width: '250px', height: '300px' } },
}

export const ContainedHorizontal = {
  args: { contain: true },
  parameters: { size: { width: '350px', height: '150px' } },
}

export const DoubleClickFullscreen = { args: { doubleClickFullscreen: true } }

export const Poster = { args: { poster: posterSrc } }

export const Overlay = { render: watermark }

export const OverlayContainedVertical = {
  render: watermark,
  args: { contain: true },
  parameters: { size: { width: '250px', height: '300px' } },
}

export const Compact = { args: { compact: true } }
