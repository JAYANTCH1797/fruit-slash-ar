import { HandLandmarker, FilesetResolver } from "@mediapipe/tasks-vision";
import { CONFIG } from "./constants.js";

export class HandTracker {
  constructor(videoElement) {
    this.videoElement = videoElement;
    this.landmarker = null;
    this.lastVideoTime = -1;
    this.handCoordinates = { x: 0, y: 0 }; // Normalized [0, 1]
    this.trail = []; // Keep history for swipe detection
    this.isReady = false;
    this.isSlashing = false;
  }

  async initialize() {
    try {
      // Use CDN for the webassembly components
      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm"
      );

      this.landmarker = await HandLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath: `https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`,
          delegate: "GPU"
        },
        runningMode: "VIDEO",
        numHands: 1
      });

      this.isReady = true;
      return true;
    } catch (err) {
      console.error("HandLandmarker initialization failed:", err);
      throw err;
    }
  }

  update(currentTime) {
    if (!this.isReady || !this.videoElement || this.videoElement.currentTime === this.lastVideoTime) {
      return;
    }

    this.lastVideoTime = this.videoElement.currentTime;

    // Detect hands in the current video frame
    const result = this.landmarker.detectForVideo(this.videoElement, currentTime);

    if (result.landmarks && result.landmarks.length > 0) {
      // User specifically requested PALM tracking instead of index finger tip
      // Landmark 0 is the wrist/base of palm. Landmark 9 is middle finger MCP (center of palm). We'll use 9.
      const palmCenter = result.landmarks[0][9];
      
      // We flip X because the camera feed is mirrored!
      const currentX = 1.0 - palmCenter.x;
      const currentY = palmCenter.y;
      
      this.handCoordinates = { x: currentX, y: currentY };
      
      // Update trail
      this.trail.push({ 
        x: currentX, 
        y: currentY, 
        time: currentTime 
      });

      // Keep trail fresh
      if (this.trail.length > CONFIG.HAND_TRACKING.TRAIL_LENGTH) {
        this.trail.shift();
      }

      this.detectSwipe();
    } else {
      // Decay trail if no hand found
      if (this.trail.length > 0) {
        this.trail.shift();
      }
      this.isSlashing = false;
    }
  }

  detectSwipe() {
    if (this.trail.length < 5) {
      this.isSlashing = false;
      return;
    }

    const first = this.trail[0];
    const last = this.trail[this.trail.length - 1];
    
    // Calculate distance and time delta
    const dx = last.x - first.x;
    const dy = last.y - first.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    // Frames elapsed roughly = trail length if updated every frame
    const velocity = distance / this.trail.length;

    if (velocity > CONFIG.HAND_TRACKING.SWIPE_THRESHOLD) {
      this.isSlashing = true;
    } else {
      this.isSlashing = false;
    }
  }
}
