let lastTime = 0;
requestAnimationFrame(update);
function update(time) {
  updateAnimals(Math.min((time - lastTime) * 0.001), 0.5);
  lastTime = time;
  
  requestAnimationFrame(update);
}