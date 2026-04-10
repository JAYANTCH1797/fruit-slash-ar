export class Renderer {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width;
    this.canvas.height = this.height;
  }

  clear() {
    this.ctx.clearRect(0, 0, this.width, this.height);
  }

  drawVideoBackground(videoElement) {
    if (!videoElement || videoElement.readyState < 2) return;
    
    this.ctx.save();
    // Mirror the video so movements feel natural
    this.ctx.translate(this.width, 0);
    this.ctx.scale(-1, 1);
    
    // Calculate aspect ratio covering the canvas
    const videoRatio = videoElement.videoWidth / videoElement.videoHeight;
    const canvasRatio = this.width / this.height;
    
    let drawWidth, drawHeight, offsetX, offsetY;
    
    if (canvasRatio > videoRatio) {
      drawWidth = this.width;
      drawHeight = this.width / videoRatio;
      offsetX = 0;
      offsetY = (this.height - drawHeight) / 2;
    } else {
      drawWidth = this.height * videoRatio;
      drawHeight = this.height;
      offsetX = (this.width - drawWidth) / 2;
      offsetY = 0;
    }

    this.ctx.drawImage(videoElement, offsetX, offsetY, drawWidth, drawHeight);
    this.ctx.restore();

    // Dark glass overlay for contrast
    this.ctx.fillStyle = 'rgba(10, 10, 26, 0.4)';
    this.ctx.fillRect(0, 0, this.width, this.height);
  }

  drawObjects(objects) {
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';

    objects.forEach(obj => {
      this.ctx.save();
      this.ctx.globalAlpha = obj.opacity;

      if (!obj.sliced) {
        this.ctx.translate(obj.x, obj.y);
        this.ctx.rotate(obj.rotation);
        
        // Glow effect
        this.ctx.shadowColor = obj.glowColor;
        this.ctx.shadowBlur = 20;
        
        this.ctx.font = `${obj.radius * 2}px "Segoe UI Emoji", Arial`;
        this.ctx.fillText(obj.emoji, 0, 0);
      } else {
        // Draw sliced pieces falling apart
        obj.slicedParts.forEach(part => {
          this.ctx.save();
          this.ctx.translate(part.x, part.y);
          this.ctx.rotate(part.rotation);
          this.ctx.font = `${obj.radius * 2}px "Segoe UI Emoji", Arial`;
          
          // Clip path to show only half the emoji
          this.ctx.beginPath();
          if (part.isLeft) {
            this.ctx.rect(-obj.radius, -obj.radius, obj.radius, obj.radius * 2);
          } else {
            this.ctx.rect(0, -obj.radius, obj.radius, obj.radius * 2);
          }
          this.ctx.clip();
          
          this.ctx.fillText(obj.emoji, 0, 0);
          this.ctx.restore();
        });
      }
      this.ctx.restore();
    });
  }

  drawTrail(trail, isSlashing) {
    if (trail.length < 2) return;

    this.ctx.save();
    this.ctx.beginPath();
    
    // Trail style
    this.ctx.strokeStyle = isSlashing ? '#00e5ff' : 'rgba(0, 229, 255, 0.3)';
    this.ctx.lineWidth = isSlashing ? 8 : 4;
    this.ctx.lineCap = 'round';
    this.ctx.lineJoin = 'round';
    this.ctx.shadowColor = '#00e5ff';
    this.ctx.shadowBlur = isSlashing ? 15 : 5;

    // We mapped the MediaPipe coords [0,1] to screen sizes here
    const x0 = trail[0].x * this.width;
    const y0 = trail[0].y * this.height;
    this.ctx.moveTo(x0, y0);

    for (let i = 1; i < trail.length; i++) {
        const cx = trail[i].x * this.width;
        const cy = trail[i].y * this.height;
        this.ctx.lineTo(cx, cy);
    }

    this.ctx.stroke();
    
    // Spark at the end of the finger
    if (isSlashing) {
      const tip = trail[trail.length - 1];
      this.ctx.beginPath();
      this.ctx.arc(tip.x * this.width, tip.y * this.height, 8, 0, Math.PI * 2);
      this.ctx.fillStyle = '#ffffff';
      this.ctx.fill();
    }
    
    this.ctx.restore();
  }
}
