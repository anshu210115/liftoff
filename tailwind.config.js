/** @type {import('tailwindcss').Config} */
const v = (name) => `var(--${name})`

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    // Webflow breakpoints are desktop-first (max-width), so these override in order.
    screens: {
      xl: { min: '1280px' },
      xxl: { min: '1920px' },
      tab: { max: '991px' },
      mob: { max: '767px' },
      xs: { max: '479px' },
    },
    extend: {
      colors: {
        primary: '#503fe9',
        dark: '#07030f',
        copy: '#606266',
        light: 'rgba(255, 255, 255, 0.8)',
        lavender: '#dfdefd',
        pale: '#f4e4fe',
        cloud: '#f3f0fb',
        bg: '#fcfaff',
        neutral: '#f6f6f6',
        tag: '#503fe91a',
        line: '#07030f1a',
        'line-soft': '#07030f0f',
      },
      fontFamily: {
        sans: ['Interdisplay', 'InterdisplayFallback', 'Arial', 'sans-serif'],
      },
      fontSize: {
        h1: [v('fs-h1'), '105%'],
        h2: [v('fs-h2'), '110%'],
        h3: [v('fs-h3'), '110%'],
        h4: [v('fs-h4'), '115%'],
        h5: [v('fs-h5'), '120%'],
        h6: [v('fs-h6'), '130%'],
        body: v('fs-body'),
        'body-l': v('fs-body-l'),
        'body-s': v('fs-body-s'),
      },
      spacing: {
        g1: v('g1'),
        g2: v('g2'),
        g3: v('g3'),
        g4: v('g4'),
        g5: v('g5'),
        g6: v('g6'),
        g7: v('g7'),
        g8: v('g8'),
        g9: v('g9'),
        g10: v('g10'),
        g11: v('g11'),
        g12: v('g12'),
        gc: v('gc'),
        sc: v('sc'),
        sl: v('sl'),
        sm: v('sm'),
        ss: v('ss'),
        ci: v('ci'),
      },
      borderRadius: {
        r1: v('r1'),
        r2: v('r2'),
        r3: v('r3'),
        rc: v('rc'),
      },
      maxWidth: {
        container: '1110px',
      },
      backgroundImage: {
        tint: 'linear-gradient(#07030f0f, #07030f0f)',
      },
      transitionTimingFunction: {
        // Same curve as src/motion.js.
        glide: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        // One group plus the gap after it, so the loop restarts without a jump.
        marquee: { to: { transform: `translateX(calc(-100% - ${v('g12')}))` } },
        pulseIcon: { from: { transform: 'scale(0.8)' }, to: { transform: 'scale(1)' } },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        'tag-icon': 'pulseIcon 2s ease-in-out infinite alternate',
      },
    },
  },
  plugins: [],
}
