import '../lib/style.scss'

export default {
  parameters: {
    // Centered by the decorator below: Storybook's own `centered` layout drifts off-centre next to the side panel.
    layout: 'fullscreen',
    controls: { expanded: true },
    // The video player comes first, so its Basic story is the one Storybook opens with.
    options: { storySort: { order: ['VideoPlayer', 'AudioPlayer'] } },
  },
  decorators: [
    () => ({
      template: '<div style="box-sizing: border-box; display: flex; align-items: center; justify-content: center; min-height: 100vh; padding: 16px"><story /></div>',
    }),
  ],
}
