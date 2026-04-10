export class Camera {
  constructor(videoElementId) {
    this.videoElement = document.getElementById(videoElementId);
    this.stream = null;
    this.isPlaying = false;
  }

  async initialize() {
    try {
      const constraints = {
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: 'user' // Front camera
        },
        audio: false
      };

      this.stream = await navigator.mediaDevices.getUserMedia(constraints);
      this.videoElement.srcObject = this.stream;
      
      return new Promise((resolve) => {
        this.videoElement.onloadedmetadata = () => {
          this.videoElement.play();
          this.isPlaying = true;
          // Apply horizontal flip to video element conceptually,
          // though we won't see it directly, we flip it when drawing to canvas
          resolve(this.videoElement);
        };
      });
    } catch (err) {
      console.error("Camera initialization failed:", err);
      throw err;
    }
  }

  stop() {
    if (this.stream) {
      this.stream.getTracks().forEach(track => track.stop());
      this.isPlaying = false;
    }
  }

  getVideoElement() {
    return this.videoElement;
  }
}
