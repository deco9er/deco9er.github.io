const motion = matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)');
const halo = document.createElement('div');
halo.className = 'cursor-halo';
halo.setAttribute('aria-hidden', 'true');
let frame = 0;
let x, y;

function move(event) {
  if (event.pointerType !== 'mouse') {
    hide();
    return;
  }
  x = event.clientX;
  y = event.clientY;
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    halo.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    halo.classList.add('visible');
  });
}

function hide() {
  cancelAnimationFrame(frame);
  frame = 0;
  halo.classList.remove('visible');
}

function pulse(event) {
  if (event.pointerType !== 'mouse' || event.button !== 0) return;
  move(event);
  halo.firstElementChild.animate([
    { transform: 'scale(.5)', opacity: 1 },
    { transform: 'scale(2.4)', opacity: 0 }
  ], { duration: 400, easing: 'ease-out' });
}

function setup() {
  hide();
  if (motion.matches) {
    document.body.append(halo);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', pulse, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
  } else {
    halo.remove();
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerdown', pulse);
    document.documentElement.removeEventListener('pointerleave', hide);
    window.removeEventListener('blur', hide);
  }
}

halo.append(document.createElement('span'));
setup();
motion.addEventListener('change', setup);
