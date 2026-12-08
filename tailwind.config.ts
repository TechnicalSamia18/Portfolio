import type { Config } from 'tailwindcss'

// Every colour is a CSS variable, so the light and dark themes switch by changing the variables.
const v = (name: string) => `var(--${name})`

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: v('cream'), plum: v('plum'), mute: v('mute'), mauve: v('mauve'), ink: v('ink'),
        surf: v('surf'), paper: v('paper'), bd: v('bd'),
        lilac: v('lilac'), blush: v('blush'), peach: v('peach'), coral: v('coral'), mint: v('mint'), butter: v('butter'),
      },
      fontFamily: {
        disp: ['Fraunces', 'Georgia', 'serif'],
        body: ['Nunito', 'Segoe UI', 'Arial', 'sans-serif'],
        hand: ['Caveat', 'Segoe Print', 'cursive'],
      },
      boxShadow: {
        sticker: '0 4px 0 var(--bd)',
        stickerlg: '0 5px 0 var(--bd)',
      },
      maxWidth: { page: '980px', nav: '1080px' },
    },
  },
  plugins: [],
}
export default config
