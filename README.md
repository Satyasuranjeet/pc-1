<!-- Please update value in the {}  -->

<h1 align="center">Flip The Coin | devChallenges</h1>

<div align="center">
   Solution for a challenge <a href="https://devchallenges.io/challenge/flip-the-coin" target="_blank">Flip The Coin</a> from <a href="http://devchallenges.io" target="_blank">devChallenges.io</a>.
</div>

<div align="center">
  <h3>
    <a href="#demo">
      Demo
    </a>
    <span> | </span>
    <a href="#solution">
      Solution
    </a>
    <span> | </span>
    <a href="https://devchallenges.io/challenge/flip-the-coin">
      Challenge
    </a>
  </h3>
</div>

<!-- TABLE OF CONTENTS -->

## Table of Contents

- [Overview](#overview)
  - [What I learned](#what-i-learned)
  - [Useful resources](#useful-resources)
- [Built with](#built-with)
- [Features](#features)
- [Contact](#contact)
- [Acknowledgements](#acknowledgements)

<!-- OVERVIEW -->

## Overview

![screenshot](./thumbnail.jpg)

This is a simple and interactive coin flip game built as part of the devChallenges.io Flip The Coin challenge. The application allows users to flip a virtual coin by clicking either the coin itself or the "RANDOM" button, randomly displaying either heads or tails with smooth animations and visual feedback.

The project focuses on creating a responsive design that works seamlessly across desktop, tablet, and mobile devices while maintaining clean, semantic HTML and efficient JavaScript functionality.

### What I learned

Through this project, I enhanced my skills in:

- **DOM Manipulation**: Working with JavaScript to dynamically update content and images based on user interactions
- **Event Handling**: Implementing click events and managing user input effectively
- **Responsive Design**: Creating layouts that adapt to different screen sizes using CSS
- **Random Number Generation**: Using `Math.random()` to create unpredictable outcomes for the coin flip
- **Asset Management**: Organizing and implementing SVG resources for scalable graphics

Key code implementation for the coin flip logic:
```javascript
const handelClick = () => {
    const result = Math.random() < 0.5 ? "Heads" : "Tails";
    document.querySelector("#result").textContent = result;
    if (result === "Heads") {
        i.src = "./resources/heads.svg";
    } else {
        i.src = "./resources/tails.svg";
    }
}
```

### Useful resources

- [MDN Web Docs - Math.random()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random) - Essential for understanding random number generation in JavaScript
- [CSS-Tricks - A Complete Guide to Flexbox](https://css-tricks.com/snippets/css/a-guide-to-flexbox/) - Helped with creating flexible and responsive layouts
- [devChallenges.io](https://devchallenges.io/) - Platform providing the design specifications and challenge requirements

## Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox for layout
- Vanilla JavaScript for interactivity
- SVG graphics for scalable coin images

## Features

This application includes the following features:

- **Interactive Coin Flip**: Click the coin or button to flip
- **Random Results**: 50/50 probability for heads or tails
- **Visual Feedback**: Coin image changes based on result
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Clean UI**: Simple and intuitive user interface
- **Accessibility**: Semantic HTML structure

This application was created as a submission to a [DevChallenges](https://devchallenges.io/challenges-dashboard) challenge. The challenge focused on implementing interactive functionality while maintaining responsive design principles.

## Acknowledgements

- Challenge provided by [devChallenges.io](https://devchallenges.io/)
- Coin graphics and design assets provided as part of the challenge
- Inspiration from classic coin flipping games and probability demonstrations

## Author

- Website [your-website.com](https://your-website.com)
- GitHub [@your-username](https://github.com/your-username)
