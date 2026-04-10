import { GameObject } from './gameObject.js';
import { ParticleSystem } from './particles.js';
import { checkCollision } from './collision.js';
import { ScoreManager } from './scoreManager.js';
import { ITEMS, CONFIG, GAME_STATE } from './constants.js';
import { playHitSound, playGameOverSound } from './audio.js';

export class GameEngine {
  constructor(renderer, handTracker) {
    this.renderer = renderer;
    this.handTracker = handTracker;
    this.scoreManager = new ScoreManager();
    this.particles = new ParticleSystem();
    
    this.state = GAME_STATE.START_SCREEN;
    this.objects = [];
    this.lastSpawnTime = 0;
    this.animationFrameId = null;
    
    this.difficulty = { gravityMultiplier: 1.0, spawnInterval: CONFIG.DIFFICULTY.BASE_SPAWN_INTERVAL };
  }

  start() {
    this.objects = [];
    this.particles.particles = [];
    this.scoreManager.reset();
    this.state = GAME_STATE.PLAYING;
    this.difficulty = { gravityMultiplier: 1.0, spawnInterval: CONFIG.DIFFICULTY.BASE_SPAWN_INTERVAL };
    this.lastSpawnTime = performance.now();
    
    // Hide UI overlays
    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('game-over-screen').classList.add('hidden');
    document.getElementById('hud').classList.remove('hidden');

    this.loop();
  }

  stop() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }

  gameOver(cause) {
    this.state = GAME_STATE.GAME_OVER;
    document.getElementById('hud').classList.add('hidden');
    document.getElementById('game-over-screen').classList.remove('hidden');
    document.getElementById('death-cause').innerText = cause;
    document.getElementById('final-score-display').innerText = this.scoreManager.score;
    
    // Visual and audio effects
    document.getElementById('game-container').classList.add('shake-screen');
    setTimeout(() => document.getElementById('game-container').classList.remove('shake-screen'), 500);
    
    const flash = document.createElement('div');
    flash.className = 'flash-red';
    document.body.appendChild(flash);
    setTimeout(() => flash.remove(), 500);

    playGameOverSound();
  }

  updateDifficulty() {
    // Escalate difficulty based on score
    const scaleFactor = Math.min(this.scoreManager.score / 500, 1.0); // Maxes out at 500 pts
    
    this.difficulty.gravityMultiplier = 1.0 + (CONFIG.DIFFICULTY.MAX_GRAVITY_MULTIPLIER - 1.0) * scaleFactor;
    this.difficulty.spawnInterval = 
      CONFIG.DIFFICULTY.BASE_SPAWN_INTERVAL - 
      (CONFIG.DIFFICULTY.BASE_SPAWN_INTERVAL - CONFIG.DIFFICULTY.MIN_SPAWN_INTERVAL) * scaleFactor;
  }

  spawnObject(now) {
    if (now - this.lastSpawnTime > this.difficulty.spawnInterval) {
      // Determine what to spawn based on probabilities (change with score)
      const rand = Math.random();
      let categoryArray;
      
      if (rand < 0.70) categoryArray = ITEMS.FRUITS;
      else if (rand < 0.90) categoryArray = ITEMS.INSECTS;
      else categoryArray = ITEMS.NON_EDIBLE;
      
      const itemConfig = categoryArray[Math.floor(Math.random() * categoryArray.length)];
      
      this.objects.push(new GameObject(
        itemConfig, 
        this.renderer.width, 
        this.renderer.height, 
        this.difficulty
      ));
      
      this.lastSpawnTime = now;
      this.updateDifficulty();
    }
  }

  loop(currentTime = performance.now()) {
    if (this.state !== GAME_STATE.PLAYING) return;
    
    // 1. Update Tracking
    this.handTracker.update(performance.now());
    
    // 2. Spawn Objects
    this.spawnObject(currentTime);

    // 3. Update Physics & Detect Collisions
    for (let i = this.objects.length - 1; i >= 0; i--) {
      let obj = this.objects[i];
      obj.update();

      // Check collision
      if (this.handTracker.isSlashing && !obj.sliced) {
        const result = checkCollision(this.handTracker.trail, obj, this.renderer.width, this.renderer.height);
        
        if (result.hit) {
          if (obj.type === 'fruit') {
            obj.slice(result.angle);
            this.scoreManager.addHit(obj.points);
            this.particles.createHitParticles(obj.x, obj.y, obj.glowColor);
            playHitSound('fruit');
          } else {
            // Hit a bad item
            playHitSound('bad');
            this.particles.createHitParticles(obj.x, obj.y, '#ff0000');
            this.gameOver(`You slashed a ${obj.emoji}!`);
            return; // Stop loop immediately
          }
        }
      }

      // Cleanup off-screen or faded objects
      if (obj.markedForDeletion || obj.y > this.renderer.height + obj.radius * 2) {
        if (obj.type === 'fruit' && !obj.sliced) {
          // Missed a fruit!
          this.scoreManager.loseLife();
          if (this.scoreManager.isDead()) {
            this.gameOver("You ran out of lives!");
            return;
          }
        }
        this.objects.splice(i, 1);
      }
    }

    // 4. Update Particles
    this.particles.update();

    // 5. Render Everything
    this.renderer.clear();
    this.renderer.drawVideoBackground(this.handTracker.videoElement);
    this.renderer.drawObjects(this.objects);
    this.particles.draw(this.renderer.ctx);
    this.renderer.drawTrail(this.handTracker.trail, this.handTracker.isSlashing);

    // Continue loop
    this.animationFrameId = requestAnimationFrame((t) => this.loop(t));
  }
}
