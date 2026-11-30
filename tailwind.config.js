/** Tema do site (era o tailwind.config que ficava dentro do index.html). */
module.exports = {
  content: ['./public/index.html'],
  theme: {
    extend: {
      colors: {
        brand: {
          magenta: '#E11D74',
          bubblegum: '#EC407A',
          softPink: '#F48FB1',
          deep: '#9D174D',
          blush: '#FFF8FA',
          petal: '#FCE7F3',
          gold: '#C59B27',
          goldBright: '#E6C35C',
          goldDark: '#9A7414',
          roseGold: '#C59B27',
          roseGoldLight: '#F4E3D7',
          ink: '#1F1219',
          muted: '#6B4C5B'
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Cinzel"', '"Playfair Display"', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 10px 35px -5px rgba(225, 29, 116, 0.09)',
        gold: '0 10px 30px -6px rgba(197, 155, 39, 0.25)',
        glow: '0 12px 28px -6px rgba(225, 29, 116, 0.35)',
        card: '0 4px 20px -2px rgba(31, 18, 25, 0.05)'
      }
    }
  }
};
