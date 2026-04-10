# 🎮 Fruit Slash AR

An Augmented Reality browser game blending **Fruit Ninja** and **Tetris** mechanics. Play using your webcam and **real-time hand tracking**!

## 📸 Demo

![Game Screenshot](./screenshot.png)

### 🎥 Gameplay Video
*(Download or play the raw file from the repository)*
[Download/Watch Demo Video](./demo-video.mp4)

<video src="./demo-video.mp4" width="600" controls autoplay muted loop title="Fruit Slash AR Gameplay"></video>

---

## ✨ Features

- **Real-time AI Hand Tracking**: Uses Google's `MediaPipe Tasks Vision` to track your palm's position with zero server latency. Camera feed is horizontally mirrored to feel intuitive.
- **Swipe Mechanics**: Advanced tracking of your palm's movement trail. Fast velocity triggers a "blade slash".
- **Procedural Web Audio**: No external MP3 files! Synthesizes satisfying pops, combo pitch risers, game-over drones, and sword slashes live using JavaScript's `AudioContext`.
- **Neon Arcade Aesthetic**: Glassmorphism UI, glitch titles, glowing slash trails, and custom arcade fonts.
- **Dynamic Difficulty**: As your score gets higher, items spawn faster, fall quicker, and dangerous items become more frequent.
- **Interactive Physics**: Chopped fruits break into two halves that fly apart realistically based on your exact slash angle.

## 🚀 How to Play

### Running Locally

This project uses standard web technologies.

1. Clone this repository:
```bash
git clone https://github.com/[YOUR-USERNAME]/fruit-slash-ar.git
cd fruit-slash-ar
```

2. Install dependencies (Vite server + MediaPipe Tasks Vision):
```bash
npm install
```

3. Start the dev server:
```bash
npm run dev
```

4. **Open your browser** to the indicated `localhost` port (usually `5173`).
5. **Allow Camera Access** when prompted by the browser.

### Gameplay Rules
*   **Stand Back:** Hold up your hand around 2-3 feet from the camera for the AI to track your palm.
*   **Slash Healthy Fruits (🍎🍌🍉)**: Cut them to gain points.
*   **Build Combos**: Slash multiple fruits in quick succession to increase your score multiplier (up to 5x).
*   **AVOID INSECTS & BOMBS (💣🪲)**: Slashing a bad item results in an instant Game Over!
*   **Don't Drop Fruits**: Letting an uncut fruit fall off the bottom of the screen costs you one of your 3 lives.

## 🛠️ Built With

*   **HTML5 Canvas** (2D Rendering Context)
*   **Vanilla JavaScript (ES6 Modules)**
*   **MediaPipe Tasks Vision** (HandLandmarker)
*   **Web Audio API**
*   **Vite** (Dev environment)

---

Developed as an experiment in building engaging AI-driven web experiences without complex framework overhead.
