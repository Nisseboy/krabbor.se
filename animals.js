let w;
let h;

let canvas = document.createElement("canvas");
document.body.appendChild(canvas);
let ctx = canvas.getContext("2d");


let moveCooldown = 5;
let crabCount = 10;

let crabSprites = ["🦀", "🦎", "🪰"];

class Crab {
  constructor() {
    this.setTarget();
    this.x = this.targetx;
    this.y = this.targety;
    this.setTarget();

    this.dir = Math.random() * Math.PI * 2;
    this.size = Math.random() * 2 + 2;
    this.speed = 60 + Math.random() * 60;

    this.cooldown = Math.random() * moveCooldown;

    this.sprite = crabSprites[Math.floor(Math.random() * crabSprites.length)];
  }
  setTarget() {
    this.targetx = Math.random() * w;
    this.targety = Math.random() * h;
    this.cooldown = -99999;
  }

  update(dt) {    
    if (this.cooldown == -99999) {
      let targetAngle = (Math.atan2(this.targety - this.y, this.targetx - this.x)) + (Math.random() - 0.5) * 2;
      let t = 1 - Math.exp(-4 * dt);
      let diff = targetAngle - this.dir;
      diff = Math.atan2(Math.sin(diff), Math.cos(diff));
      this.dir += diff * t;

      let distsq = (this.targetx - this.x) ** 2 + (this.targety - this.y);
      if (distsq > 10) {
        this.x += Math.cos(this.dir) * this.speed * dt;
        this.y += Math.sin(this.dir) * this.speed * dt;
      } else {
        this.cooldown = Math.random() * moveCooldown;
      }
    } else {
      this.cooldown -= dt;
      if (this.cooldown <= 0) this.setTarget();
    }
    



    ctx.save();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.translate(this.x, this.y);
    ctx.rotate(this.dir + Math.PI * 0.5);
    ctx.scale(this.size, this.size);
    ctx.fillText(this.sprite, 0, 0);

    ctx.restore();
  }
}


resize();
let crabs = [];
for (let i = 0; i < crabCount; i++) {
  crabs.push(new Crab());
}


function updateAnimals(dt) {
  ctx.clearRect(0, 0, w, h);
  for (let crab of crabs) {
    crab.update(dt);
    /*if (time - crab.lastMove > moveCooldown) {
      crab.move();
      crab.lastMove = time + moveCooldown + crab.offset;
    }*/
  }
}


function resize() {
  let box = document.body.getBoundingClientRect();
  w = box.width;
  h = box.height;
  canvas.width = w;
  canvas.height = h;
}
window.addEventListener("resize", resize);