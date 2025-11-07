// CCLab Mini Project - 9.R Particle World Template

let NUM_OF_PARTICLES = 1500; // Decide the initial number of particles.
let MAX_OF_PARTICLES = 3000; // Decide the maximum number of particles.

let NUM_OF_PARTICLESS = 100;
let MAX_OF_PARTICLESS = 100;

let particles = [];
let particless = [];
let c = 0;
function setup() {
 let canvas = createCanvas(800, 500);
  canvas.parent("p5-canvas-container");

  for (let i = 0; i < NUM_OF_PARTICLES; i++) {
    particles[i] = new Particle(random(-300, 1200), random(-100, 500));
  }

}

function draw() {
  background(0, 0, 0, 20);
  stroke(255);
  noFill();
  circle(mouseX, mouseY, 20);

 //particless
  if (frameCount % 2 === 0 && particless.length < MAX_OF_PARTICLES) {
    particless.push(new Particless(mouseX, mouseY));
  }


  for (let i = 0; i < particless.length; i++) {
    let p = particless[i];
    p.update();
    p.display();
  }

  //particle
  for (let i = 0; i < particles.length; i++) {
    let p = particles[i];
    p.update();
    p.display();
  }

 //limit
  if (particles.length > MAX_OF_PARTICLES) {
    particles.splice(0, 1);
  }
  if (particless.length > MAX_OF_PARTICLES) {
    particless.splice(0, 1);
  }
}

class Particle {
  // constructor function
  constructor(startX, startY, Vx, Vy) {
    // properties (variables): particle's characteristics
    this.x = startX;
    this.y = startY;
    this.vx0 = Vx;
    this.vy0 = 1;
    
    this.dia = random(40, 60);
  }
  // methods (functions): particle's behaviors
  update() {
    // (add) 
    
    let a = map(this.y, 0, 500, 0, -0.07)
    this.vy0 += a
    this.y += this.vy0 ;
    if(this.y < -100 ) {
      this.vy0 *= -1
    }
     c = sin(frameCount * 0.01) * 100

     if(mouseY < this.y && keyIsPressed) {
      this.vy0 *= -1
     }

  }
  display() {
    // particle's appearance
    push();
    translate(this.x, this.y);
    let r = map(this.y, 0, 500, 0, 11 + c )
    let g = map(this.y, 0, 500, 0, 162 - c  )
    let b = map(this.y, 0, 500, 0, 231 + c)
    fill(r, g, b)
    

    noStroke()
    circle(0, 0, this.dia);

    pop();
  }
}
class Particless {
  constructor(startX, startY) {
    this.x = startX;
    this.y = startY;
    this.vx = random(-1.5, 1.5); 
    this.vy = random(-1.5, 1.5); 
    this.dia = random(5, 10);
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
  }

  display() {
    push();
    translate(this.x, this.y);
    let r = map(this.y, 0, 500, 0, 11 + c )
    let g = map(this.y, 0, 500, 0, 162 - c  )
    let b = map(this.y, 0, 500, 0, 231 + c)
    fill(r, g, b)
    
    noStroke();
    circle(0, 0, this.dia);
    pop();
  }
}
