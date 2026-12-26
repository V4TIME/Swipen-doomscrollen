const demo = document.querySelector('#demo');
const apps = [...demo.querySelectorAll('.app')];
const pill = demo.querySelector('#pill');
const current = demo.querySelector('#current');
let index = 0;
let position = 50;

function show(step) {
  apps[index].hidden = true;
  index = (index + step + apps.length) % apps.length;
  apps[index].hidden = false;
  current.textContent = `Demo · ${apps[index].dataset.name} ${index + 1}/${apps.length}`;
}

function move(percent) {
  position = Math.max(15, Math.min(85, percent));
  demo.style.setProperty('--position', `${position}%`);
}

demo.querySelector('#previous').addEventListener('click', () => show(-1));
demo.querySelector('#next').addEventListener('click', () => show(1));
pill.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  switch (event.key) {
    case 'ArrowLeft': show(-1); break;
    case 'ArrowRight': show(1); break;
    case 'ArrowUp': move(position - 5); break;
    case 'ArrowDown': move(position + 5); break;
    case 'Home': move(50); break;
    default: return;
  }
  event.preventDefault();
});

// Lock each gesture to one axis so repositioning never changes apps.
let gesture;
pill.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0 || gesture) return;
  pill.setPointerCapture(event.pointerId);
  gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, position };
});
pill.addEventListener('pointermove', event => {
  if (gesture?.id !== event.pointerId) return;
  const dx = event.clientX - gesture.x;
  const dy = event.clientY - gesture.y;
  if (!gesture.axis && Math.max(Math.abs(dx), Math.abs(dy)) >= 7) {
    gesture.axis = Math.abs(dx) > Math.abs(dy) * 1.25 ? 'x' : 'y';
  }
  if (gesture.axis === 'y') move(gesture.position + 100 * dy / pill.parentElement.clientHeight);
});
pill.addEventListener('pointerup', event => {
  if (gesture?.id !== event.pointerId) return;
  const dx = event.clientX - gesture.x;
  if (!gesture.axis) show(1);
  else if (gesture.axis === 'x' && Math.abs(dx) >= 26) show(Math.sign(dx));
  gesture = null;
});
pill.addEventListener('lostpointercapture', event => {
  if (gesture?.id === event.pointerId) gesture = null;
});
// Pointer taps are handled above. Also support keyboard and assistive activation.
pill.addEventListener('click', event => { if (event.detail === 0) show(1); });
demo.hidden = false;
