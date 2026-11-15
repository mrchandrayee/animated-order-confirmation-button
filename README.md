# Animated Order Confirmation Button

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/animated-order-confirmation-button/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A complete responsive HTML/CSS/JavaScript recreation of the 14.37-second screen recording.

## What is shown in the video

- Heading: **Animated Order Confirmation button**
- White demo canvas with a thin orange border.
- Centered purple gradient **Add to Cart** button with a shopping cart icon.
- On activation, the button changes to green and the label becomes **Added!**
- A dark code panel displays CSS state selectors and animation rules.

## CSS extracted from the visible code panel

The following declarations are legible in the recording (formatting normalized):

```css
.cart-btn.is-adding {
  pointer-events: none;
}

.cart-btn.is-adding .cart-item {
  animation: dropItem 0.6s cubic-bezier(0.55, 0.085, 0.68, 0.53) forwards;
}

.cart-btn.is-adding .cart-icon {
  animation: catchBump 0.3s ease-out 0.45s forwards;
}

.cart-btn.is-added {
  background-color: var(--cart-success);
  pointer-events: none;
}

.cart-btn.is-added .btn-text {
  opacity: 0;
  transform: translateY(-20px); /* Slide text up and out */
}

.cart-btn.is-added .btn-success-text {
  opacity: 1;
  transform: translateY(0); /* Slide success text in */
}
```

## Implemented behavior

- Click **Add to Cart** to begin the confirmation sequence.
- The cart icon drops away and the button gets a subtle bump.
- The original label slides upward and disappears.
- The button turns green and **Added!** slides into view with a check mark.
- Click again to reset the demo to its original state.
- Responsive sizing and reduced-motion support.

## Run locally

No dependencies or build step required.

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Project structure

```text
animated-order-confirmation-button/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Accuracy note

The title, button labels, visual states and CSS state rules shown in the recording are transcribed. The cart SVG, complete HTML structure, keyframes and JavaScript state transition are reconstructed to make a working demo; they are not claimed to be the original creator's verbatim source.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
