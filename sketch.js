/* DM3008 Generative Art — Week 5: Randomness & Noise
 * Project: Currents
 * Author: Leah Chakola, 2026
 *
 * Description:
 * Particles drift through a Perlin noise flow field and leave glowing
 * trails, like currents of light on a dark sea. Each particle's colour
 * and line thickness come from the noise value at its position, so the
 * shape of the field shows up as bands of colour. The field also changes
 * slowly over time, so the currents never repeat.
 *
 * Controls:
 * - Move the mouse to push particles away and stir the currents.
 * - Click to generate a new field. Press "s" to save an image.
 *
 * What I changed from the template:
 * - Dark background with ADD blending, so overlapping trails glow.
 * - Mapped noise to colour (cyan to pink) and to stroke weight.
 * - Added time as a third noise dimension so the field evolves.
 * - Added mouse repulsion, click to reset with a new noise seed,
 *   and a key to save the canvas.
 * - Increased the number of particles for denser trails.
 *
 * Attribution:
 * - Based on the Week 5 Flow Field template by Ashley Hi (2026).
 */

let noiseScale = 0.004; // smaller value = broader, smoother currents
let timeSpeed = 0.002; // how quickly the flow field changes
let numParticles = 1200;
let particles = [];

function setup() {
  createCanvas(600, 600);
  colorMode(HSB, 360, 100, 100, 100);
  resetField();
}

function draw() {
  blendMode(ADD); // overlapping trails add up and get brighter
  let t = frameCount * timeSpeed;

  for (let p of particles) {
    // Noise value at this position and moment in time (0 to 1)
    let n = noise(p.x * noiseScale, p.y * noiseScale, t);

    // The noise value sets the direction the particle moves in
    let angle = n * TWO_PI * 2;
    let v = p5.Vector.fromAngle(angle);

    // Mouse repulsion: particles within 80px are pushed away,
    // more strongly the closer they are
    let d = dist(p.x, p.y, mouseX, mouseY);
    if (d < 80) {
      let repel = createVector(p.x - mouseX, p.y - mouseY);
      repel.setMag(map(d, 0, 80, 3, 0));
      v.add(repel);
    }

    // The noise value also sets colour (cyan to pink) and thickness
    let hue = map(n, 0.3, 0.7, 180, 330, true);
    stroke(hue, 70, 90, 8);
    strokeWeight(map(n, 0, 1, 0.5, 2.5));
    point(p.x, p.y);

    p.add(v);

    // Particles that leave the canvas restart at a random position
    if (p.x < 0 || p.x > width || p.y < 0 || p.y > height) {
      p.x = random(width);
      p.y = random(height);
    }
  }
}

// Clears the canvas, picks a new noise seed and scatters new particles
function resetField() {
  noiseSeed(floor(random(10000)));
  blendMode(BLEND);
  background(230, 60, 8); // dark navy

  particles = [];
  for (let i = 0; i < numParticles; i++) {
    particles.push(createVector(random(width), random(height)));
  }
}

function mousePressed() {
  resetField();
}

function keyPressed() {
  if (key === "s" || key === "S") {
    saveCanvas("night-currents", "png");
  }
}