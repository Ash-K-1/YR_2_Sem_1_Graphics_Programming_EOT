# Graphics Programming — End of Term (Face Detection & Image Filters)

**Module:** CM2030 Graphics Programming
**Year:** 2 · Semester 1
**Assessment:** End-of-Term Assignment
**Programme:** BSc Computer Science — University of London

---

## Overview

An interactive browser-based application built with **p5.js** that performs real-time face detection via webcam and applies a range of visual effects to the detected face region. Users can switch between filters, overlay emoji faces, and use a custom slider UI to control effects — all rendered live in the browser.

---

## Features

- Real-time frontal face detection using `objectdetect.js`
- Multiple image filter modes applied to the face region (blur, convolution kernels, etc.)
- Emoji face overlay mode
- Custom interactive slider and button components
- Modular class-based JavaScript architecture

---

## Repository Structure

```
GP_Code_Submission/
├── index.html              # Entry point
├── sketch.js               # Main p5.js sketch
├── faceDetection.js        # FaceDetection class — detection & filter logic
├── filterProcessor.js      # FilterProcessor class — pixel-level effects
├── customSlider.js         # Custom UI slider component
├── button.js               # Custom UI button component
├── assets/                 # Images and emoji assets
└── libraries/              # p5.js and objectdetect.js libraries
```

---

## Tech Stack

- **Language:** JavaScript
- **Framework:** p5.js
- **Libraries:** objectdetect.js (face detection)
- **Platform:** Browser (no build step required)

---

## How to Run

1. Open `GP_Code_Submission/index.html` in a modern browser
2. Allow webcam access when prompted
3. Use the on-screen controls to switch filters and effects

> Note: Webcam access requires running over `localhost` or `https` in some browsers.
