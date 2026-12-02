/* Tailwind configuration for Professor Rahanatu Lawal's site.
   Bootstrap and Tailwind share class names, so every Tailwind class starts with  tw-
   Bootstrap classes (navbar, collapse, row, col-*) are written as normal.

   Design system (keep to these so the site stays consistent):
   - Colours: charcoal base, a slightly lighter "raised" surface, amber accent (used sparingly)
   - Fonts:   Oswald for headings/name/nav, Source Serif 4 for reading text
   - Spacing: Tailwind's 4px scale only (gap-4, py-16 ...), no one-off pixel values */
tailwind.config = {
  prefix: 'tw-',
  corePlugins: { preflight: false, container: false, visibility: false },
  theme: {
    screens: { xs: '400px', sm: '576px', md: '768px', lg: '992px', xl: '1200px', '2xl': '1400px', '3xl': '1920px' },
    extend: {
      colors: {
        char: { DEFAULT: '#1f1f1f', raised: '#2a2a2a', line: '#3a3a3a', deep: '#171717' },
        amber: { DEFAULT: '#f5b731', soft: '#f8ca63' },
        ink: { DEFAULT: '#ededea', muted: '#b9b9b3' }
      },
      fontFamily: {
        display: ['Oswald', 'Arial Narrow', 'sans-serif'],
        serif: ['"Source Serif 4"', 'Georgia', 'serif']
      },
      maxWidth: { prose: '68ch', page: '76rem' },
      keyframes: { pageIn: { from: { opacity: '0', transform: 'translateY(6px)' }, to: { opacity: '1', transform: 'none' } } },
      animation: { 'page-in': 'pageIn .45s ease-out both' }
    }
  },
  plugins: [
    function ({ addBase }) {
      addBase({ '*, ::before, ::after': { borderWidth: '0', borderStyle: 'solid', borderColor: '#3a3a3a' } });
    }
  ]
};
