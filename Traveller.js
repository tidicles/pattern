class Traveller {
  constructor(x, y) {
    this.step = 2;        // smaller step for denser texture
    this.x = x;
    this.y = y;
    this.t = random(1000); // each traveller has its own noise offset
    this.color = random(['#c2b280', '#8b7d6b', '#a9a9a9', '#696969', '#d2b48c']); // earthy tones
  }
  
  walk() {
    stroke(this.color);
    strokeWeight(2);

    // Use Perlin noise to control direction
    let angle = noise(this.t) * TWO_PI * 2;
    let variationX = cos(angle);
    let variationY = sin(angle);

    this.x += this.step * variationX;
    this.y += this.step * variationY;

    point(this.x, this.y);

    // Increment noise offset
    this.t += 0.01;
  }
}
