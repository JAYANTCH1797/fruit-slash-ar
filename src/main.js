import { Camera } from './camera.js';
import { HandTracker } from './handTracker.js';
import { Renderer } from './renderer.js';
import { GameEngine } from './gameEngine.js';
import { initAudio } from './audio.js';

let app;

class App {
  constructor() {
    this.startBtn = document.getElementById('start-btn');
    this.restartBtn = document.getElementById('restart-btn');
    this.loadingText = document.getElementById('loading-text');
    this.permissionPrompt = document.querySelector('.permission-prompt');
    
    // Core systems
    this.camera = new Camera('webcam');
    this.handTracker = new HandTracker(this.camera.getVideoElement());
    this.renderer = new Renderer('game-canvas');
    this.gameEngine = new GameEngine(this.renderer, this.handTracker);

    this.bindEvents();
  }

  bindEvents() {
    this.startBtn.addEventListener('click', () => {
      // Must be called inside user interaction to allow audio context
      initAudio();
      this.initializeApp();
    });

    this.restartBtn.addEventListener('click', () => {
      this.gameEngine.start();
    });
  }

  async initializeApp() {
    this.startBtn.classList.add('hidden');
    this.permissionPrompt.classList.add('hidden');
    this.loadingText.classList.remove('hidden');
    
    try {
      // 1. Initialize Camera (wait for permission and feed)
      this.loadingText.innerText = "Requesting camera access...";
      await this.camera.initialize();
      
      // 2. Initialize MediaPipe HandLandmarker (load models)
      this.loadingText.innerText = "Loading AI models (this takes a moment)...";
      await this.handTracker.initialize();
      
      // Models loaded, start the game immediately
      this.loadingText.innerText = "Ready!";
      setTimeout(() => {
        this.gameEngine.start();
      }, 500);

    } catch (err) {
      console.error(err);
      this.loadingText.classList.remove('pulse');
      this.loadingText.innerHTML = `<span style="color:red">Failed to start:</span><br>${err.message}`;
    }
  }
}

// Bootstrap
window.addEventListener('load', () => {
  app = new App();
});
