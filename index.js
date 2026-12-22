let lastTime = 0;
requestAnimationFrame(update);
function update(time) {
  updateAnimals((time - lastTime) * 0.001);
  lastTime = time;
  
  requestAnimationFrame(update);
}