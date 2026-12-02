# Emerald Calc

Emerald Calc is a mobile-first calculator built with React and Vite, styled with warm mechanical keycaps. It includes a scientific mode, keyboard input, optional key sounds, calculation history, copyable results, and an installable offline-capable PWA.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`, or serve that build locally with `npm run preview`.

## Features

- Standard arithmetic with operator precedence, parentheses, percentages, decimals, and negative values.
- Scientific functions, constants, powers, and factorials.
- Keyboard support: number and operator keys, Enter, Backspace, and Escape.
- Optional digit-key sounds, controlled by the speaker button in the toolbar.
- Calculation history, sound preference, and calculator settings saved in LocalStorage.
- PWA manifest and service-worker caching for offline use after the first visit.
- Install prompt on supported browsers; Safari users on iPhone/iPad can use **Share → Add to Home Screen**.
- Responsive layouts for portrait and landscape screens, with touch-friendly mechanical-style keys.

## Project layout

## show image
<img width="392" height="857" alt="Screenshot 2026-12-02 122047" src="https://github.com/user-attachments/assets/9edd719b-2cc3-4623-8bae-3230b85336d4" />


- `src/components/` — calculator display, keypad, history, scientific controls, and install UI.
- `src/hooks/useCalculator.js` — calculator state and LocalStorage persistence.
- `src/utils/calculator.js` — safe expression parser and number formatting.
- `src/styles/global.css` — responsive calculator and background styling.
- `public/manifest.webmanifest` and `public/icons/` — PWA metadata and app icons.
