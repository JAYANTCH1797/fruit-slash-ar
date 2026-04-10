export function checkCollision(trail, obj, canvasWidth, canvasHeight) {
  if (trail.length < 2 || obj.sliced) return false;

  // Convert normalized trail coords to canvas logic
  const objX = obj.x;
  const objY = obj.y;
  const r = obj.radius;

  // Check the last few points of the trail to see if it intersects the circle
  // We only check the most recent segment to avoid old hits
  for (let i = trail.length - 1; i > Math.max(0, trail.length - 4); i--) {
    const p1 = {
      x: trail[i].x * canvasWidth,
      y: trail[i].y * canvasHeight
    };
    const p2 = {
      x: trail[i-1].x * canvasWidth,
      y: trail[i-1].y * canvasHeight
    };

    if (lineIntersectsCircle(p1, p2, {x: objX, y: objY, radius: r})) {
      // Calculate angle of slash for splitting animation
      const angle = Math.atan2(p1.y - p2.y, p1.x - p2.x);
      return { hit: true, angle };
    }
  }

  return { hit: false };
}

function lineIntersectsCircle(p1, p2, circle) {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  
  // Line segment length squared
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return false;

  // Calculate t representing closest point to circle center along the infinite line
  let t = ((circle.x - p1.x) * dx + (circle.y - p1.y) * dy) / lenSq;
  
  // Clamp t to [0,1] to limit it to the actual segment
  t = Math.max(0, Math.min(1, t));

  // Find closest point on segment
  const closestX = p1.x + t * dx;
  const closestY = p1.y + t * dy;

  // Distance from closest point to circle center
  const distX = circle.x - closestX;
  const distY = circle.y - closestY;
  
  return (distX * distX + distY * distY) <= (circle.radius * circle.radius);
}
