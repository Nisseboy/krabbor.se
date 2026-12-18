let moveCooldown = 5000;
let crabCount = 10;

let parent = document.body;

class Crab {
  constructor() {
    this.offset = -Math.random() * moveCooldown;
    this.lastMove = this.offset;
    this.elem = document.createElement("div");
    this.elem.innerText = "🦀";
    this.x = 0;
    this.y = 0;

    this.move();
    this.move();

    this.elem.classList.add("crab");
    parent.appendChild(this.elem);
  }
  move() {
    let bounds = parent.getBoundingClientRect();
    let x = Math.round(Math.random() * bounds.width * 0.95);
    let y = Math.round(Math.random() * bounds.height * 0.95);

    let dir = Math.atan2(y - this.y, x - this.x);
    this.x = x;
    this.y = y;

    this.elem.style.left = x + "px";
    this.elem.style.top = y + "px";
    this.elem.style.rotate = dir + Math.PI / 2 + "rad";
  }
}


let crabs = [];
for (let i = 0; i < crabCount; i++) {
  crabs.push(new Crab());
}

requestAnimationFrame(update);
function update(time) {
  for (let crab of crabs) {
    if (time - crab.lastMove > moveCooldown) {
      crab.move();
      crab.lastMove = time + moveCooldown + crab.offset;
    } 
  }
  
  requestAnimationFrame(update);
}