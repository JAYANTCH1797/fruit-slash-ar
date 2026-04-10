import { CONFIG } from "./constants.js";
import { playComboSound } from "./audio.js";

export class ScoreManager {
  constructor() {
    this.score = 0;
    this.lives = CONFIG.MAX_LIVES;
    this.combo = 0;
    this.lastHitTime = 0;
    
    // UI Elements
    this.scoreDisplay = document.getElementById('score-display');
    this.livesDisplay = document.getElementById('lives-display');
    this.comboDisplay = document.getElementById('combo-display');
  }

  reset() {
    this.score = 0;
    this.lives = CONFIG.MAX_LIVES;
    this.combo = 0;
    this.updateUI();
  }

  addHit(points) {
    const now = performance.now();
    
    // Combo multiplier logic (hits within 1.5s interval)
    if (now - this.lastHitTime < 1500) {
      this.combo++;
    } else {
      this.combo = 1;
    }
    this.lastHitTime = now;

    // Apply multiplier
    let multiplier = Math.min(this.combo, 5); // Max 5x multiplier
    const pointsGained = points * multiplier;
    this.score += pointsGained;

    if (this.combo > 1) {
      this.showCombo(this.combo);
      playComboSound(this.combo);
    }

    this.animateScore();
    this.updateUI();
  }

  loseLife() {
    this.lives--;
    this.combo = 0; // Reset combo when missing a fruit
    this.updateUI();
  }

  isDead() {
    return this.lives <= 0;
  }

  updateUI() {
    this.scoreDisplay.innerText = this.score;
    this.livesDisplay.innerText = '❤️'.repeat(Math.max(0, this.lives));
  }

  animateScore() {
    this.scoreDisplay.classList.add('score-bounce');
    setTimeout(() => {
      this.scoreDisplay.classList.remove('score-bounce');
    }, 150);
  }

  showCombo(count) {
    this.comboDisplay.innerText = `Combo x${count}!`;
    this.comboDisplay.classList.remove('hidden');
    // Force DOM reflow to restart CSS animation
    void this.comboDisplay.offsetWidth; 
    setTimeout(() => {
      this.comboDisplay.classList.add('hidden');
    }, 1000);
  }
}
