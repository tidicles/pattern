let travellers = [];

function setup() {
  createCanvas(600, 600);
  background(20);
  // spawn many travellers
  for (let i = 0; i < 200; i++) {
    travellers.push(new Traveller(width/2, height/2));
  }
}

function draw() {
  for (let t of travellers) {
    t.walk();
  }
}
