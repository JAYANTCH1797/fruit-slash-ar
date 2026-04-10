export class GameObject {
  constructor(itemConfig, canvasWidth, canvasHeight, currentDifficulty) {
    this.type = itemConfig.type;
    this.emoji = itemConfig.emoji;
    this.points = itemConfig.points;
    this.glowColor = itemConfig.glowColor;
    this.baseRadius = itemConfig.radius;
    
    // Scale radius slightly by difficulty or randomly
    this.radius = this.baseRadius * (0.8 + Math.random() * 0.4);
    
    // Position
    this.x = this.radius + Math.random() * (canvasWidth - this.radius * 2);
    this.y = -this.radius; // start above screen
    
    // Physics
    this.vy = (2 + Math.random() * 3) * currentDifficulty.gravityMultiplier;
    this.vx = (Math.random() - 0.5) * 2; // subtle horizontal drift
    
    // Rotation
    this.rotation = Math.random() * Math.PI * 2;
    this.rotationSpeed = (Math.random() - 0.5) * 0.1;

    // State
    this.sliced = false;
    this.slicedParts = []; // For rendering halves after cut
    this.opacity = 1.0;
    this.markedForDeletion = false;
  }

  update() {
    if (this.sliced) {
      this.opacity -= 0.05;
      if (this.opacity <= 0) {
        this.markedForDeletion = true;
      }
      
      // Move sliced halves apart
      this.slicedParts.forEach(part => {
        part.x += part.vx;
        part.y += part.vy;
        part.vy += 0.5; // gravity pull down on pieces
        part.rotation += part.rotationSpeed;
      });
      
    } else {
      this.y += this.vy;
      this.x += this.vx;
      this.rotation += this.rotationSpeed;
    }
  }

  slice(slashAngle) {
    this.sliced = true;
    
    // Create two halves flying apart perpendicular to the slice angle
    const perpAngle1 = slashAngle + Math.PI / 2;
    const perpAngle2 = slashAngle - Math.PI / 2;
    const force = 5;

    this.slicedParts = [
      {
        x: this.x, y: this.y,
        vx: this.vx + Math.cos(perpAngle1) * force,
        vy: this.vy + Math.sin(perpAngle1) * force - 2,
        rotation: this.rotation,
        rotationSpeed: this.rotationSpeed + 0.1,
        isLeft: true
      },
      {
        x: this.x, y: this.y,
        vx: this.vx + Math.cos(perpAngle2) * force,
        vy: this.vy + Math.sin(perpAngle2) * force - 2,
        rotation: this.rotation,
        rotationSpeed: this.rotationSpeed - 0.1,
        isLeft: false
      }
    ];
  }
}
